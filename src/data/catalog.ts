import {
  AppState,
  ServiceAddOn,
  ServiceItem,
  ServiceProvider,
  TradeShowcase,
} from '../types';

export const HERO_WORKSHOP_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrAJaXVJ3FUFdlJeaiTp1scvkFDi4GdlsnZfe_iOCqna--4TxsPE_E5T9vHVmhW-j4rWtmaP6v8rR4s1A7o33OvwYeWsAdwIEtz8kzcWacqgwVyTPTEJA1ZSoWzcbFYsoChZbyqSELwFuIN1D7zyiz-lKzuNeL749F3243skwpWniOTfw0OuUAmcWSymUvFGJF2ndMMzK9qMM3fqZxYveBMhLv3IurpwKfWCV4QoW4pxJeYXUSFh5g';

export const TRADE_IMAGES = {
  plumbing:
    'https://lh3.googleusercontent.com/aida/ALJJyrCsKLBweJJT8SURqBQiYc2cQaY1xdn4r3p3ge311eX67X9Pk_c5e_31IVaHF8uqFTnaoE9fgWT2gD2-xNJoUNbhPFC-PEB30tWpogdFRgQ64aAEhZfPAvxA-_02skOfXe5Sm-5cWnSnSj_2jlqLRTRmqKoVqGoYw6ygp6W01toQDrA2pUmRp6byXQmU0ZlTCJSS1nq_YmTbwUqkQRGBwAmhgOIm74PbFMu8btnJzAJlp73ZUosfhTw',
  electrician:
    'https://lh3.googleusercontent.com/aida/ALJJyrCtZCJquiHAaVnx2Ov5sxyhaOr2JCOInyFtn3CMhArwNYFSCXqCrhbNlQf6GrWfdSTJCqO5ypNWsGyVOQPtt8xLmt5VX7DjQagM3SNPAp5bWfU2lt2pHYFp43JK2rXRs4j30AQHJsV2o6G036PpdQ71BC3F48X6l34wI81WOiopUjsQ9NL1o5yo-AXIotIRO-J-RcyjGqQm1JDdKdVmsCX3M1qVk7bF4FPrgYRDzVe0W1qesrnvCXZdRg',
  carpenter:
    'https://lh3.googleusercontent.com/aida/ALJJyrDEOYlDi913m_Ks27BYJSgmNJIkgnCYVVUPKMs-vIXe_uybQdR2p1iox8OEpdegurv8VxUBoZZnKbmaXTEhG0SWfJLEaYlQpHIBL-g4h5vxpqDHjoJelCT8M7zMpsYo9yZ1U_XF23fbJ2lQCi3i7fTg03Qyy8GlDY9RcOrkNPnBfMQrUj4EZiktBEc22GeqCOibN8-HM2F6ME0tQDW-kxP3VaP4S6foLllp_HKTvsR1Q2cyU-Up_RLjfg',
};

const PLUMBING_ADDONS: ServiceAddOn[] = [
  {
    id: 'extra-tap',
    label: 'Additional Tap or Angle Valve',
    description:
      'Repair or replace one extra bathroom or kitchen tap in the same home.',
    price: 199,
  },
  {
    id: 'inlet-pipe',
    label: 'Flexible Inlet Pipe Replacement',
    description:
      'Swap corroded braided hoses under sinks or geyser connections.',
    price: 149,
  },
  {
    id: 'bottle-trap',
    label: 'Washbasin Bottle Trap Descaling',
    description: 'Clear slow drainage and re-seal waste coupling gaskets.',
    price: 249,
  },
];

const ELECTRICAL_ADDONS: ServiceAddOn[] = [
  {
    id: 'extra-socket',
    label: 'Additional Switch or 16A Socket',
    description:
      'Replace one extra modular switch, dimmer, or high-load power socket.',
    price: 149,
  },
  {
    id: 'earthing-audit',
    label: 'Socket Polarity & Earthing Audit',
    description: 'Test up to 10 wall points with a digital multimeter and earth meter.',
    price: 249,
  },
  {
    id: 'stabilizer-mount',
    label: 'Voltage Stabilizer or Geyser Point',
    description: 'Secure wall mounting and terminal tightening for heavy appliances.',
    price: 299,
  },
];

const CARPENTRY_ADDONS: ServiceAddOn[] = [
  {
    id: 'extra-hinge',
    label: 'Extra Soft-Close Hinge Pair',
    description: 'Install and align one additional pair of concealed cabinet hinges.',
    price: 179,
  },
  {
    id: 'handle-swap',
    label: 'Cabinet Handles & Knobs (Up to 6)',
    description: 'Replace old pulls with straight laser-leveled alignment.',
    price: 199,
  },
  {
    id: 'door-stopper',
    label: 'Magnetic Door Stopper or Buffer',
    description: 'Floor or skirting-mounted stopper installation with masonry anchors.',
    price: 149,
  },
];

export const TRADE_SHOWCASES: TradeShowcase[] = [
  {
    id: 'plumbing',
    title: 'Plumbing',
    description:
      'Tap repairs, drain clearing, basin installations, and pressure pump checks.',
    startingPrice: 349,
    imageUrl: TRADE_IMAGES.plumbing,
    imageAlt: 'Installed brushed brass kitchen tap and sink',
    icon: 'plumbing',
  },
  {
    id: 'electrician',
    title: 'Electrician',
    description:
      'MCB fault finding, fan & light mounting, inverter hookups, and earthing tests.',
    startingPrice: 349,
    imageUrl: TRADE_IMAGES.electrician,
    imageAlt: 'Modern electrical switchboard and wall sconce testing',
    icon: 'electrical_services',
  },
  {
    id: 'carpenter',
    title: 'Carpenter',
    description:
      'Door planing, lock fitting, soft-close hinges, and laser-leveled wall mounting.',
    startingPrice: 449,
    imageUrl: TRADE_IMAGES.carpenter,
    imageAlt: 'Custom teak wood shelving and brass cabinet hinge alignment',
    icon: 'carpenter',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: 'tap-mixer-valve-repair',
    trade: 'plumbing',
    tradeLabel: 'Plumbing',
    title: 'Tap, Mixer & Valve Repair',
    price: 349,
    duration: '45–60 mins',
    summary:
      'Fixes dripping kitchen or bathroom taps, worn ceramic cartridges, and jammed angle valves.',
    detailDescription:
      'Fixes dripping kitchen or bathroom taps, worn ceramic cartridges, and jammed angle valves in a single scheduled visit with pressure-tested sealing.',
    scope: [
      'Cartridge, washer, or spindle replacement',
      'PTFE thread sealing & pressure leak check',
      'Post-job sink wipe-down & 90-day warranty',
    ],
    exclusions: [
      'Replacement taps or cartridges billed at MRP',
      'Tile breaking for concealed wall pipes quoted separately',
    ],
    imageUrl: TRADE_IMAGES.plumbing,
    imageAlt: 'Installed brushed brass kitchen mixer tap and clean ceramic sink',
    leadProviderId: 'rajesh',
    addOns: PLUMBING_ADDONS,
  },
  {
    slug: 'drain-unclogging-trap-clear',
    trade: 'plumbing',
    tradeLabel: 'Plumbing',
    title: 'Drain Unclogging & Trap Clear',
    price: 499,
    duration: '60 mins',
    summary:
      'Clears slow kitchen sinks, balcony floor traps, and bathroom drain lines cleanly.',
    detailDescription:
      'Clears grease-clogged kitchen sinks, balcony floor traps, and slow bathroom drain lines using clean mechanical augering and trap descaling.',
    scope: [
      'Bottle trap dismantling and descaling',
      'Auger snaking up to 15 feet',
      'Full flow test and workspace wipe-down',
    ],
    exclusions: [
      'Main building riser or external manhole clearing excluded',
      'Replacement PVC traps or gratings billed at MRP',
    ],
    imageUrl: TRADE_IMAGES.plumbing,
    imageAlt: 'Clean kitchen sink drain and brushed brass mixer fitting',
    leadProviderId: 'suresh',
    addOns: PLUMBING_ADDONS,
  },
  {
    slug: 'washbasin-cistern-fitting',
    trade: 'plumbing',
    tradeLabel: 'Plumbing',
    title: 'Washbasin & Cistern Fitting',
    price: 649,
    duration: '90 mins',
    summary:
      'Installs new pedestal basins, flush valves, or replaces leaking concealed cistern parts.',
    detailDescription:
      'Mounts pedestal or countertop washbasins with laser leveling, silicone sealing, and leak-free inlet and cistern valve calibration.',
    scope: [
      'Wall bracket leveling and silicone sealing',
      'Inlet hose and waste coupling hookup',
      '90-day leak-free workmanship guarantee',
    ],
    exclusions: [
      'Ceramic basin, flush plate, and concealed tank units billed separately',
      'Core cutting or masonry plastering quoted on site',
    ],
    imageUrl: TRADE_IMAGES.plumbing,
    imageAlt: 'Freshly fitted washbasin mixer and clean plumbing lines',
    leadProviderId: 'rajesh',
    addOns: PLUMBING_ADDONS,
  },
  {
    slug: 'mcb-switchboard-repair',
    trade: 'electrician',
    tradeLabel: 'Electrician',
    title: 'MCB & Switchboard Repair',
    price: 399,
    duration: '45 mins',
    summary:
      'Diagnoses tripping circuit breakers, burnt 16A power sockets, and faulty modular switches.',
    detailDescription:
      'Isolates tripping circuit breakers, inspects overloaded DB rails, and replaces burnt 16A power sockets or worn modular switches safely.',
    scope: [
      'Multimeter load and earthing check',
      'Up to 3 switch or socket replacements',
      'Insulated terminal tightening',
    ],
    exclusions: [
      'MCB, RCCB, and modular faceplate hardware billed at MRP',
      'Full apartment concealed rewiring quoted after inspection',
    ],
    imageUrl: TRADE_IMAGES.electrician,
    imageAlt: 'Modern electrical switchboard and wall sconce testing',
    leadProviderId: 'vikram',
    addOns: ELECTRICAL_ADDONS,
  },
  {
    slug: 'fan-chandelier-light-mount',
    trade: 'electrician',
    tradeLabel: 'Electrician',
    title: 'Fan, Chandelier & Light Mount',
    price: 349,
    duration: '45–60 mins',
    summary:
      'Balances ceiling fans, mounts wall sconces or pendant lights, and wires dimmer regulators.',
    detailDescription:
      'Installs and balances ceiling fans, decorative wall sconces, or pendant fixtures using anchor fasteners and our own insulated ladders.',
    scope: [
      'Anchor fastener mounting and wobble check',
      'Regulator or smart switch pairing',
      'Ladder and safety gear brought by crew',
    ],
    exclusions: [
      'Double-height scaffolding above 12 feet quoted separately',
      'Light fixtures, smart dimmers, and down-rods supplied by homeowner or at MRP',
    ],
    imageUrl: TRADE_IMAGES.electrician,
    imageAlt: 'Warm wall sconce and modular switchboard installed neatly',
    leadProviderId: 'vikram',
    addOns: ELECTRICAL_ADDONS,
  },
  {
    slug: 'inverter-dedicated-ac-line',
    trade: 'electrician',
    tradeLabel: 'Electrician',
    title: 'Inverter & Dedicated AC Line',
    price: 799,
    duration: '90–120 mins',
    summary:
      'Installs single-battery home inverters or pulls a dedicated 4mm line for split ACs and geysers.',
    detailDescription:
      'Maps backup circuits in the main distribution board and sets up single-battery inverters or dedicated 4mm high-load lines for ACs and geysers.',
    scope: [
      'Backup circuit mapping in main DB',
      '20A/25A metal-clad socket installation',
      'Voltage drop & changeover test',
    ],
    exclusions: [
      'Copper cabling per meter, trunking, and inverter hardware billed at MRP',
      'Wall chasing or repainting excluded from base visit',
    ],
    imageUrl: TRADE_IMAGES.electrician,
    imageAlt: 'Distribution panel and power socket load inspection',
    leadProviderId: 'vikram',
    addOns: ELECTRICAL_ADDONS,
  },
  {
    slug: 'door-alignment-lock-fitting',
    trade: 'carpenter',
    tradeLabel: 'Carpenter',
    title: 'Door Alignment & Lock Fitting',
    price: 449,
    duration: '60 mins',
    summary:
      'Planes swollen wooden doors, aligns mortise latches, and installs deadbolts or smart locks.',
    detailDescription:
      'Fixes monsoon-swollen doors that stick or drag, calibrates mortise strike plates, and cleanly chisels recesses for deadbolts or smart locks.',
    scope: [
      'Hinge re-seating and frame planing',
      'Precision chisel recess for latch plates',
      'Sawdust vacuuming after completion',
    ],
    exclusions: [
      'Mortise locksets, hinges, and smart lock units billed at MRP',
      'Touch-up polish or repainting along planed door edges excluded',
    ],
    imageUrl: TRADE_IMAGES.carpenter,
    imageAlt: 'Custom teak wood shelving and brass cabinet hinge alignment',
    leadProviderId: 'mahesh',
    addOns: CARPENTRY_ADDONS,
  },
  {
    slug: 'cabinet-hinge-channel-repair',
    trade: 'carpenter',
    tradeLabel: 'Carpenter',
    title: 'Cabinet Hinge & Channel Repair',
    price: 499,
    duration: '60–75 mins',
    summary:
      'Replaces sagging soft-close hinges, telescopic drawer channels, and wardrobe sliding tracks.',
    detailDescription:
      'Restores sagging kitchen shutters and sticky wardrobe drawers with level-calibrated soft-close hinges and smooth telescopic channels.',
    scope: [
      'Up to 4 hinges or 2 drawer channels',
      'Shutter gap and level calibration',
      'Hettich / Ebco hardware compatible',
    ],
    exclusions: [
      'Replacement hinges, sliders, and rollers billed at MRP',
      'Severely water-damaged particle board replacement quoted separately',
    ],
    imageUrl: TRADE_IMAGES.carpenter,
    imageAlt: 'Aligned solid wood cabinetry with brass hinges',
    leadProviderId: 'mahesh',
    addOns: CARPENTRY_ADDONS,
  },
  {
    slug: 'shelf-mirror-rod-mounting',
    trade: 'carpenter',
    tradeLabel: 'Carpenter',
    title: 'Shelf, Mirror & Rod Mounting',
    price: 549,
    duration: '60 mins',
    summary:
      'Precision laser-leveled drilling for floating shelves, heavy mirrors, TV brackets, and curtain rods.',
    detailDescription:
      'Wall-scans before drilling to protect concealed pipes and conduits, then mounts floating shelves, mirrors, or curtain rods with Fischer anchors.',
    scope: [
      'Wall-scan before drilling to avoid pipes',
      'Heavy-duty Fischer plugs included',
      'Up to 3 fixtures mounted per visit',
    ],
    exclusions: [
      'Tile or granite core-drilling bits billed separately if required',
      'Articulated TV wall mounts and rods supplied by homeowner or at MRP',
    ],
    imageUrl: TRADE_IMAGES.carpenter,
    imageAlt: 'Laser-leveled teak wood floating shelves and hardware',
    leadProviderId: 'mahesh',
    addOns: CARPENTRY_ADDONS,
  },
];

export const INITIAL_PROVIDERS: ServiceProvider[] = [
  {
    id: 'rajesh',
    name: 'Rajesh Sharma',
    roleTitle: 'Lead Plumber',
    trade: 'plumbing',
    tradeLabel: 'Plumbing',
    icon: 'plumbing',
    experienceYears: 11,
    jobs: 410,
    specialty: 'Tap, pipe & drainage specialist',
    detailNote: 'Carries Jaquar & Hindware spares',
    rating: 4.9,
    reviews: 142,
  },
  {
    id: 'vikram',
    name: 'Vikram Patel',
    roleTitle: 'Lead Electrician',
    trade: 'electrician',
    tradeLabel: 'Electrician',
    icon: 'electrical_services',
    experienceYears: 9,
    jobs: 325,
    specialty: 'MCB, inverter & appliance wiring',
    detailNote: 'Carries Legrand & Havells spares',
    rating: 4.8,
    reviews: 98,
  },
  {
    id: 'mahesh',
    name: 'Mahesh Verma',
    roleTitle: 'Master Carpenter',
    trade: 'carpenter',
    tradeLabel: 'Carpenter',
    icon: 'carpenter',
    experienceYears: 14,
    jobs: 290,
    specialty: 'Door alignment, locks & hinges',
    detailNote: 'Carries Hettich & Ebco fittings',
    rating: 4.7,
    reviews: 76,
  },
  {
    id: 'suresh',
    name: 'Suresh Nair',
    roleTitle: 'Senior Plumber',
    trade: 'plumbing',
    tradeLabel: 'Plumbing',
    icon: 'plumbing',
    experienceYears: 7,
    jobs: 215,
    specialty: 'Drain clearing & cistern fitting',
    detailNote: 'Equipped with 15ft auger & pressure gauge',
    rating: 4.6,
    reviews: 54,
  },
];

export const DEFAULT_APP_STATE: AppState = {
  selectedProviderId: 'rajesh',
  providers: INITIAL_PROVIDERS,
  addresses: [
    {
      id: 'addr-home',
      label: 'Home',
      line: 'Flat 402, Shanti Residency, Sector 14',
      isDefault: true,
    },
    {
      id: 'addr-parents',
      label: "Parents' Flat",
      line: '18B, Gulmohar Enclave, Kothrud',
      isDefault: false,
    },
  ],
  warranties: [
    {
      id: 'war-1',
      serviceTitle: 'Tap, Mixer & Valve Repair',
      completedDate: 'Dec 12',
      validUntil: 'Mar 12, 2027',
      status: 'Active',
    },
    {
      id: 'war-2',
      serviceTitle: 'MCB & Switchboard Repair',
      completedDate: 'Nov 06',
      validUntil: 'Feb 04, 2027',
      status: 'Active',
    },
  ],
  bookings: [],
  profile: {
    fullName: 'Ananya Kulkarni',
    phone: '+91 98204 77412',
    email: 'ananya.kulkarni@mail.in',
    preferredWindow: 'Afternoon · 2:30 PM – 4:00 PM',
    memberSince: 'Mar 2025',
    baseVisitsCount: 6,
    smsAlerts: true,
    emailInvoices: true,
    seasonalCheckups: false,
    paymentMethod: 'upi',
  },
};

export const DISPATCH_PHONE = '+91 98204 51290';

export const BOOKING_DAYS = [
  'Today, Dec 13',
  'Mon, Dec 14',
  'Tue, Dec 15',
];

export const BOOKING_SLOTS = [
  '2:30 PM – 4:00 PM',
  '5:00 PM – 6:30 PM',
  '7:00 PM – 8:30 PM',
  '9:30 AM – 11:00 AM',
];

export const QUICK_MODAL_SLOTS = [
  'Today, 2:30 PM – 4:00 PM',
  'Today, 5:00 PM – 6:30 PM',
  'Tomorrow, 9:30 AM – 11:00 AM',
  'Tomorrow, 12:00 PM – 1:30 PM',
];

export const ARRIVAL_WINDOWS = [
  'Morning · 9:30 AM – 11:00 AM',
  'Afternoon · 2:30 PM – 4:00 PM',
  'Evening · 5:00 PM – 6:30 PM',
];

const STORAGE_KEY = 'shiv_homeservice_state_v1';

export function loadAppState(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_APP_STATE;
    }
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      selectedProviderId:
        parsed.selectedProviderId ?? DEFAULT_APP_STATE.selectedProviderId,
      providers:
        Array.isArray(parsed.providers) && parsed.providers.length > 0
          ? parsed.providers
          : DEFAULT_APP_STATE.providers,
      addresses:
        Array.isArray(parsed.addresses) && parsed.addresses.length > 0
          ? parsed.addresses
          : DEFAULT_APP_STATE.addresses,
      warranties:
        Array.isArray(parsed.warranties) && parsed.warranties.length > 0
          ? parsed.warranties
          : DEFAULT_APP_STATE.warranties,
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
      profile: {
        ...DEFAULT_APP_STATE.profile,
        ...(parsed.profile ?? {}),
      },
    };
  } catch {
    return DEFAULT_APP_STATE;
  }
}

export function saveAppState(state: AppState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private browsing errors.
  }
}

export function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'SH';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
