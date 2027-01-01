import {
  CircleCheck,
  Clock,
  LockKeyhole,
  ShieldCheck,
  Undo2,
  Wallet,
  type LucideIcon,
} from 'lucide-react';

function Step({
  x,
  y,
  icon: Icon,
  label,
  chain,
}: {
  x: string;
  y: number;
  icon: LucideIcon;
  label: string;
  chain: 'Source' | 'Destination';
}) {
  return (
    <svg x={x} y={y} width="46%" height="96" overflow="visible">
      <rect
        width="100%"
        height="100%"
        rx="12"
        className="fill-fd-background stroke-fd-foreground/15"
      />
      <g transform="translate(-12 13)">
        <Icon
          x="50%"
          size={24}
          strokeWidth={1.75}
          className="text-fd-primary"
        />
      </g>
      <text x="50%" y="58" className="fill-fd-foreground font-semibold">
        {label}
      </text>
      <text x="50%" y="78" className="fill-fd-foreground/70 text-xs">
        {chain} chain
      </text>
    </svg>
  );
}

// Keep arrowheads and labels at a fixed size while the two lanes move with the page.
function Message({ x, label }: { x: string; label: string }) {
  return (
    <svg x={x} overflow="visible">
      <path
        d="M-4 147l4 5 4-5 M0 254v15 M0 294v15 M0 345v17m-4-5 4 5 4-5"
        fill="none"
        className="stroke-fd-primary"
        strokeWidth="1.5"
      />
      <text y="286" className="fill-fd-foreground font-medium text-[13px]">
        {label}
      </text>
    </svg>
  );
}

export function IntentLifecycle() {
  return (
    <figure className="not-prose my-5 rounded-xl border bg-fd-card px-2 py-6 @container">
      <svg
        role="img"
        aria-label="A source deposit stays locked until Axelar GMP verifies a claim or refund. A fill pays the recipient and lets the solver claim the deposit. An unfilled intent can be refunded to the user after the deadline."
        width="100%"
        height="466"
        textAnchor="middle"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mx-auto max-w-2xl text-[13px] @md:text-base"
      >
        <Step
          x="27%"
          y={1}
          icon={LockKeyhole}
          label="Deposit locked"
          chain="Source"
        />
        <svg
          x="25%"
          y="97"
          width="50%"
          height="61"
          viewBox="0 0 300 61"
          preserveAspectRatio="none"
          overflow="visible"
          fill="none"
          className="stroke-fd-primary"
          strokeWidth="1.5"
        >
          <path
            d="M150 0V26 M0 55V36Q0 26 10 26H290Q300 26 300 36V55"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <circle cx="50%" cy="123" r="3.5" className="fill-fd-primary" />
        <Step
          x="2%"
          y={158}
          icon={CircleCheck}
          label="Recipient paid"
          chain="Destination"
        />
        <Step
          x="52%"
          y={158}
          icon={Clock}
          label="Deadline missed"
          chain="Destination"
        />
        <Message x="25%" label="Claim" />
        <Message x="75%" label="Refund" />
        <rect
          x="2%"
          y="309"
          width="96%"
          height="36"
          rx="8"
          className="fill-fd-primary/10 stroke-fd-primary/30"
        />
        <foreignObject x="2%" y="309" width="96%" height="36">
          <div className="flex h-full items-center justify-center gap-2 text-sm font-semibold text-fd-foreground">
            <ShieldCheck size={20} className="shrink-0 text-fd-primary" />
            Axelar GMP verification
          </div>
        </foreignObject>
        <Step x="2%" y={369} icon={Wallet} label="Solver paid" chain="Source" />
        <Step
          x="52%"
          y={369}
          icon={Undo2}
          label="User refunded"
          chain="Source"
        />
      </svg>
    </figure>
  );
}
