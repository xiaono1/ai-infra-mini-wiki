import type { ReactNode } from 'react';
import { DIAGRAM_THEME as T } from './theme';

export interface DiagramSpec {
  caption: string;
  figLabel: string;
  render: () => ReactNode;
}

function GqaMlaDiagram() {
  const mhaXs = [30, 76, 122, 168];
  const gqaXs = [250, 292, 346, 388];

  return (
    <svg
      viewBox="0 0 700 320"
      width="100%"
      style={{ display: 'block', height: 'auto' }}
      role="img"
      aria-label="MHA、GQA 与 MLA 的注意力头映射及 KV Cache 压缩机理对比"
    >
      <defs>
        <marker
          id="arrow-gqa-ink"
          viewBox="0 0 8 8"
          refX="6.5"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.2 L 7 4 L 1 6.8 z" fill={T.inkMuted} />
        </marker>
        <marker
          id="arrow-gqa-sage"
          viewBox="0 0 8 8"
          refX="6.5"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.2 L 7 4 L 1 6.8 z" fill={T.sage} />
        </marker>
        <marker
          id="arrow-gqa-accent"
          viewBox="0 0 8 8"
          refX="6.5"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.2 L 7 4 L 1 6.8 z" fill={T.accent} />
        </marker>
      </defs>

      {/* Warm paper background */}
      <rect x="0" y="0" width="700" height="320" fill={T.bg} />

      {/* Subtle column hairlines */}
      <line x1="228" y1="22" x2="228" y2="300" stroke={T.border} strokeWidth="1" />
      <line x1="448" y1="22" x2="448" y2="300" stroke={T.border} strokeWidth="1" />

      {/* ==================== COLUMN 1: MHA ==================== */}
      <g>
        <text
          x="118"
          y="34"
          textAnchor="middle"
          fontFamily={T.fontSerif}
          fontSize="13"
          fontWeight="600"
          fill={T.ink}
        >
          MHA
        </text>
        <text
          x="118"
          y="50"
          textAnchor="middle"
          fontFamily={T.fontSans}
          fontSize="10.5"
          fill={T.inkMuted}
        >
          Multi-Head Attention
        </text>

        {/* 4 Query heads */}
        {mhaXs.map((x, idx) => (
          <g key={`mha-q-${idx}`}>
            <rect
              x={x}
              y="70"
              width="38"
              height="28"
              rx="4"
              fill={T.surfaceSlate}
              stroke={T.slate}
              strokeWidth="1.2"
            />
            <text
              x={x + 19}
              y="88"
              textAnchor="middle"
              fontFamily={T.fontMono}
              fontSize="11"
              fontWeight="600"
              fill={T.ink}
            >
              {`Q${idx + 1}`}
            </text>
            <line
              x1={x + 19}
              y1="98"
              x2={x + 19}
              y2="140"
              stroke={T.inkMuted}
              strokeWidth="1.2"
              markerEnd="url(#arrow-gqa-ink)"
            />
            <rect
              x={x}
              y="144"
              width="38"
              height="32"
              rx="4"
              fill={T.surface}
              stroke={T.border}
              strokeWidth="1.2"
            />
            <text
              x={x + 19}
              y="164"
              textAnchor="middle"
              fontFamily={T.fontMono}
              fontSize="10.5"
              fontWeight="500"
              fill={T.inkSecondary}
            >
              {`KV${idx + 1}`}
            </text>
          </g>
        ))}

        {/* KV Cache footprint bar */}
        <text
          x="30"
          y="202"
          fontFamily={T.fontSans}
          fontSize="10.5"
          fill={T.inkMuted}
        >
          KV Cache 体积
        </text>
        <text
          x="206"
          y="202"
          textAnchor="end"
          fontFamily={T.fontMono}
          fontSize="11"
          fontWeight="600"
          fill={T.inkSecondary}
        >
          1× KV
        </text>
        <rect
          x="30"
          y="210"
          width="176"
          height="14"
          rx="3"
          fill={T.surface}
          stroke={T.border}
          strokeWidth="1.2"
        />
        <line x1="74" y1="210" x2="74" y2="224" stroke={T.border} strokeWidth="1" />
        <line x1="118" y1="210" x2="118" y2="224" stroke={T.border} strokeWidth="1" />
        <line x1="162" y1="210" x2="162" y2="224" stroke={T.border} strokeWidth="1" />

        {/* Footer callout */}
        <rect
          x="26"
          y="240"
          width="184"
          height="58"
          rx="6"
          fill={T.surfaceWhite}
          stroke={T.border}
          strokeWidth="1"
        />
        <text
          x="118"
          y="262"
          textAnchor="middle"
          fontFamily={T.fontSans}
          fontSize="11"
          fontWeight="600"
          fill={T.inkSecondary}
        >
          每个 Q 头独立维护 K/V
        </text>
        <text
          x="118"
          y="282"
          textAnchor="middle"
          fontFamily={T.fontSans}
          fontSize="10.5"
          fill={T.inkMuted}
        >
          Decode 显存与带宽开销最高
        </text>
      </g>

      {/* ==================== COLUMN 2: GQA ==================== */}
      <g>
        <text
          x="338"
          y="34"
          textAnchor="middle"
          fontFamily={T.fontSerif}
          fontSize="13"
          fontWeight="600"
          fill={T.sage}
        >
          GQA
        </text>
        <text
          x="338"
          y="50"
          textAnchor="middle"
          fontFamily={T.fontSans}
          fontSize="10.5"
          fill={T.inkMuted}
        >
          Grouped-Query (g = 2)
        </text>

        {/* Subtle group brackets */}
        <rect
          x="245"
          y="65"
          width="90"
          height="38"
          rx="6"
          fill="none"
          stroke={T.sage}
          strokeWidth="1"
          strokeDasharray="3 2"
          strokeOpacity="0.55"
        />
        <rect
          x="341"
          y="65"
          width="90"
          height="38"
          rx="6"
          fill="none"
          stroke={T.sage}
          strokeWidth="1"
          strokeDasharray="3 2"
          strokeOpacity="0.55"
        />

        {/* 4 Query heads in 2 groups */}
        {gqaXs.map((x, idx) => (
          <g key={`gqa-q-${idx}`}>
            <rect
              x={x}
              y="70"
              width="38"
              height="28"
              rx="4"
              fill={T.surfaceSlate}
              stroke={T.slate}
              strokeWidth="1.2"
            />
            <text
              x={x + 19}
              y="88"
              textAnchor="middle"
              fontFamily={T.fontMono}
              fontSize="11"
              fontWeight="600"
              fill={T.ink}
            >
              {`Q${idx + 1}`}
            </text>
          </g>
        ))}

        {/* 2-to-1 converging arrows */}
        <path
          d="M 269 98 C 269 118, 286 122, 288 140"
          fill="none"
          stroke={T.sage}
          strokeWidth="1.3"
          markerEnd="url(#arrow-gqa-sage)"
        />
        <path
          d="M 311 98 C 311 118, 294 122, 292 140"
          fill="none"
          stroke={T.sage}
          strokeWidth="1.3"
          markerEnd="url(#arrow-gqa-sage)"
        />
        <path
          d="M 365 98 C 365 118, 382 122, 384 140"
          fill="none"
          stroke={T.sage}
          strokeWidth="1.3"
          markerEnd="url(#arrow-gqa-sage)"
        />
        <path
          d="M 407 98 C 407 118, 390 122, 388 140"
          fill="none"
          stroke={T.sage}
          strokeWidth="1.3"
          markerEnd="url(#arrow-gqa-sage)"
        />

        {/* 2 Shared KV heads */}
        <rect
          x="260"
          y="144"
          width="60"
          height="32"
          rx="4"
          fill={T.surfaceSage}
          stroke={T.sage}
          strokeWidth="1.3"
        />
        <text
          x="290"
          y="164"
          textAnchor="middle"
          fontFamily={T.fontMono}
          fontSize="11"
          fontWeight="600"
          fill={T.sage}
        >
          KV1
        </text>
        <rect
          x="356"
          y="144"
          width="60"
          height="32"
          rx="4"
          fill={T.surfaceSage}
          stroke={T.sage}
          strokeWidth="1.3"
        />
        <text
          x="386"
          y="164"
          textAnchor="middle"
          fontFamily={T.fontMono}
          fontSize="11"
          fontWeight="600"
          fill={T.sage}
        >
          KV2
        </text>

        {/* KV Cache footprint bar */}
        <text
          x="250"
          y="202"
          fontFamily={T.fontSans}
          fontSize="10.5"
          fill={T.inkMuted}
        >
          KV Cache 体积
        </text>
        <text
          x="426"
          y="202"
          textAnchor="end"
          fontFamily={T.fontMono}
          fontSize="11"
          fontWeight="600"
          fill={T.sage}
        >
          1/g KV
        </text>
        <rect
          x="250"
          y="210"
          width="176"
          height="14"
          rx="3"
          fill={T.bg}
          stroke={T.border}
          strokeWidth="1"
          strokeDasharray="3 2"
        />
        <rect
          x="250"
          y="210"
          width="88"
          height="14"
          rx="3"
          fill={T.surfaceSage}
          stroke={T.sage}
          strokeWidth="1.2"
        />
        <line x1="294" y1="210" x2="294" y2="224" stroke={T.sage} strokeWidth="1" />

        {/* Footer callout */}
        <rect
          x="246"
          y="240"
          width="184"
          height="58"
          rx="6"
          fill={T.surfaceWhite}
          stroke={T.border}
          strokeWidth="1"
        />
        <text
          x="338"
          y="262"
          textAnchor="middle"
          fontFamily={T.fontSans}
          fontSize="11"
          fontWeight="600"
          fill={T.sage}
        >
          每 g 个 Q 头共享 1 组 K/V
        </text>
        <text
          x="338"
          y="282"
          textAnchor="middle"
          fontFamily={T.fontSans}
          fontSize="10.5"
          fill={T.inkMuted}
        >
          算术强度提升 g 倍 · 工程甜点
        </text>
      </g>

      {/* ==================== COLUMN 3: MLA ==================== */}
      <g>
        <text
          x="570"
          y="34"
          textAnchor="middle"
          fontFamily={T.fontSerif}
          fontSize="13"
          fontWeight="600"
          fill={T.accent}
        >
          MLA
        </text>
        <text
          x="570"
          y="50"
          textAnchor="middle"
          fontFamily={T.fontSans}
          fontSize="10.5"
          fill={T.inkMuted}
        >
          Multi-Head Latent
        </text>

        {/* Hidden state h_t */}
        <rect
          x="498"
          y="68"
          width="144"
          height="28"
          rx="4"
          fill={T.surface}
          stroke={T.border}
          strokeWidth="1.2"
        />
        <text
          x="570"
          y="86"
          textAnchor="middle"
          fontFamily={T.fontMono}
          fontSize="11"
          fontWeight="600"
          fill={T.ink}
        >
          h_t (Hidden State)
        </text>

        {/* Downward low-rank projection */}
        <line
          x1="570"
          y1="96"
          x2="570"
          y2="132"
          stroke={T.accent}
          strokeWidth="1.5"
          markerEnd="url(#arrow-gqa-accent)"
        />
        <text
          x="560"
          y="118"
          textAnchor="end"
          fontFamily={T.fontSans}
          fontSize="10.5"
          fill={T.inkSecondary}
        >
          低秩压缩
        </text>
        <text
          x="580"
          y="118"
          textAnchor="start"
          fontFamily={T.fontMono}
          fontSize="11"
          fontWeight="600"
          fill={T.accent}
        >
          W_DKV
        </text>

        {/* Cached latent vector c_t^{KV} */}
        <rect
          x="488"
          y="136"
          width="164"
          height="42"
          rx="6"
          fill={T.surfaceWarm}
          stroke={T.accent}
          strokeWidth="1.5"
        />
        <text
          x="570"
          y="154"
          textAnchor="middle"
          fontFamily={T.fontMono}
          fontSize="11.5"
          fontWeight="700"
          fill={T.accent}
        >
          c_t^KV 联合潜在向量
        </text>
        <text
          x="570"
          y="170"
          textAnchor="middle"
          fontFamily={T.fontSans}
          fontSize="10.5"
          fill={T.inkSecondary}
        >
          仅缓存极小压缩状态
        </text>

        {/* KV Cache footprint bar */}
        <text
          x="474"
          y="202"
          fontFamily={T.fontSans}
          fontSize="10.5"
          fill={T.inkMuted}
        >
          KV Cache 体积
        </text>
        <text
          x="666"
          y="202"
          textAnchor="end"
          fontFamily={T.fontMono}
          fontSize="11"
          fontWeight="700"
          fill={T.accent}
        >
          ~5–10% KV
        </text>
        <rect
          x="474"
          y="210"
          width="192"
          height="14"
          rx="3"
          fill={T.bg}
          stroke={T.border}
          strokeWidth="1"
          strokeDasharray="3 2"
        />
        <rect
          x="474"
          y="210"
          width="18"
          height="14"
          rx="3"
          fill={T.surfaceWarm}
          stroke={T.accent}
          strokeWidth="1.4"
        />

        {/* Decode Weight Absorption callout */}
        <rect
          x="468"
          y="240"
          width="204"
          height="58"
          rx="6"
          fill={T.surfaceWarm}
          stroke={T.accent}
          strokeWidth="1.2"
          strokeDasharray="4 2"
        />
        <text
          x="570"
          y="258"
          textAnchor="middle"
          fontFamily={T.fontSans}
          fontSize="11"
          fontWeight="600"
          fill={T.accent}
        >
          Decode 权重吸收 (Absorption)
        </text>
        <text
          x="570"
          y="274"
          textAnchor="middle"
          fontFamily={T.fontMono}
          fontSize="10.5"
          fill={T.inkSecondary}
        >
          W_UK, W_UV 并入 W_Q, W_O
        </text>
        <text
          x="570"
          y="290"
          textAnchor="middle"
          fontFamily={T.fontSans}
          fontSize="10.5"
          fill={T.inkMuted}
        >
          无需在解码期还原完整 K/V
        </text>
      </g>
    </svg>
  );
}

function PagedAttentionDiagram() {
  const hbmBlocks: Array<{
    id: number;
    label: string;
    kind: 'shared' | 'reqA' | 'reqB' | 'other' | 'free';
  }> = [
    { id: 0, label: '其他', kind: 'other' },
    { id: 1, label: 'A · L1', kind: 'reqA' },
    { id: 2, label: '空闲', kind: 'free' },
    { id: 3, label: 'Sys (×2)', kind: 'shared' },
    { id: 4, label: '空闲', kind: 'free' },
    { id: 5, label: '其他', kind: 'other' },
    { id: 6, label: '空闲', kind: 'free' },
    { id: 7, label: 'A · L2', kind: 'reqA' },
    { id: 8, label: '其他', kind: 'other' },
    { id: 9, label: '空闲', kind: 'free' },
    { id: 10, label: 'B · L1', kind: 'reqB' },
    { id: 11, label: '空闲', kind: 'free' },
  ];

  const getBlockStyle = (kind: (typeof hbmBlocks)[number]['kind']) => {
    switch (kind) {
      case 'shared':
        return { fill: T.surfaceWarm, stroke: T.ochre, text: T.ochre, dashed: false, sw: 1.5 };
      case 'reqA':
        return { fill: T.surfaceWarm, stroke: T.accent, text: T.accent, dashed: false, sw: 1.4 };
      case 'reqB':
        return { fill: T.surfaceSage, stroke: T.sage, text: T.sage, dashed: false, sw: 1.4 };
      case 'other':
        return { fill: T.surface, stroke: T.border, text: T.inkMuted, dashed: false, sw: 1 };
      case 'free':
        return { fill: T.bg, stroke: T.border, text: T.inkMuted, dashed: true, sw: 1 };
    }
  };

  return (
    <svg
      viewBox="0 0 700 340"
      width="100%"
      style={{ display: 'block', height: 'auto' }}
      role="img"
      aria-label="PagedAttention 虚拟分页机制：逻辑连续序列通过 Block Table 映射到非连续物理 HBM 块"
    >
      <defs>
        <marker
          id="arrow-pa-ochre"
          viewBox="0 0 8 8"
          refX="6.5"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.2 L 7 4 L 1 6.8 z" fill={T.ochre} />
        </marker>
        <marker
          id="arrow-pa-accent"
          viewBox="0 0 8 8"
          refX="6.5"
          refY="4"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.2 L 7 4 L 1 6.8 z" fill={T.accent} />
        </marker>
        <marker
          id="arrow-pa-sage"
          viewBox="0 0 8 8"
          refX="6.5"
          refY="4"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.2 L 7 4 L 1 6.8 z" fill={T.sage} />
        </marker>
      </defs>

      <rect x="0" y="0" width="700" height="340" fill={T.bg} />

      {/* Column headers */}
      <text
        x="118"
        y="28"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="11.5"
        fontWeight="600"
        fill={T.ink}
      >
        1. 逻辑连续序列 (Logical)
      </text>
      <text
        x="325"
        y="28"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="11.5"
        fontWeight="600"
        fill={T.ink}
      >
        2. Block Table
      </text>
      <text
        x="568"
        y="28"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="11.5"
        fontWeight="600"
        fill={T.ink}
      >
        3. 物理显存池 (HBM Blocks)
      </text>

      {/* ==================== LEFT: LOGICAL BLOCKS ==================== */}
      {/* Request A */}
      <rect
        x="20"
        y="44"
        width="196"
        height="116"
        rx="6"
        fill={T.surfaceWhite}
        stroke={T.border}
        strokeWidth="1.2"
      />
      <text
        x="30"
        y="62"
        fontFamily={T.fontSans}
        fontSize="11"
        fontWeight="700"
        fill={T.accent}
      >
        Request A
      </text>
      <text
        x="206"
        y="62"
        textAnchor="end"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fill={T.inkMuted}
      >
        连续逻辑视图
      </text>

      {/* Req A L0 (Shared CoW) */}
      <rect
        x="28"
        y="72"
        width="180"
        height="24"
        rx="4"
        fill={T.surfaceWarm}
        stroke={T.ochre}
        strokeWidth="1.3"
      />
      <text x="36" y="88" fontFamily={T.fontMono} fontSize="10.5" fontWeight="600" fill={T.ochre}>
        L0: Sys Prompt
      </text>
      <text
        x="200"
        y="88"
        textAnchor="end"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fontWeight="600"
        fill={T.ochre}
      >
        共享
      </text>

      {/* Req A L1 */}
      <rect
        x="28"
        y="100"
        width="180"
        height="24"
        rx="4"
        fill={T.surfaceWarm}
        stroke={T.accent}
        strokeWidth="1.2"
      />
      <text x="36" y="116" fontFamily={T.fontMono} fontSize="10.5" fill={T.ink}>
        L1: "The quick brown"
      </text>

      {/* Req A L2 */}
      <rect
        x="28"
        y="128"
        width="180"
        height="24"
        rx="4"
        fill={T.surfaceWarm}
        stroke={T.accent}
        strokeWidth="1.2"
      />
      <text x="36" y="144" fontFamily={T.fontMono} fontSize="10.5" fill={T.ink}>
        L2: "fox jumps over"
      </text>

      {/* Request B */}
      <rect
        x="20"
        y="176"
        width="196"
        height="90"
        rx="6"
        fill={T.surfaceWhite}
        stroke={T.border}
        strokeWidth="1.2"
      />
      <text
        x="30"
        y="194"
        fontFamily={T.fontSans}
        fontSize="11"
        fontWeight="700"
        fill={T.sage}
      >
        Request B
      </text>
      <text
        x="206"
        y="194"
        textAnchor="end"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fill={T.inkMuted}
      >
        复用系统前缀
      </text>

      {/* Req B L0 (Shared CoW) */}
      <rect
        x="28"
        y="204"
        width="180"
        height="24"
        rx="4"
        fill={T.surfaceWarm}
        stroke={T.ochre}
        strokeWidth="1.3"
      />
      <text x="36" y="220" fontFamily={T.fontMono} fontSize="10.5" fontWeight="600" fill={T.ochre}>
        L0: Sys Prompt
      </text>
      <text
        x="200"
        y="220"
        textAnchor="end"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fontWeight="600"
        fill={T.ochre}
      >
        共享
      </text>

      {/* Req B L1 */}
      <rect
        x="28"
        y="232"
        width="180"
        height="24"
        rx="4"
        fill={T.surfaceSage}
        stroke={T.sage}
        strokeWidth="1.2"
      />
      <text x="36" y="248" fontFamily={T.fontMono} fontSize="10.5" fill={T.ink}>
        L1: "Explain KV..."
      </text>

      {/* Copy-on-Write Callout */}
      <rect
        x="20"
        y="282"
        width="196"
        height="40"
        rx="5"
        fill={T.surface}
        stroke={T.border}
        strokeWidth="1"
      />
      <text
        x="118"
        y="298"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fontWeight="600"
        fill={T.ochre}
      >
        写时复制 (Copy-on-Write)
      </text>
      <text
        x="118"
        y="314"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fill={T.inkMuted}
      >
        多请求只读共享同一物理块 #3
      </text>

      {/* ==================== MIDDLE: BLOCK TABLES ==================== */}
      {/* Table A */}
      <rect
        x="258"
        y="52"
        width="134"
        height="104"
        rx="6"
        fill={T.surface}
        stroke={T.border}
        strokeWidth="1.2"
      />
      <text
        x="325"
        y="70"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fontWeight="600"
        fill={T.accent}
      >
        Req A 页表
      </text>
      <line x1="266" y1="77" x2="384" y2="77" stroke={T.border} strokeWidth="1" />

      <text x="325" y="96" textAnchor="middle" fontFamily={T.fontMono} fontSize="11" fontWeight="600" fill={T.ochre}>
        L0  →  Phys #3
      </text>
      <text x="325" y="120" textAnchor="middle" fontFamily={T.fontMono} fontSize="11" fontWeight="600" fill={T.accent}>
        L1  →  Phys #1
      </text>
      <text x="325" y="144" textAnchor="middle" fontFamily={T.fontMono} fontSize="11" fontWeight="600" fill={T.accent}>
        L2  →  Phys #7
      </text>

      {/* Table B */}
      <rect
        x="258"
        y="184"
        width="134"
        height="80"
        rx="6"
        fill={T.surface}
        stroke={T.border}
        strokeWidth="1.2"
      />
      <text
        x="325"
        y="202"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fontWeight="600"
        fill={T.sage}
      >
        Req B 页表
      </text>
      <line x1="266" y1="209" x2="384" y2="209" stroke={T.border} strokeWidth="1" />

      <text x="325" y="228" textAnchor="middle" fontFamily={T.fontMono} fontSize="11" fontWeight="600" fill={T.ochre}>
        L0  →  Phys #3
      </text>
      <text x="325" y="252" textAnchor="middle" fontFamily={T.fontMono} fontSize="11" fontWeight="600" fill={T.sage}>
        L1  →  Phys #10
      </text>

      {/* Bottom middle caption */}
      <text
        x="325"
        y="306"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fill={T.inkMuted}
      >
        逻辑连续 → 物理离散
      </text>

      {/* Connectors: Logical -> Block Tables */}
      <path d="M 208 84 L 255 92" fill="none" stroke={T.ochre} strokeWidth="1.3" markerEnd="url(#arrow-pa-ochre)" />
      <path d="M 208 112 L 255 116" fill="none" stroke={T.accent} strokeWidth="1.3" markerEnd="url(#arrow-pa-accent)" />
      <path d="M 208 140 L 255 140" fill="none" stroke={T.accent} strokeWidth="1.3" markerEnd="url(#arrow-pa-accent)" />
      <path d="M 208 216 L 255 224" fill="none" stroke={T.ochre} strokeWidth="1.3" markerEnd="url(#arrow-pa-ochre)" />
      <path d="M 208 244 L 255 248" fill="none" stroke={T.sage} strokeWidth="1.3" markerEnd="url(#arrow-pa-sage)" />

      {/* ==================== RIGHT: PHYSICAL HBM POOL ==================== */}
      <rect
        x="456"
        y="44"
        width="224"
        height="236"
        rx="6"
        fill={T.surfaceWhite}
        stroke={T.border}
        strokeWidth="1.2"
      />

      {/* 3x4 HBM Block Grid (#0 - #11) */}
      {hbmBlocks.map((blk) => {
        const col = blk.id % 3;
        const row = Math.floor(blk.id / 3);
        const bx = 465 + col * 72;
        const by = 68 + row * 54;
        const st = getBlockStyle(blk.kind);

        return (
          <g key={`hbm-${blk.id}`}>
            <rect
              x={bx}
              y={by}
              width="62"
              height="40"
              rx="4"
              fill={st.fill}
              stroke={st.stroke}
              strokeWidth={st.sw}
              strokeDasharray={st.dashed ? '3 2' : undefined}
            />
            <text
              x={bx + 31}
              y={by + 16}
              textAnchor="middle"
              fontFamily={T.fontMono}
              fontSize="10.5"
              fontWeight="600"
              fill={st.text}
            >
              {`#${blk.id}`}
            </text>
            <text
              x={bx + 31}
              y={by + 31}
              textAnchor="middle"
              fontFamily={T.fontSans}
              fontSize="10.5"
              fill={blk.kind === 'free' || blk.kind === 'other' ? T.inkMuted : T.ink}
            >
              {blk.label}
            </text>
          </g>
        );
      })}

      {/* Connectors: Block Tables -> Physical HBM (corridor-routed, zero block overlap) */}
      {/* A.L0 & B.L0 -> #3 (Row 1, Col 0, y=122..162) */}
      <path
        d="M 392 92 L 414 92 L 414 136 L 462 136"
        fill="none"
        stroke={T.ochre}
        strokeWidth="1.5"
        markerEnd="url(#arrow-pa-ochre)"
      />
      <path
        d="M 392 224 L 414 224 L 414 148 L 462 148"
        fill="none"
        stroke={T.ochre}
        strokeWidth="1.5"
        markerEnd="url(#arrow-pa-ochre)"
      />
      {/* A.L1 -> #1 (Row 0, Col 1, x=537..599, y=68) via top corridor y=55 */}
      <path
        d="M 392 116 L 428 116 L 428 55 L 568 55 L 568 66"
        fill="none"
        stroke={T.accent}
        strokeWidth="1.4"
        markerEnd="url(#arrow-pa-accent)"
      />
      {/* A.L2 -> #7 (Row 2, Col 1, x=537..599, y=176) via corridor y=167 */}
      <path
        d="M 392 140 L 438 140 L 438 167 L 568 167 L 568 175"
        fill="none"
        stroke={T.accent}
        strokeWidth="1.4"
        markerEnd="url(#arrow-pa-accent)"
      />
      {/* B.L1 -> #10 (Row 3, Col 1, x=537..599, y=230) via corridor y=221 */}
      <path
        d="M 392 248 L 438 248 L 438 221 L 568 221 L 568 229"
        fill="none"
        stroke={T.sage}
        strokeWidth="1.4"
        markerEnd="url(#arrow-pa-sage)"
      />

      {/* Bottom right utilization note */}
      <rect
        x="456"
        y="290"
        width="224"
        height="32"
        rx="5"
        fill={T.surfaceSage}
        stroke={T.sage}
        strokeWidth="1.1"
      />
      <text
        x="568"
        y="310"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fontWeight="600"
        fill={T.sage}
      >
        按需分配 · 零外部碎片 · 利用率 &gt;96%
      </text>
    </svg>
  );
}

function ContinuousBatchingDiagram() {
  const colW = 48;
  const startX = 92;
  const boxW = 44;

  const tokenStyle = (type: 'P' | 'D' | 'EOS') => {
    if (type === 'P') {
      return { fill: T.surfaceSlate, stroke: T.slate, text: T.slate, weight: '600' };
    }
    if (type === 'D') {
      return { fill: T.surfaceSage, stroke: T.sage, text: T.ink, weight: '500' };
    }
    return { fill: T.surfaceWarm, stroke: T.accent, text: T.accent, weight: '700' };
  };

  const renderTokens = (
    rowY: number,
    height: number,
    items: Array<{ t: number; label: string; type: 'P' | 'D' | 'EOS' }>,
    keyPrefix: string,
  ) =>
    items.map((item) => {
      const st = tokenStyle(item.type);
      const x = startX + item.t * colW;
      return (
        <g key={`${keyPrefix}-${item.t}`}>
          <rect
            x={x}
            y={rowY}
            width={boxW}
            height={height}
            rx="4"
            fill={st.fill}
            stroke={st.stroke}
            strokeWidth="1.2"
          />
          <text
            x={x + boxW / 2}
            y={rowY + height / 2 + 4}
            textAnchor="middle"
            fontFamily={T.fontMono}
            fontSize="10.5"
            fontWeight={st.weight}
            fill={st.text}
          >
            {item.label}
          </text>
        </g>
      );
    });

  const staticReq1: Array<{ t: number; label: string; type: 'P' | 'D' | 'EOS' }> = [
    { t: 0, label: 'P1', type: 'P' },
    { t: 1, label: 'D1', type: 'D' },
    { t: 2, label: 'D1', type: 'D' },
    { t: 3, label: 'EOS', type: 'EOS' },
  ];

  const staticReq2: Array<{ t: number; label: string; type: 'P' | 'D' | 'EOS' }> = [
    { t: 0, label: 'P2', type: 'P' },
    { t: 1, label: 'D2', type: 'D' },
    { t: 2, label: 'D2', type: 'D' },
    { t: 3, label: 'D2', type: 'D' },
    { t: 4, label: 'D2', type: 'D' },
    { t: 5, label: 'D2', type: 'D' },
    { t: 6, label: 'D2', type: 'D' },
    { t: 7, label: 'EOS', type: 'EOS' },
  ];

  const staticReq3: Array<{ t: number; label: string; type: 'P' | 'D' | 'EOS' }> = [
    { t: 8, label: 'P3', type: 'P' },
    { t: 9, label: 'D3', type: 'D' },
    { t: 10, label: 'D3', type: 'D' },
    { t: 11, label: 'EOS', type: 'EOS' },
  ];

  const cbSlot1: Array<{ t: number; label: string; type: 'P' | 'D' | 'EOS' }> = [
    { t: 0, label: 'P1', type: 'P' },
    { t: 1, label: 'D1', type: 'D' },
    { t: 2, label: 'D1', type: 'D' },
    { t: 3, label: 'EOS', type: 'EOS' },
    { t: 4, label: 'P3', type: 'P' },
    { t: 5, label: 'D3', type: 'D' },
    { t: 6, label: 'D3', type: 'D' },
    { t: 7, label: 'EOS', type: 'EOS' },
    { t: 8, label: 'P4', type: 'P' },
    { t: 9, label: 'D4', type: 'D' },
    { t: 10, label: 'D4', type: 'D' },
    { t: 11, label: 'D4', type: 'D' },
  ];

  const cbSlot2: Array<{ t: number; label: string; type: 'P' | 'D' | 'EOS' }> = [
    { t: 0, label: 'P2', type: 'P' },
    { t: 1, label: 'D2', type: 'D' },
    { t: 2, label: 'D2', type: 'D' },
    { t: 3, label: 'D2', type: 'D' },
    { t: 4, label: 'D2', type: 'D' },
    { t: 5, label: 'D2', type: 'D' },
    { t: 6, label: 'D2', type: 'D' },
    { t: 7, label: 'EOS', type: 'EOS' },
    { t: 8, label: 'P5', type: 'P' },
    { t: 9, label: 'D5', type: 'D' },
    { t: 10, label: 'D5', type: 'D' },
    { t: 11, label: 'D5', type: 'D' },
  ];

  return (
    <svg
      viewBox="0 0 700 340"
      width="100%"
      style={{ display: 'block', height: 'auto' }}
      role="img"
      aria-label="静态批处理（Padding 空泡）与连续批处理（迭代级动态插槽）时间轴对比"
    >
      <defs>
        <pattern
          id="hatch-cb-idle"
          width="8"
          height="8"
          patternTransform="rotate(45 0 0)"
          patternUnits="userSpaceOnUse"
        >
          <rect width="8" height="8" fill={T.surface} />
          <line x1="0" y1="0" x2="0" y2="8" stroke={T.border} strokeWidth="1.4" />
        </pattern>
      </defs>

      <rect x="0" y="0" width="700" height="340" fill={T.bg} />

      {/* ==================== TOP: STATIC BATCHING ==================== */}
      <rect
        x="18"
        y="14"
        width="664"
        height="136"
        rx="6"
        fill={T.surfaceWhite}
        stroke={T.border}
        strokeWidth="1.2"
      />
      <text
        x="32"
        y="35"
        fontFamily={T.fontSans}
        fontSize="12"
        fontWeight="700"
        fill={T.ink}
      >
        静态批处理 (Static Batching)
      </text>
      <rect
        x="556"
        y="21"
        width="112"
        height="21"
        rx="4"
        fill={T.surfaceWarm}
        stroke={T.accent}
        strokeWidth="1"
      />
      <text
        x="612"
        y="35"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fontWeight="600"
        fill={T.accent}
      >
        GPU 空转浪费
      </text>

      {/* Row labels */}
      <text x="32" y="69" fontFamily={T.fontMono} fontSize="11" fontWeight="600" fill={T.inkSecondary}>
        Req 1
      </text>
      <text x="32" y="101" fontFamily={T.fontMono} fontSize="11" fontWeight="600" fill={T.inkSecondary}>
        Req 2
      </text>
      <text x="32" y="133" fontFamily={T.fontMono} fontSize="11" fontWeight="600" fill={T.inkSecondary}>
        Req 3
      </text>

      {renderTokens(52, 24, staticReq1, 's1')}
      {renderTokens(84, 24, staticReq2, 's2')}
      {renderTokens(116, 24, staticReq3, 's3')}

      {/* Idle padding bubble for Req 1 (t4..t7) */}
      <rect
        x={startX + 4 * colW}
        y="52"
        width={4 * colW - 4}
        height="24"
        rx="4"
        fill="url(#hatch-cb-idle)"
        stroke={T.border}
        strokeWidth="1.1"
        strokeDasharray="3 2"
      />
      <rect x="314" y="55" width="128" height="18" rx="3" fill={T.bg} fillOpacity="0.92" />
      <text
        x="378"
        y="68"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fill={T.inkMuted}
      >
        空等填充 (Padding)
      </text>

      {/* Blocked queue bar for Req 3 (t0..t7) */}
      <rect
        x={startX}
        y="116"
        width={8 * colW - 4}
        height="24"
        rx="4"
        fill={T.surface}
        stroke={T.border}
        strokeWidth="1.1"
        strokeDasharray="3 2"
      />
      <text
        x={startX + (8 * colW - 4) / 2}
        y="132"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fill={T.inkMuted}
      >
        队列中阻塞等待 Batch 1 最长请求结束
      </text>

      {/* Batch 1 synchronization barrier */}
      <line
        x1={startX + 8 * colW - 2}
        y1="48"
        x2={startX + 8 * colW - 2}
        y2="144"
        stroke={T.accent}
        strokeWidth="1.3"
        strokeDasharray="4 3"
      />

      {/* ==================== BOTTOM: CONTINUOUS BATCHING ==================== */}
      <rect
        x="18"
        y="164"
        width="664"
        height="136"
        rx="6"
        fill={T.surfaceWhite}
        stroke={T.border}
        strokeWidth="1.2"
      />
      <text
        x="32"
        y="185"
        fontFamily={T.fontSans}
        fontSize="12"
        fontWeight="700"
        fill={T.ink}
      >
        连续批处理 (Continuous Batching)
      </text>
      <rect
        x="540"
        y="171"
        width="128"
        height="21"
        rx="4"
        fill={T.surfaceSage}
        stroke={T.sage}
        strokeWidth="1"
      />
      <text
        x="604"
        y="185"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fontWeight="600"
        fill={T.sage}
      >
        零空等 · 动态合批
      </text>

      {/* Subtle iteration grid ticks */}
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={`tick-${i}`}>
          {i > 0 && (
            <line
              x1={startX + i * colW - 2}
              y1="204"
              x2={startX + i * colW - 2}
              y2="278"
              stroke={T.border}
              strokeWidth="1"
              strokeOpacity="0.45"
              strokeDasharray="2 2"
            />
          )}
          <text
            x={startX + i * colW + boxW / 2}
            y="292"
            textAnchor="middle"
            fontFamily={T.fontMono}
            fontSize="10.5"
            fill={T.inkMuted}
          >
            {`t${i}`}
          </text>
        </g>
      ))}

      {/* Dynamic insertion callout at t4 */}
      <line
        x1={startX + 4 * colW - 2}
        y1="200"
        x2={startX + 4 * colW - 2}
        y2="244"
        stroke={T.accent}
        strokeWidth="1.5"
      />
      <text
        x={startX + 4 * colW + 4}
        y="206"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fontWeight="600"
        fill={T.accent}
      >
        &lt;EOS&gt; 后下一步立即插入 Req 3
      </text>

      {/* Slot labels */}
      <text x="32" y="231" fontFamily={T.fontMono} fontSize="11" fontWeight="600" fill={T.ink}>
        Slot 1
      </text>
      <text x="32" y="265" fontFamily={T.fontMono} fontSize="11" fontWeight="600" fill={T.ink}>
        Slot 2
      </text>

      {renderTokens(214, 26, cbSlot1, 'cb1')}
      {renderTokens(248, 26, cbSlot2, 'cb2')}

      {/* ==================== LEGEND ==================== */}
      <g transform="translate(52, 314)">
        <rect x="0" y="0" width="14" height="14" rx="3" fill={T.surfaceSlate} stroke={T.slate} strokeWidth="1.1" />
        <text x="20" y="11" fontFamily={T.fontSans} fontSize="10.5" fill={T.inkSecondary}>
          P · Prefill 预填充
        </text>

        <rect x="138" y="0" width="14" height="14" rx="3" fill={T.surfaceSage} stroke={T.sage} strokeWidth="1.1" />
        <text x="158" y="11" fontFamily={T.fontSans} fontSize="10.5" fill={T.inkSecondary}>
          D · Decode 解码步
        </text>

        <rect x="284" y="0" width="14" height="14" rx="3" fill={T.surfaceWarm} stroke={T.accent} strokeWidth="1.1" />
        <text x="304" y="11" fontFamily={T.fontSans} fontSize="10.5" fill={T.inkSecondary}>
          EOS · 完成并立即释放槽位
        </text>

        <rect
          x="462"
          y="0"
          width="14"
          height="14"
          rx="3"
          fill="url(#hatch-cb-idle)"
          stroke={T.border}
          strokeWidth="1.1"
          strokeDasharray="2 1"
        />
        <text x="482" y="11" fontFamily={T.fontSans} fontSize="10.5" fill={T.inkSecondary}>
          Padding 空泡浪费
        </text>
      </g>
    </svg>
  );
}

function ChunkedPrefillDiagram() {
  return (
    <svg
      viewBox="0 0 700 325"
      width="100%"
      style={{ display: 'block', height: 'auto' }}
      role="img"
      aria-label="Chunked Prefill 单步固定 Token 预算：Decode 与 Prefill 切片混合共享权重读取"
    >
      <defs>
        <marker
          id="arrow-cp-sage"
          viewBox="0 0 8 8"
          refX="6.5"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.2 L 7 4 L 1 6.8 z" fill={T.sage} />
        </marker>
        <marker
          id="arrow-cp-accent"
          viewBox="0 0 8 8"
          refX="6.5"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.2 L 7 4 L 1 6.8 z" fill={T.accent} />
        </marker>
        <marker
          id="arrow-cp-ink"
          viewBox="0 0 8 8"
          refX="6.5"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.2 L 7 4 L 1 6.8 z" fill={T.inkMuted} />
        </marker>
      </defs>

      <rect x="0" y="0" width="700" height="325" fill={T.bg} />

      {/* Top header & budget ruler */}
      <text x="28" y="32" fontFamily={T.fontSans} fontSize="12" fontWeight="700" fill={T.ink}>
        单步迭代固定预算 (Token Budget = 2048 Tokens)
      </text>
      <text
        x="672"
        y="32"
        textAnchor="end"
        fontFamily={T.fontMono}
        fontSize="11"
        fill={T.inkMuted}
      >
        Iteration Step t
      </text>

      {/* Budget span ruler */}
      <line x1="28" y1="44" x2="672" y2="44" stroke={T.border} strokeWidth="1" />
      <line x1="28" y1="40" x2="28" y2="48" stroke={T.border} strokeWidth="1.2" />
      <line x1="672" y1="40" x2="672" y2="48" stroke={T.border} strokeWidth="1.2" />

      {/* ==================== TOP BAR: MIXED TOKEN BUDGET ==================== */}
      {/* Sage segment: Active Decode Tokens */}
      <rect
        x="28"
        y="56"
        width="192"
        height="68"
        rx="6"
        fill={T.surfaceSage}
        stroke={T.sage}
        strokeWidth="1.5"
      />
      <text
        x="124"
        y="76"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="11.5"
        fontWeight="700"
        fill={T.sage}
      >
        活跃 Decode Tokens
      </text>
      <text
        x="124"
        y="94"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="11"
        fontWeight="600"
        fill={T.ink}
      >
        128 Tokens (全量优先)
      </text>
      <text
        x="124"
        y="112"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fill={T.inkSecondary}
      >
        Memory-bound · 零卡顿
      </text>

      {/* Plus badge */}
      <circle cx="232" cy="90" r="10" fill={T.surfaceWhite} stroke={T.border} strokeWidth="1.2" />
      <text
        x="232"
        y="94"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="12"
        fontWeight="700"
        fill={T.inkSecondary}
      >
        +
      </text>

      {/* Terracotta segment: Prefill Chunk */}
      <rect
        x="244"
        y="56"
        width="428"
        height="68"
        rx="6"
        fill={T.surfaceWarm}
        stroke={T.accent}
        strokeWidth="1.5"
      />
      <text
        x="458"
        y="76"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="11.5"
        fontWeight="700"
        fill={T.accent}
      >
        长 Prompt 的 Prefill 切片 (Chunk 1 / N)
      </text>
      <text
        x="458"
        y="94"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="11"
        fontWeight="600"
        fill={T.ink}
      >
        1920 Tokens · 填满剩余预算
      </text>
      <text
        x="458"
        y="112"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fill={T.inkSecondary}
      >
        Compute-bound · 顺带打满算力
      </text>

      {/* ==================== FLOW ARROWS ==================== */}
      {/* Converging arrows into Unified GEMM */}
      <path
        d="M 124 124 C 124 146, 178 144, 186 168"
        fill="none"
        stroke={T.sage}
        strokeWidth="1.5"
        markerEnd="url(#arrow-cp-sage)"
      />
      <path
        d="M 356 124 C 356 146, 302 144, 294 168"
        fill="none"
        stroke={T.accent}
        strokeWidth="1.5"
        markerEnd="url(#arrow-cp-accent)"
      />
      <rect x="166" y="137" width="148" height="20" rx="4" fill={T.bg} />
      <text
        x="240"
        y="151"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fontWeight="600"
        fill={T.inkSecondary}
      >
        拼接为 [2048, H] 统一批次
      </text>

      {/* Dashed arrow to remaining prompt suffix queue */}
      <line
        x1="566"
        y1="124"
        x2="566"
        y2="168"
        stroke={T.inkMuted}
        strokeWidth="1.3"
        strokeDasharray="4 3"
        markerEnd="url(#arrow-cp-ink)"
      />
      <text x="576" y="151" fontFamily={T.fontSans} fontSize="10.5" fill={T.inkMuted}>
        剩余后缀排队
      </text>

      {/* ==================== BOTTOM LEFT: UNIFIED LINEAR / FFN GEMM ==================== */}
      <rect
        x="28"
        y="172"
        width="412"
        height="132"
        rx="6"
        fill={T.surfaceWhite}
        stroke={T.border}
        strokeWidth="1.3"
      />
      <path
        d="M 34 172 H 434 A 6 6 0 0 1 440 178 V 200 H 28 V 178 A 6 6 0 0 1 34 172 Z"
        fill={T.surface}
      />
      <line x1="28" y1="200" x2="440" y2="200" stroke={T.border} strokeWidth="1" />
      <text
        x="42"
        y="190"
        fontFamily={T.fontSans}
        fontSize="11.5"
        fontWeight="700"
        fill={T.ink}
      >
        统一前向 Linear / FFN GEMM（搭便车效应）
      </text>

      {/* Inside GEMM: HBM Weights -> Tensor Core */}
      <rect
        x="42"
        y="212"
        width="150"
        height="50"
        rx="4"
        fill={T.surfaceSlate}
        stroke={T.slate}
        strokeWidth="1.2"
      />
      <text
        x="117"
        y="233"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="11"
        fontWeight="600"
        fill={T.slate}
      >
        HBM 模型权重 W
      </text>
      <text
        x="117"
        y="251"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fill={T.inkSecondary}
      >
        仅读取 1 次
      </text>

      <line
        x1="194"
        y1="237"
        x2="224"
        y2="237"
        stroke={T.inkMuted}
        strokeWidth="1.4"
        markerEnd="url(#arrow-cp-ink)"
      />

      <rect
        x="228"
        y="212"
        width="198"
        height="50"
        rx="4"
        fill={T.surfaceWarm}
        stroke={T.accent}
        strokeWidth="1.3"
      />
      <text
        x="327"
        y="233"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="11"
        fontWeight="700"
        fill={T.accent}
      >
        Tensor Core 矩阵乘
      </text>
      <text
        x="327"
        y="251"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fill={T.inkSecondary}
      >
        Decode 与 Prefill 共享权重
      </text>

      <text
        x="234"
        y="289"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="11"
        fontWeight="600"
        fill={T.ink}
      >
        单次 HBM 权重读取 · 搭便车吃满 Tensor Core
      </text>

      {/* ==================== BOTTOM RIGHT: REMAINING PROMPT SUFFIX ==================== */}
      <rect
        x="460"
        y="172"
        width="212"
        height="132"
        rx="6"
        fill={T.surface}
        stroke={T.border}
        strokeWidth="1.2"
        strokeDasharray="4 3"
      />
      <text
        x="566"
        y="194"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="11.5"
        fontWeight="600"
        fill={T.inkSecondary}
      >
        剩余 Prompt 后缀队列
      </text>

      <rect
        x="476"
        y="208"
        width="180"
        height="26"
        rx="4"
        fill={T.surfaceWhite}
        stroke={T.border}
        strokeWidth="1.1"
      />
      <text
        x="566"
        y="225"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="10.5"
        fill={T.ink}
      >
        Chunk 2 (1920) → Step t+1
      </text>

      <rect
        x="476"
        y="242"
        width="180"
        height="26"
        rx="4"
        fill={T.surfaceWhite}
        stroke={T.border}
        strokeWidth="1.1"
      />
      <text
        x="566"
        y="259"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="10.5"
        fill={T.inkMuted}
      >
        Chunk 3 (余量) → Step t+2
      </text>

      <text
        x="566"
        y="289"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fill={T.inkMuted}
      >
        逐块写入 KV Cache 接续推进
      </text>
    </svg>
  );
}

function PdDisaggregationDiagram() {
  return (
    <svg
      viewBox="0 0 700 310"
      width="100%"
      style={{ display: 'block', height: 'auto' }}
      role="img"
      aria-label="Prefill-Decode 分离架构：按计算/访存特征拆分独立节点池并通过 RDMA 迁移 KV Cache"
    >
      <defs>
        <marker
          id="arrow-pd-ink"
          viewBox="0 0 8 8"
          refX="6.5"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.2 L 7 4 L 1 6.8 z" fill={T.inkSecondary} />
        </marker>
        <marker
          id="arrow-pd-accent"
          viewBox="0 0 8 8"
          refX="6.5"
          refY="4"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.2 L 7 4 L 1 6.8 z" fill={T.accent} />
        </marker>
        <marker
          id="arrow-pd-sage"
          viewBox="0 0 8 8"
          refX="6.5"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.2 L 7 4 L 1 6.8 z" fill={T.sage} />
        </marker>
      </defs>

      <rect x="0" y="0" width="700" height="310" fill={T.bg} />

      {/* Top stage kickers */}
      <text
        x="209"
        y="30"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="10.5"
        fontWeight="600"
        fill={T.slate}
      >
        STAGE 1 · 计算密集
      </text>
      <text
        x="357"
        y="30"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="10.5"
        fontWeight="600"
        fill={T.accent}
      >
        STAGE 2 · 状态迁移
      </text>
      <text
        x="507"
        y="30"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="10.5"
        fontWeight="600"
        fill={T.sage}
      >
        STAGE 3 · 访存密集
      </text>

      {/* ==================== 1. REQUEST ROUTER ==================== */}
      <rect
        x="16"
        y="78"
        width="82"
        height="118"
        rx="6"
        fill={T.surface}
        stroke={T.border}
        strokeWidth="1.2"
      />
      <text
        x="57"
        y="102"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="11.5"
        fontWeight="700"
        fill={T.ink}
      >
        Request
      </text>
      <text
        x="57"
        y="118"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="11.5"
        fontWeight="700"
        fill={T.ink}
      >
        Router
      </text>
      <line x1="28" y1="130" x2="86" y2="130" stroke={T.border} strokeWidth="1" />
      <text x="57" y="150" textAnchor="middle" fontFamily={T.fontSans} fontSize="10.5" fill={T.inkSecondary}>
        全局调度
      </text>
      <text x="57" y="167" textAnchor="middle" fontFamily={T.fontSans} fontSize="10.5" fill={T.inkMuted}>
        前缀感知
      </text>
      <text x="57" y="184" textAnchor="middle" fontFamily={T.fontSans} fontSize="10.5" fill={T.inkMuted}>
        负载均衡
      </text>

      {/* Arrow: Router -> Prefill */}
      <line
        x1="98"
        y1="137"
        x2="122"
        y2="137"
        stroke={T.inkSecondary}
        strokeWidth="1.4"
        markerEnd="url(#arrow-pd-ink)"
      />

      {/* ==================== 2. PREFILL POOL ==================== */}
      <rect
        x="126"
        y="46"
        width="166"
        height="182"
        rx="6"
        fill={T.surfaceSlate}
        stroke={T.slate}
        strokeWidth="1.5"
      />
      <rect
        x="136"
        y="56"
        width="146"
        height="26"
        rx="4"
        fill={T.surfaceWhite}
        stroke={T.slate}
        strokeWidth="1.1"
      />
      <text
        x="209"
        y="73"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="11.5"
        fontWeight="700"
        fill={T.slate}
      >
        Prefill 节点池 (P)
      </text>

      {/* Prefill attributes */}
      <rect x="136" y="92" width="146" height="36" rx="4" fill={T.surfaceWhite} stroke={T.border} strokeWidth="1" />
      <text x="209" y="107" textAnchor="middle" fontFamily={T.fontMono} fontSize="11" fontWeight="600" fill={T.ink}>
        Compute-bound
      </text>
      <text x="209" y="122" textAnchor="middle" fontFamily={T.fontSans} fontSize="10.5" fill={T.inkMuted}>
        计算密集 · 吃满算力
      </text>

      <rect x="136" y="136" width="146" height="36" rx="4" fill={T.surfaceWhite} stroke={T.border} strokeWidth="1" />
      <text x="209" y="151" textAnchor="middle" fontFamily={T.fontSans} fontSize="11" fontWeight="600" fill={T.slate}>
        优化 TTFT (首字延迟)
      </text>
      <text x="209" y="166" textAnchor="middle" fontFamily={T.fontSans} fontSize="10.5" fill={T.inkMuted}>
        避免被长解码拖累
      </text>

      <rect x="136" y="180" width="146" height="36" rx="4" fill={T.surfaceWhite} stroke={T.border} strokeWidth="1" />
      <text x="209" y="195" textAnchor="middle" fontFamily={T.fontSans} fontSize="10.5" fontWeight="600" fill={T.inkSecondary}>
        低延迟 TP 切分
      </text>
      <text x="209" y="210" textAnchor="middle" fontFamily={T.fontSans} fontSize="10.5" fill={T.inkMuted}>
        高算力节点独立扩缩
      </text>

      {/* ==================== 3. HIGH-SPEED KV TRANSFER BRIDGE ==================== */}
      <rect
        x="298"
        y="78"
        width="118"
        height="42"
        rx="5"
        fill={T.surfaceWarm}
        stroke={T.accent}
        strokeWidth="1.2"
      />
      <text
        x="357"
        y="95"
        textAnchor="middle"
        fontFamily={T.fontMono}
        fontSize="10.5"
        fontWeight="700"
        fill={T.accent}
      >
        GPUDirect RDMA
      </text>
      <text
        x="357"
        y="112"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fontWeight="600"
        fill={T.accent}
      >
        / NVLink 高速网
      </text>

      {/* Main transfer arrow */}
      <line
        x1="294"
        y1="137"
        x2="418"
        y2="137"
        stroke={T.accent}
        strokeWidth="2.2"
        markerEnd="url(#arrow-pd-accent)"
      />

      <text
        x="357"
        y="160"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="11"
        fontWeight="700"
        fill={T.ink}
      >
        KV Cache 迁移
      </text>
      <text
        x="357"
        y="177"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fill={T.inkSecondary}
      >
        逐层异步传输
      </text>
      <text
        x="357"
        y="194"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fill={T.inkMuted}
      >
        与前向计算重叠
      </text>

      {/* ==================== 4. DECODE POOL ==================== */}
      <rect
        x="424"
        y="46"
        width="166"
        height="182"
        rx="6"
        fill={T.surfaceSage}
        stroke={T.sage}
        strokeWidth="1.5"
      />
      <rect
        x="434"
        y="56"
        width="146"
        height="26"
        rx="4"
        fill={T.surfaceWhite}
        stroke={T.sage}
        strokeWidth="1.1"
      />
      <text
        x="507"
        y="73"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="11.5"
        fontWeight="700"
        fill={T.sage}
      >
        Decode 节点池 (D)
      </text>

      {/* Decode attributes */}
      <rect x="434" y="92" width="146" height="36" rx="4" fill={T.surfaceWhite} stroke={T.border} strokeWidth="1" />
      <text x="507" y="107" textAnchor="middle" fontFamily={T.fontMono} fontSize="11" fontWeight="600" fill={T.ink}>
        Memory-bound
      </text>
      <text x="507" y="122" textAnchor="middle" fontFamily={T.fontSans} fontSize="10.5" fill={T.inkMuted}>
        访存密集 · 榨干带宽
      </text>

      <rect x="434" y="136" width="146" height="36" rx="4" fill={T.surfaceWhite} stroke={T.border} strokeWidth="1" />
      <text x="507" y="151" textAnchor="middle" fontFamily={T.fontSans} fontSize="11" fontWeight="600" fill={T.sage}>
        优化 TPOT / ITL
      </text>
      <text x="507" y="166" textAnchor="middle" fontFamily={T.fontSans} fontSize="10.5" fill={T.inkMuted}>
        流畅无卡顿流式输出
      </text>

      <rect x="434" y="180" width="146" height="36" rx="4" fill={T.surfaceWhite} stroke={T.border} strokeWidth="1" />
      <text x="507" y="195" textAnchor="middle" fontFamily={T.fontSans} fontSize="10.5" fontWeight="600" fill={T.inkSecondary}>
        大 Batch / 大 EP
      </text>
      <text x="507" y="210" textAnchor="middle" fontFamily={T.fontSans} fontSize="10.5" fill={T.inkMuted}>
        高带宽显存池独立配比
      </text>

      {/* Arrow: Decode -> Streaming Tokens */}
      <line
        x1="590"
        y1="137"
        x2="612"
        y2="137"
        stroke={T.sage}
        strokeWidth="1.5"
        markerEnd="url(#arrow-pd-sage)"
      />

      {/* ==================== 5. STREAMING TOKENS OUTPUT ==================== */}
      <rect
        x="616"
        y="78"
        width="68"
        height="118"
        rx="6"
        fill={T.surfaceWhite}
        stroke={T.sage}
        strokeWidth="1.2"
      />
      <text
        x="650"
        y="100"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="11"
        fontWeight="700"
        fill={T.sage}
      >
        流式输出
      </text>
      <rect x="625" y="112" width="50" height="20" rx="3" fill={T.surfaceSage} stroke={T.sage} strokeWidth="1" />
      <text x="650" y="126" textAnchor="middle" fontFamily={T.fontMono} fontSize="10.5" fill={T.ink}>
        tok_1
      </text>
      <rect x="625" y="138" width="50" height="20" rx="3" fill={T.surfaceSage} stroke={T.sage} strokeWidth="1" />
      <text x="650" y="152" textAnchor="middle" fontFamily={T.fontMono} fontSize="10.5" fill={T.ink}>
        tok_2
      </text>
      <rect x="625" y="164" width="50" height="20" rx="3" fill={T.surface} stroke={T.border} strokeWidth="1" />
      <text x="650" y="178" textAnchor="middle" fontFamily={T.fontMono} fontSize="10.5" fill={T.inkMuted}>
        tok_n…
      </text>

      {/* ==================== BOTTOM ARCHITECTURE SUMMARY ==================== */}
      <rect
        x="126"
        y="246"
        width="464"
        height="44"
        rx="6"
        fill={T.surface}
        stroke={T.border}
        strokeWidth="1"
      />
      <text
        x="358"
        y="264"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fontWeight="600"
        fill={T.inkSecondary}
      >
        彻底解除 PD 混布干扰 · 按业务输入/输出比动态配比 (如 2P1D / 1P4D)
      </text>
      <text
        x="358"
        y="281"
        textAnchor="middle"
        fontFamily={T.fontSans}
        fontSize="10.5"
        fill={T.inkMuted}
      >
        可叠加全局 KV Cache 池化 (Mooncake 范式) 实现跨节点前缀命中复用
      </text>
    </svg>
  );
}

export const INFERENCE_ARCH_DIAGRAMS: Record<string, DiagramSpec> = {
  'gqa-mla': {
    figLabel: 'FIG. 01',
    caption: 'MHA、GQA 与 MLA 的注意力头映射及 KV Cache 压缩机理对比',
    render: () => <GqaMlaDiagram />,
  },
  'paged-attention': {
    figLabel: 'FIG. 02',
    caption: 'PagedAttention 虚拟分页机制：逻辑连续序列通过 Block Table 映射到非连续物理 HBM 块',
    render: () => <PagedAttentionDiagram />,
  },
  'continuous-batching': {
    figLabel: 'FIG. 03',
    caption: '静态批处理（Padding 空泡）与连续批处理（迭代级动态插槽）时间轴对比',
    render: () => <ContinuousBatchingDiagram />,
  },
  'chunked-prefill': {
    figLabel: 'FIG. 04',
    caption: 'Chunked Prefill 单步固定 Token 预算：Decode 与 Prefill 切片混合共享权重读取',
    render: () => <ChunkedPrefillDiagram />,
  },
  'pd-disaggregation': {
    figLabel: 'FIG. 05',
    caption: 'Prefill-Decode 分离架构：按计算/访存特征拆分独立节点池并通过 RDMA 迁移 KV Cache',
    render: () => <PdDisaggregationDiagram />,
  },
};
