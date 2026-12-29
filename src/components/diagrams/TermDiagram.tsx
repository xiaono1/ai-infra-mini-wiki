import { INFERENCE_ARCH_DIAGRAMS, type DiagramSpec } from './InferenceArchDiagrams';
import { SYSTEMS_NETWORK_DIAGRAMS } from './SystemsNetworkDiagrams';

export const ALL_DIAGRAMS: Record<string, DiagramSpec> = {
  ...INFERENCE_ARCH_DIAGRAMS,
  ...SYSTEMS_NETWORK_DIAGRAMS,
};

interface TermDiagramProps {
  id: string;
}

export function TermDiagram({ id }: TermDiagramProps) {
  const spec = ALL_DIAGRAMS[id.trim()];
  if (!spec) return null;

  return (
    <figure className="diagram-figure">
      <div className="diagram-canvas">{spec.render()}</div>
      <figcaption className="diagram-caption">
        <span className="diagram-fig-label">{spec.figLabel}</span>
        <span>{spec.caption}</span>
      </figcaption>
    </figure>
  );
}
