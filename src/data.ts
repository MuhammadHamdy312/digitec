import { CatalogItem } from './types';

export const CATALOG_ITEMS: CatalogItem[] = [
  // --- Standard Xerox Paper Printers & Multifunction Copiers ---
  {
    id: 'p1',
    sku: 'XR-VERSA-C405',
    name: 'Xerox® VersaLink® C405 Color Multifunction Printer',
    category: '3D Printers',
    price: 1049.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCt-8njCZ05HqVVEkP_ZnyrhVI_sZc6TZKh3N6wzmhDNhgx8h07YdAx1hr_2WUQoKghpZXOTiIOz4QNCjAUTh97wpgzIHTdvZYKqV773jyJDWeavJfwITGv9CAbMrE5UOQUDgwHjUXbpzpSmmcVs8lb64T157LfjBWMKtYA3GnnWBjszpHd9jVeCjlbmfLA8Hd8tV06a6B90U724gXp5zBrIhxvEt3P9TL7zmEm4XveavQ8Fgnmjwu4qGX4DAFCu3MJYwF52_v9IpaD',
    status: 'New Release',
    availability: 'In Stock',
    tolerances: '36 ppm Color / Mono',
    maxTemp: '1200 x 2400 dpi',
    material: 'Duplex Automatic Document Feeder',
    description: 'Unparalleled cloud-connected desktop multifunction workhorse for medium workgroups. Exceptional color prints, high performance copying/scanning, robust Xerox ConnectKey® dashboard apps, and built-in hardware security features protect critical endpoints.'
  },
  {
    id: 'p2',
    sku: 'XR-ALTA-C8145',
    name: 'Xerox® AltaLink® C8145 Color Enterprise MFP',
    category: '3D Printers',
    price: 4899.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHA-GQeItMpWETLK96sA4p-yvXsAVryb_ZcZAgyw-psXxLtcqKjJaHkMnG9h9S17hx22QihtuvIPsQZbjwfdegLTLuuWZi9q_vG6zT0Ggskr6mNfhOnjbaGmPG3kK_qpz-YffmtsM04iy2Jtaq1d_uUiYgrBGrnaoIYRCC7A5f6QlgzpgEEMDZ_v9WVhhgs5v7Ysoik49R4L8UFSfuX6sLYG4sl-ZVlGqblwX6MZXtwQACSDA1XsAju9yY3Z2Mj6Xc2kZCwySJ5Dnd',
    status: 'Pro Tier',
    availability: 'In Stock',
    tolerances: '45 ppm High Capacity',
    maxTemp: '1200 x 2400 dpi',
    material: 'Fleet ConnectKey Enabled Hub',
    description: 'B2B primary workplace assistant for massive office environments. Features professional document finisher modules (booklets, multi-position stapling, hole punching), single-pass duplex scanning at 140 ipm, and advanced biometric system login validations.'
  },
  {
    id: 'p3',
    sku: 'XR-PRIME-C9070',
    name: 'Xerox® PrimeLink® C9070 Digital Production Press',
    category: '3D Printers',
    price: 15499.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvpwNesxMBl6vjjRgmvgVM2IxSLb-28mlyHLjwjiDgseV3aIS0w6ddDrECFtgvqoHeiPDgkZ5njxy7NyZK2sR_U3ySDiEibh8zdp1FYJpDp-bCLFS-RcMQz-NMZW46BXgn2QnTZm6-3yRqel0akSxozKAxfV6hTf6-761dj9cGZdaYMgdlsElZD77FaGOUfobmwF9-VgMDDouUTBmxcoZLHVj57T61m1idFcnkDRCEEzGAF3cYMxTs7hvgnKmz9liXfRDalOtmu8yx',
    status: 'New Release',
    availability: 'In Stock',
    tolerances: '70 ppm Color / 75 ppm Mono',
    maxTemp: '2400 x 2400 dpi',
    material: 'Fiery® Print Server Companion',
    description: 'High-volume professional print shop production engine. Handles heavy coated stocks up to 350 gsm and extra-long banner elements up to 660mm. Configured with Xerox integrated color registry calibration and modular folding accessories.'
  },

  // --- Genuine Xerox Consumables (Toner & Premium Paper Packs) ---
  {
    id: 'c1',
    sku: 'XR-TON-VERSA',
    name: 'Xerox® VersaLink C400/C405 Genuine Toner Kit (CMYK)',
    category: 'Consumables',
    price: 189.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6Aaxs8OTyTJ6Gi8ykMJJL4sBPZxsWEytxUOgqaCt_qb_nX2K3vgV4zk5cuYKBzA6d5Su-vG71gV27vGj-jh2YxOY2kar64Bn3DgMp0J6_H_XXESpFmz0ZsQ8293flu43X6RVSwPWKkGxaCVomv6nluS80epxsmTY7icPyR3zkSIJyIN33IaIy3Oo7apEx44zZcJfeHBIOMLcMBjD_WhvkRF4Vw0hSDu5f07nSxydAGB2878_dRDGWNChwb7GYGiJPbs5s5CO5h22J',
    status: 'In Stock',
    availability: 'In Stock',
    material: 'Xerox Emulsion Aggregation Ink',
    weight: '1.2 kg',
    description: 'Official OEM high-yield toner package supplying Cyan, Magenta, Yellow, and Black. Formulated to ensure extreme resolution clarity, high optical density, and zero chemical spill risks.'
  },
  {
    id: 'c2',
    sku: 'XR-TON-ALTA',
    name: 'Xerox® AltaLink C8100 Series Premium Black Toner (Twin)',
    category: 'Consumables',
    price: 229.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6Aaxs8OTyTJ6Gi8ykMJJL4sBPZxsWEytxUOgqaCt_qb_nX2K3vgV4zk5cuYKBzA6d5Su-vG71gV27vGj-jh2YxOY2kar64Bn3DgMp0J6_H_XXESpFmz0ZsQ8293flu43X6RVSwPWKkGxaCVomv6nluS80epxsmTY7icPyR3zkSIJyIN33IaIy3Oo7apEx44zZcJfeHBIOMLcMBjD_WhvkRF4Vw0hSDu5f07nSxydAGB2878_dRDGWNChwb7GYGiJPbs5s5CO5h22J',
    status: 'In Stock',
    availability: 'In Stock',
    material: 'EA Ultra Ultra Low Melt (ULM)',
    weight: '2.4 kg',
    description: 'Authorized dual black toner cartridges offering up to 59,000 pages yield. Promotes high fusing speeds, immediate dry times, and uniform toner layer bonding.'
  },
  {
    id: 'c3',
    sku: 'XR-PAP-A4PREM',
    name: 'Xerox® Colotech+ Glossy Premium A4 Printer Paper (Box)',
    category: 'Consumables',
    price: 49.50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6Aaxs8OTyTJ6Gi8ykMJJL4sBPZxsWEytxUOgqaCt_qb_nX2K3vgV4zk5cuYKBzA6d5Su-vG71gV27vGj-jh2YxOY2kar64Bn3DgMp0J6_H_XXESpFmz0ZsQ8293flu43X6RVSwPWKkGxaCVomv6nluS80epxsmTY7icPyR3zkSIJyIN33IaIy3Oo7apEx44zZcJfeHBIOMLcMBjD_WhvkRF4Vw0hSDu5f07nSxydAGB2878_dRDGWNChwb7GYGiJPbs5s5CO5h22J',
    status: 'In Stock',
    availability: 'In Stock',
    weight: '12.5 kg',
    description: 'Xerox specialized 90gsm high-white double-sided professional laser copy paper, Box containing 5 individual paper reams (2500 sheets total). Specially treated against feeder friction jams.'
  },

  // --- Genuine Xerox Engine Replacement Parts ---
  {
    id: '1',
    sku: 'VX1-C-009',
    name: 'Xerox® Triple-Charge OPC Drum & Developer Module',
    category: 'Core Units',
    price: 649.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHA-GQeItMpWETLK96sA4p-yvXsAVryb_ZcZAgyw-psXxLtcqKjJaHkMnG9h9S17hx22QihtuvIPsQZbjwfdegLTLuuWZi9q_vG6zT0Ggskr6mNfhOnjbaGmPG3kK_qpz-YffmtsM04iy2Jtaq1d_uUiYgrBGrnaoIYRCC7A5f6QlgzpgEEMDZ_v9WVhhgs5v7Ysoik49R4L8UFSfuX6sLYG4sl-ZVlGqblwX6MZXtwQACSDA1XsAju9yY3Z2Mj6Xc2kZCwySJ5Dnd',
    status: 'New Release',
    availability: 'In Stock',
    tolerances: '120,000 page official cycle',
    maxTemp: 'Xerox C8100/C9000 Platforms',
    material: 'Organic Photo-Conductor Assembly',
    description: 'Certified Xerox photoreceptor cylinder drum unit with incorporated magnetic developer feed blade. Restores pristine pixel calibration and eliminates scanning lines.'
  },
  {
    id: '2',
    sku: 'TX3-EXT-88',
    name: 'Xerox® Thermal Pressure Fuser Assembly Core (220V)',
    category: 'Core Units',
    price: 345.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBD0b4X2_IP9guf-a09GjJnPOd2FcEmz7pJF9VBZcA0ksdP6to2QLkcFmlH0yfiEyCwY7GpkYhNcWrVl8dsNdVR7rPaSuZ2pYxoIIrgjniLArYzxq41OH1pZJB2F3jN4BD75MYaYLaFkhNSsTk7UgVkbzZGrh9HwsfhjEMNXpbs-5O9f0L_gsq0VfpyybZEZ7mpaX6TEm8ObzHa2-j0k3mB2gh8sAhQVEI8FKfy1AJb_MFZQa12CuGHTmuYkDT1OnM_n20AW2DwdSzU',
    status: 'OEM Part',
    availability: 'In Stock',
    driveRatio: '180°C - 210°C sealing heat',
    material: 'Fluorocarbon heat roller core',
    tolerances: '300,000 sheets lifecycle',
    description: 'High-speed thermostatic sealing element. Thermally fuses EA dry toner onto textured media, preventing document peeling or smearing during high-speed runs.'
  },
  {
    id: '3',
    sku: 'G4-PCB-PRO',
    name: 'Xerox® Fiery® Network Spool Controller Board',
    category: 'Control Logic',
    price: 895.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHau_H863tNwAaV_25wyx5eJ5u2VkKWAgr-IA-HfH7qSwvBOia_s43LPFL-G8ue-KVcSPVWQz7PHlGjT_7uHYWSUdbwplS1eDjZZWT1ke0Rm8fVN2WAYX2idGl9ym_tXU8JMEPadctkI3v8LkxCM5edRDUSH6HbioCwBQoWncqYDYcMi1y3JxeU4GY7NOSz3j3hcTZqlCziG_F41YKVb1LCirfeJD2hk1U53BamdQ8rOoZQwSImYUZp5sffLx8b0dLeOHOUF-tgHR_',
    status: 'Pro Tier',
    availability: 'Limited',
    processor: 'Fiery FS400 System Cores',
    voltage: 'Gigabit LAN Encryption',
    description: 'Core motherboard processor equipped with Gigabit spooling hardware, memory buffers, and complete IP filtering encryption capabilities to process high density heavy files.'
  },
  {
    id: '4',
    sku: 'OPT-L-72',
    name: 'Xerox® Dual-LED Optical Laser Scanner (ROS) Array',
    category: 'Optical Arrays',
    price: 189.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAod-eASfg7OniXrL06GZKJQbZmpSDjZ_tUZ5U-n7T_TEhfFir6kKO8Bi3jfTt-x7ifGmd8wtfdiC-pwQXdUciNQIodxbMzsbpiZgxW3MbkpbSY1vK84r0YhgxgLXRHhXYBI8A3AADKqfbLdEgHtcuKO_xEwr6rVahe_AbvvLinqpvJV0IQRTX-dTq8y3nnoNzu2dfbN-ChC8z-gJ2L-6eyzgJJ-kp8a9-L4hulR4OrwkIcQbDsL0F8WeFLhbiiDCTaL_Wh97rrjUyU',
    status: 'Verified',
    availability: 'In Stock',
    accuracy: 'Sub-micron beam alignments',
    material: 'Quartz Optical Mirror Box',
    description: 'Active optical laser scanner array (ROS) designed to project latent layouts onto rotating drum slots. Fully temperature stabilized to ensure perfect chromatic registers.'
  },
  {
    id: '5',
    sku: 'DX-4402-TH',
    name: 'Xerox® Single-Pass DADF Duplex Scanner Chassis',
    category: 'Core Units',
    price: 124.50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6Aaxs8OTyTJ6Gi8ykMJJL4sBPZxsWEytxUOgqaCt_qb_nX2K3vgV4zk5cuYKBzA6d5Su-vG71gV27vGj-jh2YxOY2kar64Bn3DgMp0J6_H_XXESpFmz0ZsQ8293flu43X6RVSwPWKkGxaCVomv6nluS80epxsmTY7icPyR3zkSIJyIN33IaIy3Oo7apEx44zZcJfeHBIOMLcMBjD_WhvkRF4Vw0hSDu5f07nSxydAGB2878_dRDGWNChwb7GYGiJPbs5s5CO5h22J',
    status: 'OEM Part',
    availability: 'In Stock',
    material: 'ConnectKey DADF Housing Core',
    weight: '3.6 kg',
    tolerances: 'Up to 80 ipm scans',
    description: 'Double-headed duplex reader scanner casing containing motorized feed rollers, clean scan guides, and pre-calibrated white reference background sliders.'
  }
];
