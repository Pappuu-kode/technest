import {
  Headphones,
  BatteryFull,
  Wifi,
  MicOff,
  Gamepad2,
  Zap,
  Radio,
  MousePointer2,
  Gauge,
  Feather,
  Lightbulb,
  Bluetooth,
  Cable,
  Keyboard,
  Laptop,
  Plug,
  ShieldCheck,
  Truck,
  RotateCcw,
  Headset,
  Cpu,
  Speaker,
  Sun,
  type LucideIcon,
} from 'lucide-react'

/**
 * Feature/trust icons are stored in the DB as string keys and resolved
 * here on the client. Unknown keys fall back to Zap.
 */
const ICONS: Record<string, LucideIcon> = {
  headphones: Headphones,
  battery: BatteryFull,
  wifi: Wifi,
  'mic-off': MicOff,
  gamepad: Gamepad2,
  zap: Zap,
  radio: Radio,
  mouse: MousePointer2,
  gauge: Gauge,
  feather: Feather,
  lightbulb: Lightbulb,
  bluetooth: Bluetooth,
  cable: Cable,
  keyboard: Keyboard,
  laptop: Laptop,
  plug: Plug,
  shield: ShieldCheck,
  truck: Truck,
  returns: RotateCcw,
  support: Headset,
  cpu: Cpu,
  speaker: Speaker,
  sun: Sun,
}

export function resolveIcon(key: string): LucideIcon {
  return ICONS[key] ?? Zap
}
