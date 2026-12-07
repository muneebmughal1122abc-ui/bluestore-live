export const products = [
  {
    id: 1,
    name: "AeroBook Pro 14",
    brand: "AeroTech",
    category: "Laptops",
    price: 950,
    thumbnail: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&auto=format&fit=crop",
    description: "Slim and fast ultrabook designed for developers, students, and everyday multitasking.",
    specifications: { Processor: "Octa-Core 3.8 GHz", RAM: "16 GB LPDDR5", Storage: "512 GB NVMe SSD", Display: "14-inch FHD IPS", Battery: "Up to 12 hours" }
  },
  {
    id: 2,
    name: "PulseX Wireless Headphones",
    brand: "SoundWave",
    category: "Audio",
    price: 180,
    thumbnail: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop",
    description: "Active noise-cancelling over-ear headphones with deep bass and crystal-clear calls.",
    specifications: { Connectivity: "Bluetooth 5.3 + Aux", NoiseCancellation: "Hybrid ANC", BatteryLife: "35 hours", Weight: "245g" }
  },
  {
    id: 3,
    name: "ChronoFit Smart Watch",
    brand: "PulseGear",
    category: "Wearables",
    price: 140,
    thumbnail: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop",
    description: "Water-resistant smartwatch with heart-rate tracking, sleep insights, and crisp AMOLED display.",
    specifications: { Display: "1.43-inch AMOLED", WaterRating: "5 ATM", Sensors: "Heart Rate, SpO2, Accelerometer", BatteryLife: "10 days" }
  },
  {
    id: 4,
    name: "KeyCraft Mechanical 75",
    brand: "AeroTech",
    category: "Accessories",
    price: 120,
    thumbnail: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800&auto=format&fit=crop",
    description: "Compact hot-swappable mechanical keyboard with tactile switches and blue-white backlighting.",
    specifications: { Layout: "75% Compact (84 Keys)", Switches: "Tactile Brown", Connection: "USB-C Wired & Wireless", Keycaps: "Double-shot PBT" }
  },
  {
    id: 5,
    name: "Lumina 4K Creator Monitor",
    brand: "VisionLab",
    category: "Monitors",
    price: 420,
    thumbnail: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop",
    description: "Color-accurate 27-inch 4K IPS monitor built for UI design, coding, and video editing.",
    specifications: { Resolution: "3840 x 2160 (4K UHD)", Panel: "27-inch IPS, 99% sRGB", RefreshRate: "75Hz", Ports: "2x HDMI, DisplayPort, USB-C" }
  },
  {
    id: 6,
    name: "GlidePro Ergonomic Mouse",
    brand: "PulseGear",
    category: "Accessories",
    price: 65,
    thumbnail: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop",
    description: "Sculpted wireless mouse with precision sensor and silent clicks for long work sessions.",
    specifications: { DPI: "Up to 4000 DPI", Buttons: "6 Programmable Buttons", Battery: "Rechargeable via USB-C", Weight: "92g" }
  },
  {
    id: 7,
    name: "StudioPod Condenser Mic",
    brand: "SoundWave",
    category: "Audio",
    price: 110,
    thumbnail: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&auto=format&fit=crop",
    description: "Broadcast-style USB microphone with cardioid pickup pattern for podcasts and streaming.",
    specifications: { PolarPattern: "Cardioid", SampleRate: "24-bit / 96kHz", Mount: "Desk Stand + Shock Mount", Monitoring: "Zero-latency headphone jack" }
  },
  {
    id: 8,
    name: "VoltCharge 100W GaN Hub",
    brand: "VoltEdge",
    category: "Power",
    price: 75,
    thumbnail: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&auto=format&fit=crop",
    description: "Compact multi-port fast charger capable of powering laptops, tablets, and phones together.",
    specifications: { MaxOutput: "100W Total", Ports: "3x USB-C PD, 1x USB-A", Technology: "GaN III Fast Charge", Protection: "Over-voltage & thermal guard" }
  },
  {
    id: 9,
    name: "SnapCam FullHD Webcam",
    brand: "VisionLab",
    category: "Cameras",
    price: 85,
    thumbnail: "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=800&auto=format&fit=crop",
    description: "Sharp 1080p 60fps webcam with auto-focus and dual noise-reducing microphones.",
    specifications: { Video: "1080p at 60fps", Lens: "Glass autofocus lens", FieldOfView: "78 degrees", PrivacyCover: "Built-in sliding shutter" }
  },
  {
    id: 10,
    name: "SwiftDrive 1TB Portable SSD",
    brand: "VoltEdge",
    category: "Storage",
    price: 130,
    thumbnail: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=800&auto=format&fit=crop",
    description: "Pocket-sized high-speed external SSD for backups, large media files, and project archives.",
    specifications: { Capacity: "1 TB", ReadSpeed: "Up to 1050 MB/s", Interface: "USB 3.2 Gen 2 (USB-C)", Durability: "Shock-resistant aluminum shell" }
  },
  {
    id: 11,
    name: "DeskDock Aluminum Stand",
    brand: "AeroTech",
    category: "Accessories",
    price: 55,
    thumbnail: "https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?w=800&auto=format&fit=crop",
    description: "Elevated CNC aluminum laptop stand that improves posture and natural airflow.",
    specifications: { Material: "Anodized Aluminum", Compatibility: "11-inch to 17-inch laptops", Angle: "Fixed 18-degree ergonomic tilt", Pads: "Anti-slip silicone grips" }
  },
  {
    id: 12,
    name: "AuraBar Desk Light",
    brand: "VisionLab",
    category: "Lighting",
    price: 70,
    thumbnail: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop",
    description: "Glare-free monitor and desk lamp with stepless brightness and warm-to-cool white tones.",
    specifications: { ColorTemp: "2700K - 6500K adjustable", CRI: "Ra > 95", Control: "Touch dimmer bar", Power: "USB 5V powered" }
  }
];
