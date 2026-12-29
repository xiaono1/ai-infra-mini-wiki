import type { ReactNode } from 'react';
import { DIAGRAM_THEME as T } from './theme';

export interface DiagramSpec {
  caption: string;
  figLabel: string;
  render: () => ReactNode;
}

function TensorParallelDiagram(): ReactNode {
  return (
    <svg
      viewBox="0 0 700 300"
      width="100%"
      style={{ display: 'block', height: 'auto' }}
      role="img"
      aria-label="Megatron-LM Tensor Parallelism MLP layer dataflow"
    >
      <defs>
        <marker
          id="arrow-tp-ink"
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill={T.inkSecondary} />
        </marker>
        <marker
          id="arrow-tp-accent"
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill={T.accent} />
        </marker>
      </defs>

      <rect width="700" height="300" fill={T.bg} />

      {/* Top editorial header */}
      <text
        x="20"
        y="24"
        fontFamily={T.fontMono}
        fontSize="9.5"
        fontWeight="600"
        letterSpacing="0.08em"
        fill={T.inkMuted}
      >
        MEGATRON-LM · MLP BLOCK (TP = 2)
      </text>
      <text
        x="680"
        y="24"
        textAnchor="end"
        fontFamily={T.fontMono}
        fontSize="10.5"
        fill={T.inkSecondary}
      >
        Y = GeLU(X · A) · B
      </text>
      <line
        x1="20"
        y1="34"
        x2="680"
        y2="34"
        stroke={T.border}
        strokeWidth="1"
        strokeOpacity="0.7"
      />

      {/* GPU 0 Lane */}
      <rect
        x="108"
        y="48"
        width="364"
        height="88"
        rx="6"
        fill={T.surface}
        stroke={T.border}
        strokeWidth="1"
        strokeDasharray="4 3"
      />
      <text
        x="122"
        y="64"
        fontFamily={T.fontMono}
        fontSize="9.5"
        fontWeight="700"
        fill={T.slate}
      >
        GPU 0
      </text>

      {/* GPU 1 Lane */}
      <rect
        x="108"
        y="168"
        width="364"
        height="88"
        rx="6"
        fill={T.surface}
        stroke={T.border}
        strokeWidth="1"
        strokeDasharray="4 3"
      />
      <text
        x="122"
        y="184"
        fontFamily={T.fontMono}
        fontSize="9.5"
        fontWeight="700"
        fill={T.sage}
      >
        GPU 1
      </text>

      {/* Input X */}
      <rect
        x="16"
        y="118"
        width="58"
        height="68"
        rx="6"
        fill={T.surfaceWhite}
        stroke={T.ink}
        strokeWidth="1.25"
      />
      <text
        x="45"
        y="146"
        textAnchor="middle"
        fontFamily={T.fontSerif}
        fontSize="16"
        fontWeight="700"
        fill={T.ink}
      >
        X
      </text>
      <text
        x="45"
        y="163"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="9"
        fill={T.inkMuted}
      >
        输入激活
      </text>
      <text
        x="45"
        y="176"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="8.5"
        fill={T.inkMuted}
      >
        (s × h)
      </text>

      {/* Broadcast fork */}
      <text
        x="45"
        y="108"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="8.5"
        fill={T.inkMuted}
      >
        Broadcast
      </text>
      <line
        x1="74"
        y1="152"
        x2="92"
        y2="152"
        stroke={T.inkSecondary}
        strokeWidth="1.3"
      />
      <circle cx="92" cy="152" r="2.5" fill={T.inkSecondary} />
      <path
        d="M 92 152 L 92 99 L 120 99"
        fill="none"
        stroke={T.inkSecondary}
        strokeWidth="1.3"
        markerEnd="url(#arrow-tp-ink)"
      />
      <path
        d="M 92 152 L 92 219 L 120 219"
        fill="none"
        stroke={T.inkSecondary}
        strokeWidth="1.3"
        markerEnd="url(#arrow-tp-ink)"
      />

      {/* GPU 0 blocks */}
      <rect
        x="122"
        y="74"
        width="96"
        height="50"
        rx="5"
        fill={T.surfaceSlate}
        stroke={T.slate}
        strokeWidth="1.2"
      />
      <text
        x="170"
        y="96"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="12"
        fontWeight="600"
        fill={T.ink}
      >
        X · A₁
      </text>
      <text
        x="170"
        y="112"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="9"
        fill={T.slate}
      >
        Column-Parallel
      </text>

      <line
        x1="218"
        y1="99"
        x2="244"
        y2="99"
        stroke={T.inkSecondary}
        strokeWidth="1.3"
        markerEnd="url(#arrow-tp-ink)"
      />

      <rect
        x="246"
        y="74"
        width="92"
        height="50"
        rx="5"
        fill={T.surfaceSage}
        stroke={T.sage}
        strokeWidth="1.2"
      />
      <text
        x="292"
        y="95"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="10.5"
        fontWeight="600"
        fill={T.ink}
      >
        GeLU / SiLU
      </text>
      <text
        x="292"
        y="112"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="9"
        fill={T.sage}
      >
        Y₁ = σ(X·A₁)
      </text>

      <line
        x1="338"
        y1="99"
        x2="364"
        y2="99"
        stroke={T.inkSecondary}
        strokeWidth="1.3"
        markerEnd="url(#arrow-tp-ink)"
      />

      <rect
        x="366"
        y="74"
        width="94"
        height="50"
        rx="5"
        fill={T.surfaceSlate}
        stroke={T.slate}
        strokeWidth="1.2"
      />
      <text
        x="413"
        y="96"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="12"
        fontWeight="600"
        fill={T.ink}
      >
        Y₁ · B₁
      </text>
      <text
        x="413"
        y="112"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="9"
        fill={T.slate}
      >
        Row-Parallel
      </text>

      {/* GPU 1 blocks */}
      <rect
        x="122"
        y="194"
        width="96"
        height="50"
        rx="5"
        fill={T.surfaceSlate}
        stroke={T.slate}
        strokeWidth="1.2"
      />
      <text
        x="170"
        y="216"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="12"
        fontWeight="600"
        fill={T.ink}
      >
        X · A₂
      </text>
      <text
        x="170"
        y="232"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="9"
        fill={T.slate}
      >
        Column-Parallel
      </text>

      <line
        x1="218"
        y1="219"
        x2="244"
        y2="219"
        stroke={T.inkSecondary}
        strokeWidth="1.3"
        markerEnd="url(#arrow-tp-ink)"
      />

      <rect
        x="246"
        y="194"
        width="92"
        height="50"
        rx="5"
        fill={T.surfaceSage}
        stroke={T.sage}
        strokeWidth="1.2"
      />
      <text
        x="292"
        y="215"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="10.5"
        fontWeight="600"
        fill={T.ink}
      >
        GeLU / SiLU
      </text>
      <text
        x="292"
        y="232"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="9"
        fill={T.sage}
      >
        Y₂ = σ(X·A₂)
      </text>

      <line
        x1="338"
        y1="219"
        x2="364"
        y2="219"
        stroke={T.inkSecondary}
        strokeWidth="1.3"
        markerEnd="url(#arrow-tp-ink)"
      />

      <rect
        x="366"
        y="194"
        width="94"
        height="50"
        rx="5"
        fill={T.surfaceSlate}
        stroke={T.slate}
        strokeWidth="1.2"
      />
      <text
        x="413"
        y="216"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="12"
        fontWeight="600"
        fill={T.ink}
      >
        Y₂ · B₂
      </text>
      <text
        x="413"
        y="232"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="9"
        fill={T.slate}
      >
        Row-Parallel
      </text>

      {/* Center "无通信" badge between activation boxes */}
      <line
        x1="292"
        y1="124"
        x2="292"
        y2="142"
        stroke={T.sage}
        strokeWidth="1"
        strokeDasharray="2 2"
      />
      <line
        x1="292"
        y1="162"
        x2="292"
        y2="194"
        stroke={T.sage}
        strokeWidth="1"
        strokeDasharray="2 2"
      />
      <rect
        x="251"
        y="142"
        width="82"
        height="20"
        rx="10"
        fill={T.surfaceSage}
        stroke={T.sage}
        strokeWidth="1"
      />
      <text
        x="292"
        y="155.5"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="9.5"
        fontWeight="600"
        fill={T.sage}
      >
        无通信 · Local
      </text>

      {/* Converging arrows to AllReduce */}
      <path
        d="M 460 99 L 484 99 L 484 142 L 494 142"
        fill="none"
        stroke={T.accent}
        strokeWidth="1.4"
        markerEnd="url(#arrow-tp-accent)"
      />
      <path
        d="M 460 219 L 484 219 L 484 162 L 494 162"
        fill="none"
        stroke={T.accent}
        strokeWidth="1.4"
        markerEnd="url(#arrow-tp-accent)"
      />

      {/* AllReduce (Sum) node */}
      <rect
        x="496"
        y="119"
        width="86"
        height="66"
        rx="6"
        fill={T.surfaceWarm}
        stroke={T.accent}
        strokeWidth="1.5"
      />
      <text
        x="539"
        y="141"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="11"
        fontWeight="700"
        fill={T.accent}
      >
        AllReduce
      </text>
      <text
        x="539"
        y="156"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="10"
        fill={T.accent}
      >
        (Sum)
      </text>
      <text
        x="539"
        y="173"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="8.5"
        fill={T.inkSecondary}
      >
        唯一同步点
      </text>

      {/* Output arrow & Y box */}
      <line
        x1="582"
        y1="152"
        x2="600"
        y2="152"
        stroke={T.inkSecondary}
        strokeWidth="1.3"
        markerEnd="url(#arrow-tp-ink)"
      />
      <rect
        x="602"
        y="118"
        width="84"
        height="68"
        rx="6"
        fill={T.surfaceWhite}
        stroke={T.ink}
        strokeWidth="1.25"
      />
      <text
        x="644"
        y="141"
        textAnchor="middle"
        fontFamily={T.fontSerif}
        fontSize="15"
        fontWeight="700"
        fill={T.ink}
      >
        Y
      </text>
      <text
        x="644"
        y="158"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="9"
        fontWeight="600"
        fill={T.inkSecondary}
      >
        Y₁B₁ + Y₂B₂
      </text>
      <text
        x="644"
        y="174"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="8.5"
        fill={T.inkMuted}
      >
        完整输出
      </text>

      {/* Bottom explanatory strip */}
      <text
        x="170"
        y="278"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="9.5"
        fill={T.inkSecondary}
      >
        A = [A₁ | A₂] 按列切分
      </text>
      <text
        x="413"
        y="278"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="9.5"
        fill={T.inkSecondary}
      >
        B = [B₁ / B₂] 按行切分
      </text>
      <text
        x="591"
        y="278"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="9.5"
        fontWeight="600"
        fill={T.accent}
      >
        每 MLP 块仅 1 次 AllReduce
      </text>
    </svg>
  );
}

interface PipelineBlock {
  start: number;
  dur: number;
  kind: 'F' | 'B' | 'bubble';
  label?: string;
}

const PIPELINE_SCHEDULE: { stage: string; peak: string; blocks: PipelineBlock[] }[] = [
  {
    stage: 'Stage 0',
    peak: '4 act.',
    blocks: [
      { start: 0, dur: 1, kind: 'F', label: 'F1' },
      { start: 1, dur: 1, kind: 'F', label: 'F2' },
      { start: 2, dur: 1, kind: 'F', label: 'F3' },
      { start: 3, dur: 1, kind: 'F', label: 'F4' },
      { start: 4, dur: 6, kind: 'bubble' },
      { start: 10, dur: 2, kind: 'B', label: 'B1' },
      { start: 12, dur: 1, kind: 'F', label: 'F5' },
      { start: 13, dur: 2, kind: 'B', label: 'B2' },
      { start: 15, dur: 1, kind: 'F', label: 'F6' },
      { start: 16, dur: 2, kind: 'B', label: 'B3' },
      { start: 18, dur: 1, kind: 'bubble' },
      { start: 19, dur: 2, kind: 'B', label: 'B4' },
      { start: 21, dur: 1, kind: 'bubble' },
      { start: 22, dur: 2, kind: 'B', label: 'B5' },
      { start: 24, dur: 1, kind: 'bubble' },
      { start: 25, dur: 2, kind: 'B', label: 'B6' },
    ],
  },
  {
    stage: 'Stage 1',
    peak: '3 act.',
    blocks: [
      { start: 0, dur: 1, kind: 'bubble' },
      { start: 1, dur: 1, kind: 'F', label: 'F1' },
      { start: 2, dur: 1, kind: 'F', label: 'F2' },
      { start: 3, dur: 1, kind: 'F', label: 'F3' },
      { start: 4, dur: 4, kind: 'bubble' },
      { start: 8, dur: 2, kind: 'B', label: 'B1' },
      { start: 10, dur: 1, kind: 'F', label: 'F4' },
      { start: 11, dur: 2, kind: 'B', label: 'B2' },
      { start: 13, dur: 1, kind: 'F', label: 'F5' },
      { start: 14, dur: 2, kind: 'B', label: 'B3' },
      { start: 16, dur: 1, kind: 'F', label: 'F6' },
      { start: 17, dur: 2, kind: 'B', label: 'B4' },
      { start: 19, dur: 1, kind: 'bubble' },
      { start: 20, dur: 2, kind: 'B', label: 'B5' },
      { start: 22, dur: 1, kind: 'bubble' },
      { start: 23, dur: 2, kind: 'B', label: 'B6' },
      { start: 25, dur: 2, kind: 'bubble' },
    ],
  },
  {
    stage: 'Stage 2',
    peak: '2 act.',
    blocks: [
      { start: 0, dur: 2, kind: 'bubble' },
      { start: 2, dur: 1, kind: 'F', label: 'F1' },
      { start: 3, dur: 1, kind: 'F', label: 'F2' },
      { start: 4, dur: 2, kind: 'bubble' },
      { start: 6, dur: 2, kind: 'B', label: 'B1' },
      { start: 8, dur: 1, kind: 'F', label: 'F3' },
      { start: 9, dur: 2, kind: 'B', label: 'B2' },
      { start: 11, dur: 1, kind: 'F', label: 'F4' },
      { start: 12, dur: 2, kind: 'B', label: 'B3' },
      { start: 14, dur: 1, kind: 'F', label: 'F5' },
      { start: 15, dur: 2, kind: 'B', label: 'B4' },
      { start: 17, dur: 1, kind: 'F', label: 'F6' },
      { start: 18, dur: 2, kind: 'B', label: 'B5' },
      { start: 20, dur: 1, kind: 'bubble' },
      { start: 21, dur: 2, kind: 'B', label: 'B6' },
      { start: 23, dur: 4, kind: 'bubble' },
    ],
  },
  {
    stage: 'Stage 3',
    peak: '1 act.',
    blocks: [
      { start: 0, dur: 3, kind: 'bubble' },
      { start: 3, dur: 1, kind: 'F', label: 'F1' },
      { start: 4, dur: 2, kind: 'B', label: 'B1' },
      { start: 6, dur: 1, kind: 'F', label: 'F2' },
      { start: 7, dur: 2, kind: 'B', label: 'B2' },
      { start: 9, dur: 1, kind: 'F', label: 'F3' },
      { start: 10, dur: 2, kind: 'B', label: 'B3' },
      { start: 12, dur: 1, kind: 'F', label: 'F4' },
      { start: 13, dur: 2, kind: 'B', label: 'B4' },
      { start: 15, dur: 1, kind: 'F', label: 'F5' },
      { start: 16, dur: 2, kind: 'B', label: 'B5' },
      { start: 18, dur: 1, kind: 'F', label: 'F6' },
      { start: 19, dur: 2, kind: 'B', label: 'B6' },
      { start: 21, dur: 6, kind: 'bubble' },
    ],
  },
];

function Pipeline1F1BDiagram(): ReactNode {
  const x0 = 90;
  const unitW = 22; // 27 units * 22 = 594 => x0..684
  const rowStartY = 58;
  const rowH = 34;
  const rowGap = 10;

  return (
    <svg
      viewBox="0 0 700 310"
      width="100%"
      style={{ display: 'block', height: 'auto' }}
      role="img"
      aria-label="1F1B Pipeline Parallelism schedule across 4 stages"
    >
      <defs>
        <pattern
          id="hatch-bubble-pp"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width="6" height="6" fill={T.surface} />
          <line x1="0" y1="0" x2="0" y2="6" stroke={T.border} strokeWidth="1.2" />
        </pattern>
      </defs>

      <rect width="700" height="310" fill={T.bg} />

      {/* Header + Legend */}
      <text
        x="20"
        y="26"
        fontFamily={T.fontMono}
        fontSize="9.5"
        fontWeight="600"
        letterSpacing="0.06em"
        fill={T.inkMuted}
      >
        1F1B SCHEDULE · p = 4, m = 6
      </text>

      {/* Legend swatches */}
      <rect
        x="408"
        y="16"
        width="12"
        height="12"
        rx="2.5"
        fill={T.surfaceSlate}
        stroke={T.slate}
        strokeWidth="1.1"
      />
      <text x="425" y="25.5" fontFamily={T.fontSans} fontSize="9.5" fill={T.inkSecondary}>
        Forward (1t)
      </text>

      <rect
        x="500"
        y="16"
        width="12"
        height="12"
        rx="2.5"
        fill={T.surfaceWarm}
        stroke={T.accent}
        strokeWidth="1.1"
      />
      <text x="517" y="25.5" fontFamily={T.fontSans} fontSize="9.5" fill={T.inkSecondary}>
        Backward (2t)
      </text>

      <rect
        x="600"
        y="16"
        width="12"
        height="12"
        rx="2.5"
        fill="url(#hatch-bubble-pp)"
        stroke={T.border}
        strokeWidth="1"
      />
      <text x="617" y="25.5" fontFamily={T.fontSans} fontSize="9.5" fill={T.inkSecondary}>
        Bubble
      </text>

      <line
        x1="20"
        y1="38"
        x2="684"
        y2="38"
        stroke={T.border}
        strokeWidth="1"
        strokeOpacity="0.7"
      />

      {/* Phase vertical dividers */}
      <line
        x1={x0 + 10 * unitW}
        y1="48"
        x2={x0 + 10 * unitW}
        y2="236"
        stroke={T.border}
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <line
        x1={x0 + 19 * unitW}
        y1="48"
        x2={x0 + 19 * unitW}
        y2="236"
        stroke={T.border}
        strokeWidth="1"
        strokeDasharray="3 3"
      />

      {/* Stage rows */}
      {PIPELINE_SCHEDULE.map((row, rowIdx) => {
        const y = rowStartY + rowIdx * (rowH + rowGap);
        return (
          <g key={row.stage}>
            <text
              x="20"
              y={y + 16}
              fontFamily={T.fontMono}
              fontSize="10.5"
              fontWeight="600"
              fill={T.ink}
            >
              {row.stage}
            </text>
            <text
              x="20"
              y={y + 29}
              fontFamily={T.fontMono}
              fontSize="8.5"
              fill={T.inkMuted}
            >
              {row.peak}
            </text>

            {row.blocks.map((blk, blkIdx) => {
              const bx = x0 + blk.start * unitW + 1;
              const bw = blk.dur * unitW - 2;
              if (blk.kind === 'bubble') {
                return (
                  <rect
                    key={blkIdx}
                    x={bx}
                    y={y + 2}
                    width={bw}
                    height={rowH - 4}
                    rx="3.5"
                    fill="url(#hatch-bubble-pp)"
                    stroke={T.border}
                    strokeWidth="0.9"
                    strokeDasharray="2 2"
                  />
                );
              }
              const isF = blk.kind === 'F';
              return (
                <g key={blkIdx}>
                  <rect
                    x={bx}
                    y={y}
                    width={bw}
                    height={rowH}
                    rx="4"
                    fill={isF ? T.surfaceSlate : T.surfaceWarm}
                    stroke={isF ? T.slate : T.accent}
                    strokeWidth="1.15"
                  />
                  <text
                    x={bx + bw / 2}
                    y={y + rowH / 2 + 3.5}
                    textAnchor="middle"
                    fontFamily={T.fontMono}
                    fontSize="9.5"
                    fontWeight="600"
                    fill={isF ? T.slate : T.accent}
                  >
                    {blk.label}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Bottom phase brackets */}
      {/* Warmup: 0..10 */}
      <path
        d={`M ${x0 + 1} 238 L ${x0 + 1} 246 L ${x0 + 10 * unitW - 3} 246 L ${x0 + 10 * unitW - 3} 238`}
        fill="none"
        stroke={T.ochre}
        strokeWidth="1.2"
      />
      <text
        x={x0 + 5 * unitW}
        y="262"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10"
        fontWeight="600"
        fill={T.ochre}
      >
        Warmup（预热填充）
      </text>

      {/* Steady State: 10..19 */}
      <path
        d={`M ${x0 + 10 * unitW + 3} 238 L ${x0 + 10 * unitW + 3} 246 L ${x0 + 19 * unitW - 3} 246 L ${x0 + 19 * unitW - 3} 238`}
        fill="none"
        stroke={T.sage}
        strokeWidth="1.3"
      />
      <text
        x={x0 + 14.5 * unitW}
        y="262"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10"
        fontWeight="600"
        fill={T.sage}
      >
        1F1B Steady State（稳态交替）
      </text>

      {/* Cooldown: 19..27 */}
      <path
        d={`M ${x0 + 19 * unitW + 3} 238 L ${x0 + 19 * unitW + 3} 246 L ${x0 + 27 * unitW - 1} 246 L ${x0 + 27 * unitW - 1} 238`}
        fill="none"
        stroke={T.inkMuted}
        strokeWidth="1.2"
      />
      <text
        x={x0 + 23 * unitW}
        y="262"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10"
        fontWeight="600"
        fill={T.inkSecondary}
      >
        Cooldown（排空收尾）
      </text>

      {/* Bottom takeaway */}
      <text
        x="387"
        y="291"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="9.5"
        fill={T.inkMuted}
      >
        时间轴 Time →  ·  单卡峰值激活显存压至 O(p) = 4 份（GPipe 为 O(m)） · 气泡率 = (p−1)/(m+p−1)
      </text>
    </svg>
  );
}

function RooflineDiagram(): ReactNode {
  // Log-log mapping:
  // log10(I) in [0, 3.6] -> x in [86, 646] (155.56 px / decade)
  // log10(P) in [0.3, 3.3] -> y in [278, 58] (73.33 px / decade)
  const mapX = (i: number) => 86 + Math.log10(i) * (560 / 3.6);
  const mapY = (p: number) => 278 - (Math.log10(p) - 0.3) * (220 / 3.0);

  const xLeft = mapX(1); // 86
  const xRidge = mapX(295); // ~470.2
  const xRight = 646;
  const yBase = 278;
  const ySlopeStart = mapY(3.35); // ~261.5
  const yRoof = mapY(989); // ~80.4

  const ptNorm = { x: mapX(2), y: mapY(5.5) };
  const ptDecode = { x: mapX(12), y: mapY(28) };
  const ptFlash = { x: mapX(130), y: mapY(340) };
  const ptGemm = { x: mapX(1100), y: mapY(680) };

  return (
    <svg
      viewBox="0 0 700 340"
      width="100%"
      style={{ display: 'block', height: 'auto' }}
      role="img"
      aria-label="GPU Roofline performance model log-log chart"
    >
      <defs>
        <marker
          id="arrow-roof-axis"
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill={T.ink} />
        </marker>
      </defs>

      <rect width="700" height="340" fill={T.bg} />

      {/* Subtle shaded regions under roofline */}
      <polygon
        points={`${xLeft},${yBase} ${xLeft},${ySlopeStart} ${xRidge},${yRoof} ${xRidge},${yBase}`}
        fill={T.surfaceWarm}
        fillOpacity="0.6"
      />
      <polygon
        points={`${xRidge},${yBase} ${xRidge},${yRoof} ${xRight},${yRoof} ${xRight},${yBase}`}
        fill={T.surfaceSage}
        fillOpacity="0.6"
      />

      {/* Subtle log gridlines */}
      {[10, 100].map((p) => (
        <g key={`gy-${p}`}>
          <line
            x1={xLeft}
            y1={mapY(p)}
            x2={xRight}
            y2={mapY(p)}
            stroke={T.border}
            strokeWidth="0.9"
            strokeDasharray="3 3"
            strokeOpacity="0.7"
          />
          <text
            x={xLeft - 10}
            y={mapY(p) + 3.5}
            textAnchor="end"
            fontFamily={T.fontMono}
            fontSize="9.5"
            fill={T.inkMuted}
          >
            {p}
          </text>
        </g>
      ))}
      {/* Horizontal dashed reference for peak compute pi */}
      <line
        x1={xLeft}
        y1={yRoof}
        x2={xRidge}
        y2={yRoof}
        stroke={T.border}
        strokeWidth="1"
        strokeDasharray="4 3"
      />
      <text
        x={xLeft - 10}
        y={yRoof + 3.5}
        textAnchor="end"
        fontFamily={T.fontMono}
        fontSize="10"
        fontWeight="700"
        fill={T.ink}
      >
        π (989)
      </text>

      {[1, 10, 100, 1000].map((i) => (
        <g key={`gx-${i}`}>
          {i > 1 && (
            <line
              x1={mapX(i)}
              y1={yRoof - 10}
              x2={mapX(i)}
              y2={yBase}
              stroke={T.border}
              strokeWidth="0.9"
              strokeDasharray="3 3"
              strokeOpacity="0.65"
            />
          )}
          <line
            x1={mapX(i)}
            y1={yBase}
            x2={mapX(i)}
            y2={yBase + 5}
            stroke={T.inkSecondary}
            strokeWidth="1"
          />
          <text
            x={mapX(i)}
            y={yBase + 18}
            textAnchor="middle"
            fontFamily={T.fontMono}
            fontSize="9.5"
            fill={T.inkMuted}
          >
            {i}
          </text>
        </g>
      ))}

      {/* Axes */}
      <line
        x1={xLeft}
        y1={yBase}
        x2={xLeft}
        y2="34"
        stroke={T.ink}
        strokeWidth="1.4"
        markerEnd="url(#arrow-roof-axis)"
      />
      <line
        x1={xLeft}
        y1={yBase}
        x2="668"
        y2={yBase}
        stroke={T.ink}
        strokeWidth="1.4"
        markerEnd="url(#arrow-roof-axis)"
      />

      {/* Axis Titles */}
      <text
        x="24"
        y="158"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fontWeight="600"
        fill={T.inkSecondary}
        transform="rotate(-90 24 158)"
      >
        可达性能 TFLOPS (log)
      </text>
      <text
        x="372"
        y="322"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fontWeight="600"
        fill={T.inkSecondary}
      >
        计算强度 I = FLOPs / Byte (log)
      </text>

      {/* Ridge Point vertical drop line */}
      <line
        x1={xRidge}
        y1={yRoof}
        x2={xRidge}
        y2={yBase}
        stroke={T.accent}
        strokeWidth="1.4"
        strokeDasharray="5 3.5"
      />
      <text
        x={xRidge}
        y={yBase + 18}
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="9.5"
        fontWeight="700"
        fill={T.accent}
      >
        I* ≈ 295
      </text>

      {/* Bold ink Roofline polyline */}
      <polyline
        points={`${xLeft},${ySlopeStart} ${xRidge},${yRoof} ${xRight},${yRoof}`}
        fill="none"
        stroke={T.ink}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Ridge Point marker & annotation */}
      <circle
        cx={xRidge}
        cy={yRoof}
        r="5.5"
        fill={T.bg}
        stroke={T.accent}
        strokeWidth="2"
      />
      <circle cx={xRidge} cy={yRoof} r="2.2" fill={T.accent} />
      <text
        x={xRidge}
        y="46"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="10"
        fontWeight="700"
        fill={T.accent}
      >
        Ridge Point  I* = π / β ≈ 295
      </text>
      <text
        x={xRidge}
        y="61"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="9"
        fill={T.inkMuted}
      >
        H100 SXM (BF16) · 算力-带宽平衡拐点
      </text>

      {/* Region labels */}
      <text
        x="104"
        y="66"
        fontFamily={T.fontSans}
        fontSize="11"
        fontWeight="700"
        fill={T.accent}
      >
        Memory-bound 斜坡 · 斜率 β
      </text>
      <text
        x="104"
        y="81"
        fontFamily={T.fontMono}
        fontSize="9"
        fill={T.inkSecondary}
      >
        P = β · I  (HBM 3.35 TB/s)
      </text>

      <text
        x="558"
        y="224"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="11"
        fontWeight="700"
        fill={T.sage}
      >
        Compute-bound 算力屋顶 π
      </text>
      <text
        x="558"
        y="239"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="9"
        fill={T.inkSecondary}
      >
        P = π ≈ 989 TFLOPS
      </text>

      {/* Workload Point 1: RMSNorm / RoPE */}
      <circle
        cx={ptNorm.x}
        cy={ptNorm.y}
        r="4.5"
        fill={T.ochre}
        stroke={T.bg}
        strokeWidth="1.5"
      />
      <text
        x={ptNorm.x + 10}
        y={ptNorm.y + 4}
        fontFamily={T.fontMono}
        fontSize="9.5"
        fontWeight="600"
        fill={T.ink}
      >
        RMSNorm / RoPE
      </text>
      <text
        x={ptNorm.x + 10}
        y={ptNorm.y + 17}
        fontFamily={T.fontSans}
        fontSize="8.5"
        fill={T.inkMuted}
      >
        I ≈ 1–3 · 极低复用
      </text>

      {/* Workload Point 2: Decode (B=1) */}
      <circle
        cx={ptDecode.x}
        cy={ptDecode.y}
        r="4.5"
        fill={T.accent}
        stroke={T.bg}
        strokeWidth="1.5"
      />
      <text
        x={ptDecode.x + 10}
        y={ptDecode.y + 3}
        fontFamily={T.fontMono}
        fontSize="9.5"
        fontWeight="600"
        fill={T.ink}
      >
        Decode (B=1)
      </text>
      <text
        x={ptDecode.x + 10}
        y={ptDecode.y + 16}
        fontFamily={T.fontSans}
        fontSize="8.5"
        fill={T.inkMuted}
      >
        逐 Token 读全量权重
      </text>

      {/* Workload Point 3: FlashAttention */}
      <line
        x1={ptFlash.x - 4}
        y1={ptFlash.y - 3}
        x2={ptFlash.x - 42}
        y2={ptFlash.y - 22}
        stroke={T.slate}
        strokeWidth="1"
        strokeDasharray="2.5 2"
      />
      <circle
        cx={ptFlash.x}
        cy={ptFlash.y}
        r="4.5"
        fill={T.slate}
        stroke={T.bg}
        strokeWidth="1.5"
      />
      <text
        x={ptFlash.x - 46}
        y={ptFlash.y - 24}
        textAnchor="end"
        fontFamily={T.fontMono}
        fontSize="9.5"
        fontWeight="600"
        fill={T.ink}
      >
        FlashAttention
      </text>
      <text
        x={ptFlash.x - 46}
        y={ptFlash.y - 11}
        textAnchor="end"
        fontFamily={T.fontSans}
        fontSize="8.5"
        fill={T.slate}
      >
        SRAM 分块沿斜坡右移逼近拐点
      </text>

      {/* Workload Point 4: Prefill / Training GEMM */}
      <circle
        cx={ptGemm.x}
        cy={ptGemm.y}
        r="4.5"
        fill={T.sage}
        stroke={T.bg}
        strokeWidth="1.5"
      />
      <text
        x={ptGemm.x}
        y={ptGemm.y + 21}
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="9.5"
        fontWeight="600"
        fill={T.ink}
      >
        Prefill / Training GEMM
      </text>
      <text
        x={ptGemm.x}
        y={ptGemm.y + 34}
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="8.5"
        fill={T.sage}
      >
        高计算强度 · 逼近算力屋顶
      </text>
    </svg>
  );
}

function RailTopologyDiagram(): ReactNode {
  const spines = [
    { label: 'Spine 1', x: 166 },
    { label: 'Spine 2', x: 316 },
    { label: 'Spine 3', x: 466 },
  ];
  const leaves = [
    { label: 'Rail 0 Leaf', sub: '全部 G0 网卡', x: 92, w: 122, cx: 153, rail0: true },
    { label: 'Rail 1 Leaf', sub: '全部 G1 网卡', x: 242, w: 116, cx: 300, rail1: true },
    { label: 'Rail 7 Leaf', sub: '全部 G7 网卡', x: 482, w: 116, cx: 540 },
  ];
  const nodes = [
    { label: 'Node 1', x: 82 },
    { label: 'Node 2', x: 274 },
    { label: 'Node 32', x: 498 },
  ];

  // GPU top-center x inside each node (node width = 170)
  const gpuCx = (nx: number, slot: 0 | 1 | 7) =>
    slot === 0 ? nx + 27 : slot === 1 ? nx + 69 : nx + 143;

  return (
    <svg
      viewBox="0 0 700 365"
      width="100%"
      style={{ display: 'block', height: 'auto' }}
      role="img"
      aria-label="8-Rail Rail-Optimized Fat-Tree cluster network topology"
    >
      <defs>
        <marker
          id="arrow-rail-sage"
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill={T.sage} />
        </marker>
      </defs>

      <rect width="700" height="365" fill={T.bg} />

      {/* Left Tier Labels */}
      <text
        x="16"
        y="42"
        fontFamily={T.fontMono}
        fontSize="8.5"
        fontWeight="600"
        letterSpacing="0.06em"
        fill={T.inkMuted}
      >
        SPINE
      </text>
      <text
        x="16"
        y="123"
        fontFamily={T.fontMono}
        fontSize="8.5"
        fontWeight="600"
        letterSpacing="0.06em"
        fill={T.inkMuted}
      >
        LEAF
      </text>
      <text
        x="16"
        y="268"
        fontFamily={T.fontMono}
        fontSize="8.5"
        fontWeight="600"
        letterSpacing="0.06em"
        fill={T.inkMuted}
      >
        NODES
      </text>

      {/* Spine <-> Leaf Clos Mesh (background) */}
      {spines.map((sp) =>
        leaves.map((lf) => (
          <line
            key={`${sp.label}-${lf.label}`}
            x1={sp.x + 52}
            y1="54"
            x2={lf.cx}
            y2="102"
            stroke={T.border}
            strokeWidth="0.95"
            strokeOpacity="0.8"
          />
        )),
      )}

      {/* Spine Switches */}
      {spines.map((sp) => (
        <g key={sp.label}>
          <rect
            x={sp.x}
            y="24"
            width="104"
            height="30"
            rx="5"
            fill={T.surface}
            stroke={T.border}
            strokeWidth="1.15"
          />
          <text
            x={sp.x + 52}
            y="43"
            textAnchor="middle"
            fontFamily={T.fontMono}
            fontSize="10"
            fontWeight="600"
            fill={T.inkSecondary}
          >
            {sp.label}
          </text>
        </g>
      ))}
      <text
        x="588"
        y="43"
        fontFamily={T.fontMono}
        fontSize="12"
        fill={T.inkMuted}
      >
        ···
      </text>
      <text
        x="680"
        y="42"
        textAnchor="end"
        fontFamily={T.fontSans}
        fontSize="8.5"
        fill={T.inkMuted}
      >
        无阻塞 1:1 上行
      </text>

      {/* Muted Leaf <-> GPU background cables (Rail 7 & Rail 1) */}
      {nodes.map((nd) => {
        const xG7 = gpuCx(nd.x, 7);
        const xG1 = gpuCx(nd.x, 1);
        return (
          <g key={`bg-links-${nd.label}`}>
            <path
              d={`M 540 138 C 540 184, ${xG7} 180, ${xG7} 228`}
              fill="none"
              stroke={T.border}
              strokeWidth="1"
              strokeOpacity="0.85"
            />
            <path
              d={`M 300 138 C 300 180, ${xG1} 182, ${xG1} 228`}
              fill="none"
              stroke={T.slate}
              strokeWidth="1.1"
              strokeOpacity="0.4"
            />
          </g>
        );
      })}

      {/* Highlighted Terracotta Rail 0 links (all G0 -> Rail 0 Leaf) */}
      {nodes.map((nd) => {
        const xG0 = gpuCx(nd.x, 0);
        return (
          <path
            key={`rail0-${nd.label}`}
            d={`M 153 138 C 153 182, ${xG0} 180, ${xG0} 228`}
            fill="none"
            stroke={T.accent}
            strokeWidth="1.8"
          />
        );
      })}

      {/* Leaf Switches */}
      {leaves.map((lf) => (
        <g key={lf.label}>
          <rect
            x={lf.x}
            y="102"
            width={lf.w}
            height="36"
            rx="5"
            fill={lf.rail0 ? T.surfaceWarm : lf.rail1 ? T.surfaceSlate : T.surface}
            stroke={lf.rail0 ? T.accent : lf.rail1 ? T.slate : T.border}
            strokeWidth={lf.rail0 ? '1.5' : '1.15'}
          />
          <text
            x={lf.cx}
            y="118"
            textAnchor="middle"
            fontFamily={T.fontMono}
            fontSize="10.5"
            fontWeight={lf.rail0 ? '700' : '600'}
            fill={lf.rail0 ? T.accent : T.ink}
          >
            {lf.label}
          </text>
          <text
            x={lf.cx}
            y="131"
            textAnchor="middle"
            fontFamily={T.fontSans}
            fontSize="8.5"
            fill={lf.rail0 ? T.inkSecondary : T.inkMuted}
          >
            {lf.sub}
          </text>
        </g>
      ))}
      <text
        x="420"
        y="120"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="13"
        fill={T.inkMuted}
      >
        · · ·
      </text>
      <text
        x="420"
        y="134"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="8.5"
        fill={T.inkMuted}
      >
        Rail 2 – 6
      </text>

      {/* Server Nodes */}
      {nodes.map((nd) => {
        const x0 = gpuCx(nd.x, 0);
        const x1 = gpuCx(nd.x, 1);
        const x7 = gpuCx(nd.x, 7);
        return (
          <g key={nd.label}>
            <rect
              x={nd.x}
              y="218"
              width="170"
              height="92"
              rx="6"
              fill={T.surfaceWhite}
              stroke={T.border}
              strokeWidth="1.2"
            />
            {/* NVLink stubs */}
            <line x1={x0} y1="256" x2={x0} y2="268" stroke={T.sage} strokeWidth="1.2" />
            <line x1={x1} y1="256" x2={x1} y2="268" stroke={T.sage} strokeWidth="1.2" />
            <line x1={x7} y1="256" x2={x7} y2="268" stroke={T.sage} strokeWidth="1.2" />

            {/* G0 (highlighted) */}
            <rect
              x={nd.x + 10}
              y="228"
              width="34"
              height="28"
              rx="4"
              fill={T.surfaceWarm}
              stroke={T.accent}
              strokeWidth="1.4"
            />
            <text
              x={x0}
              y="245.5"
              textAnchor="middle"
              fontFamily={T.fontMono}
              fontSize="10"
              fontWeight="700"
              fill={T.accent}
            >
              G0
            </text>

            {/* G1 */}
            <rect
              x={nd.x + 52}
              y="228"
              width="34"
              height="28"
              rx="4"
              fill={T.surfaceSlate}
              stroke={T.slate}
              strokeWidth="1.15"
            />
            <text
              x={x1}
              y="245.5"
              textAnchor="middle"
              fontFamily={T.fontMono}
              fontSize="10"
              fontWeight="600"
              fill={T.ink}
            >
              G1
            </text>

            {/* GPU ellipsis */}
            <text
              x={nd.x + 106}
              y="246"
              textAnchor="middle"
              fontFamily={T.fontMono}
              fontSize="11"
              fill={T.inkMuted}
            >
              ···
            </text>

            {/* G7 */}
            <rect
              x={nd.x + 126}
              y="228"
              width="34"
              height="28"
              rx="4"
              fill={T.surface}
              stroke={T.border}
              strokeWidth="1.15"
            />
            <text
              x={x7}
              y="245.5"
              textAnchor="middle"
              fontFamily={T.fontMono}
              fontSize="10"
              fontWeight="600"
              fill={T.inkSecondary}
            >
              G7
            </text>

            {/* NVSwitch bar */}
            <rect
              x={nd.x + 10}
              y="270"
              width="150"
              height="17"
              rx="3"
              fill={T.surfaceSage}
              stroke={T.sage}
              strokeWidth="1"
            />
            <text
              x={nd.x + 85}
              y="281.5"
              textAnchor="middle"
              fontFamily={T.fontSans}
              fontSize="8.5"
              fontWeight="500"
              fill={T.sage}
            >
              NVSwitch · 机内全互联
            </text>

            {/* Node Title */}
            <text
              x={nd.x + 85}
              y="304"
              textAnchor="middle"
              fontFamily={T.fontMono}
              fontSize="9.5"
              fontWeight="600"
              fill={T.inkSecondary}
            >
              {nd.label}
            </text>
          </g>
        );
      })}

      {/* Ellipsis between Node 2 and Node 32 */}
      <text
        x="471"
        y="266"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="13"
        fill={T.inkMuted}
      >
        ···
      </text>

      {/* Dashed Sage Path: NVLink PXN local hop (routed cleanly in the corridor above NVSwitch bar) */}
      <path
        d="M 109 256 L 109 262.5 L 151 262.5 L 151 258"
        fill="none"
        stroke={T.sage}
        strokeWidth="1.6"
        strokeDasharray="3.5 2.5"
        markerEnd="url(#arrow-rail-sage)"
      />
      <path
        d="M 151 228 C 151 182, 300 180, 300 138 C 300 180, 343 182, 343 226"
        fill="none"
        stroke={T.sage}
        strokeWidth="1.6"
        strokeDasharray="4.5 3"
        markerEnd="url(#arrow-rail-sage)"
      />

      {/* Bottom Legend Badges */}
      <rect
        x="82"
        y="328"
        width="290"
        height="24"
        rx="5"
        fill={T.surfaceWarm}
        stroke={T.accent}
        strokeWidth="1"
      />
      <line
        x1="93"
        y1="340"
        x2="111"
        y2="340"
        stroke={T.accent}
        strokeWidth="2"
      />
      <text
        x="118"
        y="343.5"
        fontFamily={T.fontSans}
        fontSize="9.5"
        fontWeight="600"
        fill={T.accent}
      >
        同号 GPU 1 跳直达 · 零 Spine 拥塞 (G0 ↔ Rail 0)
      </text>

      <rect
        x="384"
        y="328"
        width="284"
        height="24"
        rx="5"
        fill={T.surfaceSage}
        stroke={T.sage}
        strokeWidth="1"
      />
      <line
        x1="395"
        y1="340"
        x2="413"
        y2="340"
        stroke={T.sage}
        strokeWidth="1.7"
        strokeDasharray="4 2.5"
      />
      <text
        x="420"
        y="343.5"
        fontFamily={T.fontSans}
        fontSize="9.5"
        fontWeight="600"
        fill={T.sage}
      >
        NVLink PXN 本地转发 · 跨号通信绕开 Spine
      </text>
    </svg>
  );
}

function CommCompOverlapDiagram(): ReactNode {
  return (
    <svg
      viewBox="0 0 700 320"
      width="100%"
      style={{ display: 'block', height: 'auto' }}
      role="img"
      aria-label="Serial execution versus Computation-Communication Overlap on dual CUDA streams"
    >
      <defs>
        <marker
          id="arrow-ov-sage"
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill={T.sage} />
        </marker>
      </defs>

      <rect width="700" height="320" fill={T.bg} />

      {/* ==================== TOP PANEL: SERIAL ==================== */}
      <rect
        x="16"
        y="16"
        width="668"
        height="126"
        rx="6"
        fill={T.surface}
        stroke={T.border}
        strokeWidth="1"
      />
      <text
        x="28"
        y="35"
        fontFamily={T.fontSans}
        fontSize="11"
        fontWeight="700"
        fill={T.ink}
      >
        ① 串行执行（无重叠）
      </text>
      <text
        x="672"
        y="35"
        textAnchor="end"
        fontFamily={T.fontMono}
        fontSize="10"
        fontWeight="600"
        fill={T.accent}
      >
        T = T_comp + T_comm
      </text>

      {/* Stream labels */}
      <text
        x="28"
        y="68"
        fontFamily={T.fontMono}
        fontSize="9.5"
        fontWeight="600"
        fill={T.slate}
      >
        Compute Stream
      </text>
      <text
        x="28"
        y="102"
        fontFamily={T.fontMono}
        fontSize="9.5"
        fontWeight="600"
        fill={T.accent}
      >
        NCCL Comm Stream
      </text>

      {/* Stream guide lines */}
      <line
        x1="142"
        y1="65"
        x2="670"
        y2="65"
        stroke={T.border}
        strokeWidth="0.9"
        strokeOpacity="0.6"
      />
      <line
        x1="142"
        y1="99"
        x2="670"
        y2="99"
        stroke={T.border}
        strokeWidth="0.9"
        strokeOpacity="0.6"
      />

      {/* Serial Compute blocks */}
      {[
        { x: 144, label: 'Layer 1' },
        { x: 326, label: 'Layer 2' },
        { x: 508, label: 'Layer 3' },
      ].map((blk) => (
        <g key={`ser-c-${blk.label}`}>
          <rect
            x={blk.x}
            y="52"
            width="104"
            height="26"
            rx="4"
            fill={T.surfaceSlate}
            stroke={T.slate}
            strokeWidth="1.2"
          />
          <text
            x={blk.x + 52}
            y="68.5"
            textAnchor="middle"
            fontFamily={T.fontMono}
            fontSize="9.5"
            fontWeight="600"
            fill={T.ink}
          >
            {blk.label}
          </text>
        </g>
      ))}

      {/* Idle gaps on Compute Stream */}
      {[250, 432].map((gx) => (
        <g key={`idle-${gx}`}>
          <rect
            x={gx}
            y="53"
            width="74"
            height="24"
            rx="3.5"
            fill={T.bg}
            fillOpacity="0.65"
            stroke={T.border}
            strokeWidth="1"
            strokeDasharray="3 2.5"
          />
          <text
            x={gx + 37}
            y="68"
            textAnchor="middle"
            fontFamily={T.fontSans}
            fontSize="8.5"
            fill={T.inkMuted}
          >
            Idle 阻塞等待
          </text>
        </g>
      ))}

      {/* Serial Comm blocks */}
      {[
        { x: 250, w: 74, label: 'Comm L1' },
        { x: 432, w: 74, label: 'Comm L2' },
        { x: 614, w: 54, label: 'Comm' },
      ].map((blk) => (
        <g key={`ser-m-${blk.x}`}>
          <rect
            x={blk.x}
            y="86"
            width={blk.w}
            height="26"
            rx="4"
            fill={T.surfaceWarm}
            stroke={T.accent}
            strokeWidth="1.2"
          />
          <text
            x={blk.x + blk.w / 2}
            y="102.5"
            textAnchor="middle"
            fontFamily={T.fontMono}
            fontSize="9"
            fontWeight="600"
            fill={T.accent}
          >
            {blk.label}
          </text>
        </g>
      ))}

      {/* Serial total duration span */}
      <line x1="144" y1="126" x2="668" y2="126" stroke={T.inkMuted} strokeWidth="1" />
      <line x1="144" y1="121" x2="144" y2="131" stroke={T.inkMuted} strokeWidth="1" />
      <line x1="668" y1="121" x2="668" y2="131" stroke={T.inkMuted} strokeWidth="1" />
      <rect x="338" y="118" width="136" height="16" rx="3" fill={T.surface} />
      <text
        x="406"
        y="129.5"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="8.5"
        fill={T.inkSecondary}
      >
        串行总耗时 (100% 基准)
      </text>

      {/* ==================== BOTTOM PANEL: OVERLAPPED ==================== */}
      <rect
        x="16"
        y="154"
        width="668"
        height="150"
        rx="6"
        fill={T.surfaceWhite}
        stroke={T.border}
        strokeWidth="1.2"
      />
      <text
        x="28"
        y="174"
        fontFamily={T.fontSans}
        fontSize="11"
        fontWeight="700"
        fill={T.ink}
      >
        ② 通信计算重叠（双 CUDA Stream 异步并发）
      </text>
      <text
        x="672"
        y="174"
        textAnchor="end"
        fontFamily={T.fontMono}
        fontSize="10"
        fontWeight="600"
        fill={T.sage}
      >
        T ≈ max(T_comp, T_comm)
      </text>

      {/* Stream labels */}
      <text
        x="28"
        y="210"
        fontFamily={T.fontMono}
        fontSize="9.5"
        fontWeight="600"
        fill={T.slate}
      >
        Compute Stream
      </text>
      <text
        x="28"
        y="248"
        fontFamily={T.fontMono}
        fontSize="9.5"
        fontWeight="600"
        fill={T.accent}
      >
        NCCL Comm Stream
      </text>

      {/* Stream guide lines */}
      <line
        x1="142"
        y1="207"
        x2="670"
        y2="207"
        stroke={T.border}
        strokeWidth="0.9"
        strokeOpacity="0.6"
      />
      <line
        x1="142"
        y1="245"
        x2="670"
        y2="245"
        stroke={T.border}
        strokeWidth="0.9"
        strokeOpacity="0.6"
      />

      {/* Back-to-back Compute blocks */}
      {[
        { x: 144, label: 'Layer 1' },
        { x: 250, label: 'Layer 2' },
        { x: 356, label: 'Layer 3' },
      ].map((blk) => (
        <g key={`ov-c-${blk.label}`}>
          <rect
            x={blk.x}
            y="194"
            width="104"
            height="26"
            rx="4"
            fill={T.surfaceSlate}
            stroke={T.slate}
            strokeWidth="1.25"
          />
          <text
            x={blk.x + 52}
            y="210.5"
            textAnchor="middle"
            fontFamily={T.fontMono}
            fontSize="9.5"
            fontWeight="600"
            fill={T.ink}
          >
            {blk.label}
          </text>
        </g>
      ))}

      {/* Concurrent Comm blocks */}
      {[
        { x: 174, w: 74, label: 'Prefetch L2' },
        { x: 280, w: 74, label: 'Prefetch L3' },
        { x: 386, w: 74, label: 'ReduceScatter' },
      ].map((blk) => (
        <g key={`ov-m-${blk.label}`}>
          <rect
            x={blk.x}
            y="232"
            width={blk.w}
            height="26"
            rx="4"
            fill={T.surfaceWarm}
            stroke={T.accent}
            strokeWidth="1.25"
          />
          <text
            x={blk.x + blk.w / 2}
            y="248.5"
            textAnchor="middle"
            fontFamily={T.fontMono}
            fontSize="8.5"
            fontWeight="600"
            fill={T.accent}
          >
            {blk.label}
          </text>
        </g>
      ))}

      {/* CUDA Event handoff arrows (Prefetch ready -> Next Layer starts) */}
      <path
        d="M 248 232 L 252 222"
        fill="none"
        stroke={T.sage}
        strokeWidth="1.3"
        markerEnd="url(#arrow-ov-sage)"
      />
      <path
        d="M 354 232 L 358 222"
        fill="none"
        stroke={T.sage}
        strokeWidth="1.3"
        markerEnd="url(#arrow-ov-sage)"
      />

      {/* Saved time highlight box */}
      <line
        x1="668"
        y1="131"
        x2="668"
        y2="194"
        stroke={T.border}
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <rect
        x="468"
        y="194"
        width="200"
        height="64"
        rx="5"
        fill={T.surfaceSage}
        fillOpacity="0.7"
        stroke={T.sage}
        strokeWidth="1.2"
        strokeDasharray="4 3"
      />
      <line
        x1="482"
        y1="214"
        x2="654"
        y2="214"
        stroke={T.sage}
        strokeWidth="1.3"
        markerStart="url(#arrow-ov-sage)"
        markerEnd="url(#arrow-ov-sage)"
      />
      <text
        x="568"
        y="234"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10"
        fontWeight="700"
        fill={T.sage}
      >
        被隐藏的通信时间 (Saved)
      </text>
      <text
        x="568"
        y="249"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="8.5"
        fill={T.inkSecondary}
      >
        Tensor Core 零空转 · 端到端显著提速
      </text>

      {/* Overlapped total duration span */}
      <line x1="144" y1="278" x2="460" y2="278" stroke={T.sage} strokeWidth="1.2" />
      <line x1="144" y1="273" x2="144" y2="283" stroke={T.sage} strokeWidth="1.2" />
      <line x1="460" y1="273" x2="460" y2="283" stroke={T.sage} strokeWidth="1.2" />
      <rect x="226" y="270" width="152" height="16" rx="3" fill={T.surfaceWhite} />
      <text
        x="302"
        y="281.5"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="9"
        fontWeight="600"
        fill={T.sage}
      >
        重叠后总耗时 ≈ T_comp
      </text>
    </svg>
  );
}

export const SYSTEMS_NETWORK_DIAGRAMS: Record<string, DiagramSpec> = {
  'tensor-parallel': {
    figLabel: 'FIG. 06',
    caption:
      'Megatron-LM 张量并行（MLP 层）：Column-Parallel 与 Row-Parallel 配对，每块仅需 1 次 AllReduce',
    render: TensorParallelDiagram,
  },
  'pipeline-1f1b': {
    figLabel: 'FIG. 07',
    caption:
      '1F1B 流水线并行时间轴（4 Stages）：稳态交替执行前向（F）与反向（B），将峰值激活显存压至 O(p)',
    render: Pipeline1F1BDiagram,
  },
  roofline: {
    figLabel: 'FIG. 08',
    caption:
      'GPU Roofline 屋顶线性能模型（双对数示意）：拐点 I* = π/β 划分显存带宽斜坡与算力天花板',
    render: RooflineDiagram,
  },
  'rail-topology': {
    figLabel: 'FIG. 09',
    caption:
      '8-Rail 轨道优化 Fat-Tree 拓扑：跨节点同号 GPU 接入同一 Leaf 交换机实现一跳直达',
    render: RailTopologyDiagram,
  },
  'comm-comp-overlap': {
    figLabel: 'FIG. 10',
    caption: '通信计算重叠：双 CUDA Stream 异步并发将跨卡通信隐藏于矩阵计算时间之后',
    render: CommCompOverlapDiagram,
  },
};
