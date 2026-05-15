type IconProps = React.SVGProps<SVGSVGElement>;

const baseProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

// lucide-trending-up (for Avg LTV / Enterprise / Key Metrics chart)
export const ChartIcon = (p: IconProps) => (
  <svg {...baseProps} width={20} height={20} {...p}>
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </svg>
);

// lucide-users
export const UsersIcon = (p: IconProps) => (
  <svg {...baseProps} width={20} height={20} {...p}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx={9} cy={7} r={4} />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

// lucide-building-2 (also used for Contact Details)
export const BuildingIcon = (p: IconProps) => (
  <svg {...baseProps} width={20} height={20} {...p}>
    <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
    <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
    <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
    <path d="M10 6h4" />
    <path d="M10 10h4" />
    <path d="M10 14h4" />
    <path d="M10 18h4" />
  </svg>
);

// lucide-alert-circle
export const AlertIcon = (p: IconProps) => (
  <svg {...baseProps} width={20} height={20} {...p}>
    <circle cx={12} cy={12} r={10} />
    <line x1={12} y1={8} x2={12} y2={12} />
    <line x1={12} y1={16} x2={12.01} y2={16} />
  </svg>
);

// lucide-chevron-left
export const ChevronLeft = (p: IconProps) => (
  <svg {...baseProps} width={16} height={16} {...p}>
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

// lucide-chevron-right
export const ChevronRight = (p: IconProps) => (
  <svg {...baseProps} width={16} height={16} {...p}>
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

// lucide-arrow-left
export const ArrowLeft = (p: IconProps) => (
  <svg {...baseProps} width={16} height={16} {...p}>
    <line x1={19} y1={12} x2={5} y2={12} />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

// lucide-mail
export const MailIcon = (p: IconProps) => (
  <svg {...baseProps} width={16} height={16} {...p}>
    <rect x={2} y={4} width={20} height={16} rx={2} />
    <path d="m22 7-10 7L2 7" />
  </svg>
);

// lucide-calendar
export const CalendarIcon = (p: IconProps) => (
  <svg {...baseProps} width={16} height={16} {...p}>
    <rect x={3} y={4} width={18} height={18} rx={2} />
    <line x1={16} y1={2} x2={16} y2={6} />
    <line x1={8} y1={2} x2={8} y2={6} />
    <line x1={3} y1={10} x2={21} y2={10} />
  </svg>
);

// lucide-save
export const SaveIcon = (p: IconProps) => (
  <svg {...baseProps} width={16} height={16} {...p}>
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
    <polyline points="17 21 17 13 7 13 7 21" />
    <polyline points="7 3 7 8 15 8" />
  </svg>
);

// lucide-pencil
export const EditIcon = (p: IconProps) => (
  <svg {...baseProps} width={12} height={12} {...p}>
    <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
  </svg>
);

// lucide-x
export const XIcon = (p: IconProps) => (
  <svg {...baseProps} width={12} height={12} {...p}>
    <line x1={18} y1={6} x2={6} y2={18} />
    <line x1={6} y1={6} x2={18} y2={18} />
  </svg>
);

// lucide-credit-card (Financial Overview)
export const CreditCardIcon = (p: IconProps) => (
  <svg {...baseProps} width={16} height={16} {...p}>
    <rect x={2} y={5} width={20} height={14} rx={2} />
    <line x1={2} y1={10} x2={22} y2={10} />
  </svg>
);

// lucide-dollar-sign
export const DollarSignIcon = (p: IconProps) => (
  <svg {...baseProps} width={20} height={20} {...p}>
    <line x1={12} y1={2} x2={12} y2={22} />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);
