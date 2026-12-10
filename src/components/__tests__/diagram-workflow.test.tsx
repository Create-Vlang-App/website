import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { DiagramWorkflow, parseWorkflowChart } from '../diagram-workflow';

const DEPLOYMENT_CHART = `
graph TD
    A["Developer Pushes Code"] --> B["CI Pipeline Triggered"]
    B --> C["setup-v installs V"]
    C --> D["v fmt -verify / v vet"]
    C --> E["v test"]
    D --> F["Build Binary"]
    E --> F
    F --> G["Deploy Artifact"]
`;

const CONTRIBUTION_CHART = `
graph TD
    A["Fork Repository"] --> B["Create New Template/Extension"]
    B --> C["Add Entry to templates.json"]
    C --> D["Test Locally"]
    D --> E["Create Pull Request"]
    E --> F["Review Process"]
    F --> G["Merged!"]
`;

describe('parseWorkflowChart', () => {
  it('parses TD flowchart nodes and branching edges', () => {
    const parsed = parseWorkflowChart(DEPLOYMENT_CHART);
    expect(parsed.direction).toBe('TD');
    expect(parsed.nodes.map((n) => n.label)).toEqual([
      'Developer Pushes Code',
      'CI Pipeline Triggered',
      'setup-v installs V',
      'v fmt -verify / v vet',
      'v test',
      'Build Binary',
      'Deploy Artifact',
    ]);
    expect(parsed.edges).toHaveLength(7);
  });

  it('parses LR direction and edge labels', () => {
    const parsed = parseWorkflowChart(`
      flowchart LR
      Start["Start"] -->|run| Finish["Finish"]
    `);
    expect(parsed.direction).toBe('LR');
    expect(parsed.edges).toEqual([{ from: 'Start', to: 'Finish', label: 'run' }]);
  });
});

describe('DiagramWorkflow', () => {
  it('renders an accessible SVG diagram with title and all step labels', () => {
    const { container, getByRole } = render(
      <DiagramWorkflow title="Deployment Workflow" chart={DEPLOYMENT_CHART} className="mt-4" />,
    );

    const svg = getByRole('img', { name: 'Deployment Workflow' });
    expect(svg).toBeTruthy();
    expect(container.textContent).toContain('Deployment Workflow');
    expect(container.textContent).toContain('Developer Pushes Code');
    expect(container.textContent).toContain('v fmt -verify / v vet');
    expect(container.textContent).toContain('v test');
    expect(container.textContent).toContain('Deploy Artifact');
    expect(container.querySelectorAll('[data-node-id]')).toHaveLength(7);
  });

  it('renders the contribution workflow without truncating long labels', () => {
    const { container } = render(<DiagramWorkflow title="Contribution Workflow" chart={CONTRIBUTION_CHART} />);

    expect(container.textContent).toContain('Fork Repository');
    expect(container.textContent).toContain('Create New');
    expect(container.textContent).toContain('Template/Extension');
    expect(container.textContent).toContain('Merged!');
  });

  it('handles empty charts gracefully', () => {
    const { container } = render(<DiagramWorkflow chart="" />);
    expect(container.textContent).toContain('No workflow steps to display.');
  });
});
