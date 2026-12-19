const categoryImages: Record<string, string> = {
  'Water Purifier': '/images/products/water purifier.png',
  'Dispenser': '/images/products/dispenser.png',
  'Filter': '/images/products/filter.png',
  'Pump': '/images/products/pump.png',
  'Spare Parts': '/images/products/spare parts.png',
};

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  dealerPrice: number;
  image: string;
  description: string;
}

const productList: Product[] = [
  // WATER PURIFIERS
  { id: 1, name: 'AquaPure RO+UV', category: 'Water Purifier', price: 12999, dealerPrice: 10500, image: '', description: 'Advanced RO and UV water purification system.' },
  { id: 2, name: 'Smart Water Dispenser', category: 'Dispenser', price: 8499, dealerPrice: 6900, image: '', description: 'Convenient water dispenser for home and office.' },
  { id: 3, name: 'RO Replacement Filter', category: 'Filter', price: 1299, dealerPrice: 950, image: '', description: 'Replacement filter for compatible RO systems.' },
  { id: 4, name: 'AquaFlow Water Pump', category: 'Pump', price: 2499, dealerPrice: 1900, image: '', description: 'Water pump for compatible purifier systems.' },
  { id: 5, name: 'Sediment Filter', category: 'Filter', price: 599, dealerPrice: 420, image: '', description: 'Sediment filtration replacement cartridge.' },
  { id: 6, name: 'UV Water Purifier', category: 'Water Purifier', price: 8999, dealerPrice: 7300, image: '', description: 'UV-based water purification system.' },
  { id: 7, name: 'Water Purifier Tap', category: 'Spare Parts', price: 299, dealerPrice: 200, image: '', description: 'Replacement dispensing tap.' },
  { id: 8, name: 'RO Membrane 80 GPD', category: 'Spare Parts', price: 1499, dealerPrice: 1150, image: '', description: 'Reverse osmosis membrane replacement.' },
  { id: 9, name: 'Copper Water Purifier', category: 'Water Purifier', price: 15999, dealerPrice: 13200, image: '', description: 'Water purifier with copper storage technology.' },
  { id: 10, name: 'Water Storage Tank', category: 'Spare Parts', price: 1999, dealerPrice: 1600, image: '', description: 'Replacement storage tank for compatible systems.' },
  { id: 11, name: 'AquaPure RO System', category: 'Water Purifier', price: 11999, dealerPrice: 9800, image: '', description: 'Domestic reverse osmosis purification system.' },
  { id: 12, name: 'Wall Mount UV Purifier', category: 'Water Purifier', price: 7499, dealerPrice: 6100, image: '', description: 'Compact wall-mounted UV water purifier.' },
  { id: 13, name: 'UF Water Purifier', category: 'Water Purifier', price: 4999, dealerPrice: 4100, image: '', description: 'Ultrafiltration water purification system.' },
  { id: 14, name: 'RO+UV+UF Purifier', category: 'Water Purifier', price: 17999, dealerPrice: 14800, image: '', description: 'Multi-stage water purification system.' },
  { id: 15, name: 'Portable Water Purifier', category: 'Water Purifier', price: 3299, dealerPrice: 2600, image: '', description: 'Compact portable water filtration unit.' },

  // DISPENSERS
  { id: 16, name: 'Hot and Cold Dispenser', category: 'Dispenser', price: 9999, dealerPrice: 8200, image: '', description: 'Dispenser with hot and cold water options.' },
  { id: 17, name: 'Bottom Load Dispenser', category: 'Dispenser', price: 11499, dealerPrice: 9400, image: '', description: 'Easy-loading water dispenser for offices.' },
  { id: 18, name: 'Tabletop Water Dispenser', category: 'Dispenser', price: 3999, dealerPrice: 3200, image: '', description: 'Space-saving tabletop water dispenser.' },
  { id: 19, name: 'Stainless Steel Dispenser', category: 'Dispenser', price: 6499, dealerPrice: 5200, image: '', description: 'Durable stainless steel water dispenser.' },
  { id: 20, name: 'Manual Water Dispenser', category: 'Dispenser', price: 899, dealerPrice: 650, image: '', description: 'Simple manual dispenser for water bottles.' },
  { id: 21, name: 'Mini Office Dispenser', category: 'Dispenser', price: 5499, dealerPrice: 4500, image: '', description: 'Compact water dispenser for small offices.' },
  { id: 22, name: 'Floor Standing Dispenser', category: 'Dispenser', price: 7999, dealerPrice: 6500, image: '', description: 'Floor-standing water dispenser for everyday use.' },

  // FILTERS
  { id: 23, name: 'Activated Carbon Filter', category: 'Filter', price: 799, dealerPrice: 580, image: '', description: 'Carbon filter cartridge for compatible purifiers.' },
  { id: 24, name: 'Pre-Carbon Filter', category: 'Filter', price: 499, dealerPrice: 350, image: '', description: 'Pre-carbon cartridge for water treatment.' },
  { id: 25, name: 'Post-Carbon Filter', category: 'Filter', price: 699, dealerPrice: 500, image: '', description: 'Post-carbon filter for compatible RO systems.' },
  { id: 26, name: 'Inline Sediment Filter', category: 'Filter', price: 399, dealerPrice: 280, image: '', description: 'Inline sediment cartridge for water purifiers.' },
  { id: 27, name: 'Mineral Filter Cartridge', category: 'Filter', price: 899, dealerPrice: 650, image: '', description: 'Mineral cartridge for compatible purification units.' },
  { id: 28, name: 'Alkaline Filter', category: 'Filter', price: 1199, dealerPrice: 900, image: '', description: 'Alkaline filter cartridge for compatible systems.' },
  { id: 29, name: 'UF Filter Cartridge', category: 'Filter', price: 749, dealerPrice: 550, image: '', description: 'Ultrafiltration replacement cartridge.' },
  { id: 30, name: 'Pre-Filter Housing Set', category: 'Filter', price: 999, dealerPrice: 750, image: '', description: 'Filter housing set for compatible water systems.' },
  { id: 31, name: 'Ceramic Water Filter', category: 'Filter', price: 599, dealerPrice: 420, image: '', description: 'Ceramic replacement filtration element.' },
  { id: 32, name: 'Inline Taste Filter', category: 'Filter', price: 549, dealerPrice: 390, image: '', description: 'Inline filter designed to improve water taste.' },
  { id: 33, name: 'Dual Layer Filter', category: 'Filter', price: 899, dealerPrice: 670, image: '', description: 'Dual-layer filtration cartridge.' },
  { id: 34, name: 'Iron Removal Filter', category: 'Filter', price: 1499, dealerPrice: 1150, image: '', description: 'Specialized filter for compatible iron removal systems.' },

  // PUMPS
  { id: 35, name: 'RO Booster Pump', category: 'Pump', price: 1899, dealerPrice: 1450, image: '', description: 'Booster pump for compatible RO systems.' },
  { id: 38, name: '24V RO Pump', category: 'Pump', price: 2299, dealerPrice: 1800, image: '', description: '24V pump for compatible RO purifier models.' },
  { id: 39, name: 'Automatic Water Pump', category: 'Pump', price: 3499, dealerPrice: 2800, image: '', description: 'Automatic pump for compatible water installations.' },
  { id: 40, name: 'Booster Pump Adapter', category: 'Pump', price: 499, dealerPrice: 350, image: '', description: 'Power adapter for compatible booster pumps.' },

  // SPARE PARTS
  { id: 41, name: 'RO Flow Restrictor', category: 'Spare Parts', price: 199, dealerPrice: 130, image: '', description: 'Flow restrictor for compatible RO systems.' },
  { id: 42, name: 'Water Purifier Solenoid Valve', category: 'Spare Parts', price: 449, dealerPrice: 320, image: '', description: 'Replacement solenoid valve for compatible purifiers.' },
  { id: 43, name: 'RO Pipe Connector Set', category: 'Spare Parts', price: 249, dealerPrice: 170, image: '', description: 'Connector set for purifier tubing.' },
  { id: 44, name: 'Water Level Sensor', category: 'Spare Parts', price: 399, dealerPrice: 280, image: '', description: 'Replacement water level sensor.' },
  { id: 45, name: 'RO SMPS Power Supply', category: 'Spare Parts', price: 599, dealerPrice: 450, image: '', description: 'Power supply unit for compatible RO systems.' },
  { id: 46, name: 'Filter Housing Wrench', category: 'Spare Parts', price: 299, dealerPrice: 200, image: '', description: 'Wrench for opening compatible filter housings.' },
  { id: 47, name: 'Water Purifier Faucet', category: 'Spare Parts', price: 349, dealerPrice: 240, image: '', description: 'Replacement faucet for water purifiers.' },
  { id: 48, name: 'RO Auto Shut-Off Valve', category: 'Spare Parts', price: 299, dealerPrice: 210, image: '', description: 'Automatic shut-off valve for compatible RO units.' },
  { id: 49, name: 'TDS Controller', category: 'Spare Parts', price: 499, dealerPrice: 350, image: '', description: 'TDS adjustment controller for compatible purifiers.' },
  { id: 50, name: 'RO Membrane Housing', category: 'Spare Parts', price: 399, dealerPrice: 280, image: '', description: 'Replacement membrane housing.' },
  { id: 51, name: 'Water Purifier Float Valve', category: 'Spare Parts', price: 249, dealerPrice: 170, image: '', description: 'Float valve for compatible storage tanks.' },
  { id: 52, name: 'RO Pressure Switch', category: 'Spare Parts', price: 349, dealerPrice: 240, image: '', description: 'Pressure switch for compatible RO systems.' },

  // ACCESSORIES AND MAINTENANCE
  { id: 53, name: 'Digital TDS Meter', category: 'Spare Parts', price: 499, dealerPrice: 350, image: '', description: 'Digital meter for checking water TDS levels.' },
  { id: 54, name: 'Water Quality Tester', category: 'Spare Parts', price: 799, dealerPrice: 580, image: '', description: 'Portable water quality testing device.' },
  { id: 55, name: 'Water Purifier Cleaning Kit', category: 'Spare Parts', price: 599, dealerPrice: 420, image: '', description: 'Cleaning accessories for purifier maintenance.' },
  { id: 56, name: 'RO Installation Kit', category: 'Spare Parts', price: 899, dealerPrice: 650, image: '', description: 'Basic installation accessories for compatible RO units.' },
  { id: 57, name: 'Water Leak Detector', category: 'Spare Parts', price: 999, dealerPrice: 750, image: '', description: 'Leak detection accessory for water installations.' },
  { id: 58, name: 'RO Tubing Pipe Roll', category: 'Spare Parts', price: 399, dealerPrice: 280, image: '', description: 'Replacement tubing for compatible RO systems.' },
  { id: 59, name: 'Water Purifier Wall Bracket', category: 'Spare Parts', price: 699, dealerPrice: 500, image: '', description: 'Mounting bracket for compatible purifier models.' },
  { id: 60, name: 'Water Dispenser Drip Tray', category: 'Spare Parts', price: 299, dealerPrice: 200, image: '', description: 'Replacement drip tray for compatible dispensers.' },
  { id: 61, name: 'Water Filter Cartridge Set', category: 'Filter', price: 1599, dealerPrice: 1250, image: '', description: 'Multi-cartridge replacement set for compatible systems.' },
  { id: 62, name: 'RO Maintenance Accessory Kit', category: 'Spare Parts', price: 1199, dealerPrice: 900, image: '', description: 'Accessory kit for routine purifier maintenance.' },
];

export const products: Product[] = productList.map((product) => ({
  ...product,
  image: categoryImages[product.category] || product.image,
}));