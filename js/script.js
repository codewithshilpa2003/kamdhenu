/* ==========================================================================
   KAMDHENU INTERNATIONALS — Main Interactive Script
   Pure Vanilla JS (ES6+)
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Shared Product Catalog (Used on Products & Product Details pages)
     Note: Product entries represent illustrative B2B catalog profiles.
     Exact technical specifications & load ratings are shared upon enquiry.
     ------------------------------------------------------------------------ */
  const PRODUCTS_DATA = [
    {
      id: 'mobile-multi-compartment-kitting-trolley',
      name: 'Mobile Multi-Compartment Kitting Trolley',
      category: 'mhe',
      categoryLabel: 'Material Handling Equipment',
      tag: 'Original Product',
      image: 'assets/images/products/mobile-multi-compartment-kitting-trolley.jpg',
      shortDesc: 'Wheeled industrial kitting and storage trolley featuring multi-cell partitioned compartments, a protective front mesh screen, and dual horizontal retention straps.',
      overview: 'Built for organized factory floor and warehouse movement, this mobile multi-compartment kitting trolley keeps components neatly separated inside gridded cubbies while the front protective mesh cover and dual horizontal straps help secure contents during transport.',
      applications: [
        'Line-side assembly kitting and organized component feeding',
        'Multi-SKU warehouse sorting and order staging',
        'Protected work-in-progress (WIP) transfer across production bays',
        'Industrial stores and maintenance sub-assembly transport'
      ],
      benefits: [
        'Multi-grid compartment layout keeps parts separated and easy to locate',
        'Front protective mesh screen allows quick visual stock checks while shielding contents',
        'Dual horizontal retention straps help keep items secure while rolling',
        'Caster wheels enable smooth shop-floor and aisle maneuverability'
      ]
    },
    {
      id: 'multi-cell-partitioned-dunnage-bin',
      name: 'Multi-Cell Partitioned Storage & Dunnage Bin',
      category: 'crates-bins',
      categoryLabel: 'Crates & Bins',
      tag: 'Original Product',
      image: 'assets/images/products/multi-cell-partitioned-dunnage-bin.jpg',
      shortDesc: 'Deep multi-compartment industrial storage and dunnage partition bin with stitched blue grid dividers and a white outer shell for scratch-free part separation.',
      overview: 'Designed to keep individual components isolated during storage and transit, this multi-cell partitioned storage and dunnage bin features cleanly stitched vertical grid dividers inside a structured outer shell to prevent part-to-part contact.',
      applications: [
        'Automotive and industrial component separation during transit',
        'Scratch-sensitive part staging and protective dunnage storage',
        'Organized warehouse batch picking and kitting cells',
        'Returnable inter-plant sub-assembly containment'
      ],
      benefits: [
        'Individual deep vertical pockets prevent parts from colliding or tangling',
        'Neatly stitched divider intersections maintain uniform cell geometry',
        'Top-open grid layout allows rapid loading, counting, and retrieval',
        'Supports clean, organized inventory staging across shelves or trolleys'
      ]
    },
    {
      id: 'white-open-front-multi-cubby-storage-organizer',
      name: 'White Open-Front Multi-Cubby Storage Organizer',
      category: 'storage-racking',
      categoryLabel: 'Warehouse Storage Systems',
      tag: 'Original Product',
      image: 'assets/images/products/white-open-front-multi-cubby-storage-organizer.jpg',
      shortDesc: 'Smooth white open-front pigeonhole organizer unit divided into multiple horizontal and vertical cubby slots for structured industrial shelf and bin-free part storage.',
      overview: 'Featuring a clean white exterior and evenly spaced open-front cubby compartments, this modular pigeonhole storage organizer provides immediate front access for sorting, staging, and organizing industrial components or packaged items.',
      applications: [
        'Cleanroom, electronics, and light manufacturing workstation staging',
        'Warehouse small-parts sorting and open-front SKU pigeonhole storage',
        'Assembly bench component kitting and tool-crib organization',
        'Retail backroom and packaging station supply separation'
      ],
      benefits: [
        'Open-front cubby access speeds up visual inspection and manual picking',
        'Smooth interior surfaces help keep stored items clean and easy to slide',
        'Enclosed top and side panels shield contents from overhead dust',
        'Multi-tier grid layout maximizes vertical organization within compact footprints'
      ]
    },
    {
      id: 'blue-multi-slot-partitioned-divider-tray',
      name: 'Blue Multi-Slot Partitioned Divider Tray',
      category: 'crates-bins',
      categoryLabel: 'Crates & Bins',
      tag: 'Original Product',
      image: 'assets/images/products/blue-multi-slot-partitioned-divider-tray.jpg',
      shortDesc: 'Bright blue interlocking multi-slot divider tray with uniform compartmentalized bays and curved picking cutouts for organized, damage-free component handling.',
      overview: 'Engineered with interlocking blue partition walls and curved U-shaped access cutouts across each slot, this multi-slot divider tray enables fast visual sorting, ergonomic part retrieval, and isolated protection inside bins, crates, or workstations.',
      applications: [
        'Automotive and electronics sub-assembly component separation',
        'High-mix small-parts kitting inside crates, totes, or shelving trays',
        'Scratch-sensitive or delicate hardware staging and internal transit',
        'Organized workstation part presentation and batch counting'
      ],
      benefits: [
        'Curved U-shaped divider cutouts simplify manual picking and placement',
        'Interlocking slot grid prevents parts from shifting or contacting neighbors',
        'High-visibility blue finish makes stocked and empty slots easy to spot',
        'Modular tray layout fits seamlessly into structured material handling workflows'
      ]
    },
    {
      id: 'six-tier-black-slotted-angle-storage-rack',
      name: '6-Tier Black Slotted-Angle Storage Rack',
      category: 'storage-racking',
      categoryLabel: 'Warehouse Storage Systems',
      tag: 'Original Product',
      image: 'assets/images/products/six-tier-black-slotted-angle-storage-rack.jpg',
      shortDesc: 'Free-standing six-shelf slotted-angle industrial storage rack in a sleek black finish with perforated upright posts for organized warehouse, store-room, and archive shelving.',
      overview: 'Featuring six flat horizontal shelf levels mounted on four perforated slotted-angle vertical uprights with bolted corner connections, this open-access shelving unit delivers practical vertical storage across storerooms, spare-parts bays, and commercial warehouses.',
      applications: [
        'Spare parts, carton, and picking bin storage in warehouse aisles',
        'Industrial tool rooms, maintenance stores, and workshop bays',
        'Retail backroom inventory organization and archive box shelving',
        'Office supply, document, and commercial stockroom storage'
      ],
      benefits: [
        'Six vertical shelf levels maximize floor-space utilization upward',
        'Perforated slotted-angle uprights support flexible shelf spacing',
        'Open 360-degree access simplifies loading, labeling, and stock counts',
        'Clean dark finish blends seamlessly into industrial and commercial interiors'
      ]
    },
    {
      id: 'blue-wire-mesh-multi-tier-mobile-rack-trolley',
      name: 'Blue Wire-Mesh Multi-Tier Mobile Rack Trolley',
      category: 'mhe',
      categoryLabel: 'Material Handling Equipment',
      tag: 'Original Product',
      image: 'assets/images/products/blue-wire-mesh-multi-tier-mobile-rack-trolley.jpg',
      shortDesc: 'Mobile blue industrial component rack trolley featuring wire-mesh side enclosures, multi-tier support arms, front chain-secured retaining bars, a push handle, and caster wheels.',
      overview: 'Built for safe shop-floor component transport and organized staging, this blue wire-mesh mobile rack trolley combines multi-tier horizontal support arms with removable front retaining bars, safety chains, an ergonomic side push handle, and smooth-rolling caster wheels.',
      applications: [
        'Line-side industrial and automotive component feeding',
        'Organized multi-tier work-in-progress (WIP) part transfer',
        'Protected transport of elongated, molded, or sub-assembly parts',
        'Warehouse kitting, staging, and assembly bay replenishment'
      ],
      benefits: [
        'Wire-mesh side walls provide ventilation, visibility, and side containment',
        'Front retaining bars with safety chains help keep loaded tiers secure in transit',
        'Integrated side push handle and caster wheels enable controlled aisle movement',
        'Dedicated side label plate area supports clear bay or batch identification'
      ]
    },
    {
      id: 'mobile-automotive-bumper-carrier-trolley',
      name: 'Mobile Automotive Bumper Carrier Trolley',
      category: 'mhe',
      categoryLabel: 'Material Handling Equipment',
      tag: 'Original Product',
      image: 'assets/images/products/mobile-automotive-bumper-carrier-trolley.jpg',
      shortDesc: 'Open-frame wheeled industrial carrier trolley with horizontal support rails designed to suspend and separate painted automotive bumpers and body panels during shop-floor movement.',
      overview: 'Tailored for automotive assembly plants, paint shops, and body component staging areas, this wheeled bumper carrier trolley features horizontal support rails and vertical end frames on caster wheels to hold molded bumpers upright with spacing between each part.',
      applications: [
        'Automotive OEM paint-shop to assembly-line bumper transfer',
        'Finished fascia, bumper, and trim panel staging without surface contact',
        'Tier-1 automotive component kitting and inter-bay logistics',
        'Service center and body-panel warehouse storage on wheels'
      ],
      benefits: [
        'Spaced horizontal rails keep painted surfaces separated to help prevent scuffs',
        'Open-frame construction provides unobstructed access from both sides',
        'Four-corner caster wheels enable smooth maneuvering along assembly lanes',
        'Upright suspension maximizes floor capacity for bulky curved body panels'
      ]
    },
    {
      id: 'blue-industrial-box-mesh-cage-trolley-series',
      name: 'Blue Industrial Box & Mesh Cage Trolley Series',
      category: 'mhe',
      categoryLabel: 'Material Handling Equipment',
      tag: 'Original Product',
      image: 'assets/images/products/blue-industrial-box-mesh-cage-trolley-series.jpg',
      shortDesc: 'Versatile blue wheeled box and wire-mesh cage trolleys available in solid-wall, open-top mesh, and lidded mesh configurations with drop-side access gates, push handles, and caster wheels.',
      overview: 'Designed for bulk parcel transport, warehouse order picking, and secure shop-floor containment, this blue box and mesh cage trolley series offers solid-panel, open wire-mesh, and hinged-lid mesh builds with convenient drop-down front access and four-wheel maneuverability.',
      applications: [
        'Bulk parcel, carton, and retail replenishment handling',
        'Warehouse picking, sortation, and returnable laundry or supply movement',
        'Manufacturing shop-floor scrap, work-in-progress, or loose part collection',
        'Back-of-house commercial and distribution bay transport'
      ],
      benefits: [
        'Half-drop side access panel makes loading and unloading deep loads easier',
        'Choice of solid walls, open wire mesh, or lidded mesh enclosure to match cargo needs',
        'Integrated end push handle and four caster wheels support effortless steering',
        'Enclosed sides keep stacked or loose items contained while moving across aisles'
      ]
    },
    {
      id: 'blue-open-front-mobile-pigeonhole-kitting-trolley',
      name: 'Blue Open-Front Mobile Pigeonhole Kitting Trolley',
      category: 'mhe',
      categoryLabel: 'Material Handling Equipment',
      tag: 'Original Product',
      image: 'assets/images/products/blue-open-front-mobile-pigeonhole-kitting-trolley.jpg',
      shortDesc: 'Mobile open-front industrial kitting trolley featuring a vibrant blue multi-tier pigeonhole cubby grid inside a rigid frame with a side push handle, label panel, and brake-equipped caster wheels.',
      overview: 'Engineered for high-SKU line-side feeding and rapid order sorting, this open-front mobile pigeonhole kitting trolley houses a multi-row, multi-column blue cubby grid inside a structured frame complete with a side push handle, side label plate, and locking caster wheels.',
      applications: [
        'Automotive and electronics assembly line-side component kitting',
        'High-SKU warehouse batch sorting and mobile order picking',
        'Clean workstation tool, sub-assembly, and hardware replenishment',
        'Organized inter-bay material transport across production floors'
      ],
      benefits: [
        'Open-front blue cubby grid offers instant part visibility and one-hand picking',
        'Locking caster wheels with foot brakes stabilize the trolley at workstations',
        'Side push handle and tie-down loops assist controlled movement and staging',
        'Dedicated upper side panel provides clear space for bay or batch labeling'
      ]
    },
    {
      id: 'high-density-60-slot-mobile-sortation-trolley',
      name: 'High-Density 60-Slot Mobile Sortation Trolley',
      category: 'mhe',
      categoryLabel: 'Material Handling Equipment',
      tag: 'Original Product',
      image: 'assets/images/products/high-density-60-slot-mobile-sortation-trolley.jpg',
      shortDesc: 'Wide-format high-density mobile sortation and kitting trolley featuring a 60-slot dark blue grid matrix inside a clean white outer frame with enclosed side panels and caster wheels.',
      overview: 'Built for high-SKU sortation, order consolidation, and compact small-parts staging, this wide-body mobile sortation trolley organizes up to 60 individual open-front slots inside a framed structure with enclosed blue side panels and bottom caster wheels.',
      applications: [
        'High-SKU e-commerce order sortation and put-to-wall batching',
        'Automotive, electrical, and hardware small-parts staging',
        'Assembly line multi-variant component distribution',
        'Tool crib, maintenance bay, and warehouse picking workflows'
      ],
      benefits: [
        '60-slot open-front matrix maximizes SKU separation within a single mobile unit',
        'Framed outer housing with enclosed side panels keeps slots tidy and shielded',
        'Caster-mounted base allows full sortation racks to roll directly to packing or assembly stations',
        'Clear front access simplifies visual stock checks and fast retrieval'
      ]
    },
    {
      id: 'green-framed-multi-cell-kitting-trolley-roll-up-cover',
      name: 'Green-Framed Multi-Cell Kitting Trolley with Roll-Up Cover',
      category: 'mhe',
      categoryLabel: 'Material Handling Equipment',
      tag: 'Original Product',
      image: 'assets/images/products/green-framed-multi-cell-kitting-trolley-roll-up-cover.jpg',
      shortDesc: 'Green-framed mobile multi-cell kitting trolley housing a dense light-blue compartment grid with a roll-up black protective front curtain, side push handle, caster wheels, and floor stabilizers.',
      overview: 'Built for protected multi-part transport and line-side assembly kitting, this green-framed mobile trolley combines a high-density light-blue pigeonhole grid with a roll-up black front cover curtain, strap fasteners, side push bar, caster wheels, and corner floor-resting legs.',
      applications: [
        'Dust-protected automotive and electrical component kitting',
        'Inter-bay transfer of delicate or small pre-sorted assemblies',
        'High-SKU manufacturing line replenishment and staging',
        'Protected warehouse batch picking with retractable front cover'
      ],
      benefits: [
        'Roll-up black front cover shields compartments during transit and rolls neatly overhead for access',
        'Dense light-blue multi-cell matrix keeps small parts neatly separated',
        'Side push handle, caster wheels, and corner floor feet support stable positioning and rolling',
        'Green side wall accommodates clear batch or workstation identification labels'
      ]
    },
    {
      id: 'double-handle-blue-wire-mesh-platform-trolley',
      name: 'Double-Handle Blue Wire-Mesh Platform Trolley',
      category: 'mhe',
      categoryLabel: 'Material Handling Equipment',
      tag: 'Original Product',
      image: 'assets/images/products/double-handle-blue-wire-mesh-platform-trolley.png',
      shortDesc: 'Four-wheel blue wire-mesh platform trolley featuring dual-end tubular push handles, a flat load deck, removable front side mesh gate, and heavy-duty black caster wheels.',
      overview: 'Engineered for two-way aisle maneuverability across warehouses, assembly lines, and retail backrooms, this double-handle platform trolley combines enclosed blue wire-mesh side walls, a removable side-access gate, dual end handles, and four heavy-duty black casters.',
      applications: [
        'Two-way narrow-aisle carton, parcel, and bulk box transport',
        'Warehouse order picking, staging, and dispatch bay replenishment',
        'Manufacturing shop-floor component and sub-assembly transfer',
        'Commercial stockroom and facility supply movement'
      ],
      benefits: [
        'Dual-end tubular handles allow easy pushing or pulling from either direction',
        'Enclosed wire-mesh sides with detachable front gate keep stacked loads contained',
        'Open mesh visibility enables quick load checks without unloading',
        'Four-corner caster wheels deliver smooth rolling across indoor warehouse floors'
      ]
    },
    {
      id: 'blue-grey-20-cell-partitioned-dunnage-tray',
      name: 'Blue & Grey 20-Cell Partitioned Dunnage Tray',
      category: 'crates-bins',
      categoryLabel: 'Crates & Bins',
      tag: 'Original Product',
      image: 'assets/images/products/blue-grey-20-cell-partitioned-dunnage-tray.png',
      shortDesc: 'Low-profile blue outer-walled dunnage tray equipped with riveted perimeter fasteners and a 20-cell grey-trimmed protective divider grid for scratch-sensitive component handling.',
      overview: 'Designed for structured small-to-medium component protection, this 20-cell partitioned dunnage tray pairs a structured blue outer tray with secured perimeter tabs and a smooth grey-rimmed internal grid to isolate individual parts during storage and transit.',
      applications: [
        'Precision, painted, or scratch-sensitive component separation',
        'Automotive and electronics sub-assembly kitting trays',
        'Returnable inter-plant staging inside totes, shelves, or trolleys',
        'Batch counting and organized workstation part presentation'
      ],
      benefits: [
        '20 uniform compartments keep individual components separated and cushioned from contact',
        'Grey-trimmed internal divider grid offers smooth top edges for easy part insertion',
        'Riveted perimeter tabs secure the internal partition assembly cleanly to the blue tray',
        'Compact tray profile fits neatly on workbenches, shelving bays, or transport carts'
      ]
    },
    {
      id: 'grey-industrial-crate-blue-30-cell-partition-insert',
      name: 'Grey Industrial Crate with Blue 30-Cell Partition Insert',
      category: 'crates-bins',
      categoryLabel: 'Crates & Bins',
      tag: 'Original Product',
      image: 'assets/images/products/grey-industrial-crate-blue-30-cell-partition-insert.jpg',
      shortDesc: 'Ribbed grey industrial crate equipped with dual front card-holder clips and a 30-cell bright blue interlocking partition grid for organized multi-part storage and returnable transit.',
      overview: 'Combining a reinforced ribbed grey outer crate with a fitted 30-compartment bright blue divider matrix and dual front label-holder clips, this returnable container keeps small parts isolated, traceable, and protected during warehouse handling and shipping.',
      applications: [
        'Automotive fastener, sensor, and precision component transport',
        'Multi-SKU electronics and hardware kitting inside stackable crates',
        'Returnable inter-plant supplier-to-line part delivery loops',
        'Batch-tracked warehouse storage with front card identification'
      ],
      benefits: [
        '30-cell blue partition grid separates components cleanly to prevent mixing or scuffs',
        'Ribbed grey outer crate walls support sturdy handling and stacking stability',
        'Dual front amber card holders simplify batch, Kanban, or SKU labeling',
        'High-contrast blue interior cells improve visibility during rapid picking'
      ]
    },
    {
      id: 'blue-plastic-crate-white-interlocking-partition-grid',
      name: 'Blue Plastic Crate with White Interlocking Partition Grid',
      category: 'crates-bins',
      categoryLabel: 'Crates & Bins',
      tag: 'Original Product',
      image: 'assets/images/products/blue-plastic-crate-white-interlocking-partition-grid.jpg',
      shortDesc: 'Blue industrial plastic crate featuring built-in end hand-grips and a fitted white interlocking partition grid with a corner spacer block for structured multi-part kitting.',
      overview: 'Engineered for neat internal part segregation inside reusable totes, this blue plastic crate integrates built-in hand-grip cutouts and a removable-style white interlocking divider matrix with a solid corner block for holding smaller parts or sub-assemblies securely.',
      applications: [
        'Precision automotive, electrical, and hardware component kitting',
        'Protected returnable transit of delicate or coated parts',
        'Assembly workstation small-parts sorting and replenishment',
        'Organized warehouse batch picking inside stackable blue totes'
      ],
      benefits: [
        'White interlocking divider grid creates multiple narrow slots for isolated part storage',
        'High-contrast white dividers inside a blue crate improve visual stock verification',
        'Integrated side hand-grip slots allow comfortable manual lifting and carrying',
        'Structured corner spacer section helps stabilize remaining grid slots during movement'
      ]
    },
    {
      id: 'low-profile-blue-crate-notched-white-dividers',
      name: 'Low-Profile Blue Crate with Notched White Dividers',
      category: 'crates-bins',
      categoryLabel: 'Crates & Bins',
      tag: 'Original Product',
      image: 'assets/images/products/low-profile-blue-crate-notched-white-dividers.png',
      shortDesc: 'Shallow ribbed blue stacking crate fitted with a high-density 33-slot white interlocking divider grid featuring notched top cutouts for quick picking of slim or precision components.',
      overview: 'Designed for compact vertical stacking and high-density small-part separation, this low-profile ribbed blue crate integrates side hand-grip cutouts and a 33-slot white divider grid with notched cross walls for ergonomic finger access during assembly and kitting.',
      applications: [
        'High-density electronic, PCB, connector, and precision hardware kitting',
        'Automotive small-part sorting inside shallow stackable trays',
        'Clean workstation sub-assembly replenishment and returnable loops',
        'Batch-counted component staging on shelving racks or trolleys'
      ],
      benefits: [
        'Notched white divider walls provide easy finger clearance for picking small items',
        '33-slot grid arrangement maximizes compartment count within a low-profile crate',
        'Ribbed blue outer walls and hand-grip cutouts support secure stacking and handling',
        'High-contrast white dividers keep slot boundaries clearly visible'
      ]
    },
    {
      id: 'blue-small-parts-crate-56-cell-white-divider-grid',
      name: 'Blue Small-Parts Crate with 56-Cell White Divider Grid',
      category: 'crates-bins',
      categoryLabel: 'Crates & Bins',
      tag: 'Original Product',
      image: 'assets/images/products/blue-small-parts-crate-56-cell-white-divider-grid.jpg',
      shortDesc: 'Compact shallow blue ribbed crate fitted with a straight-wall 56-cell white interlocking divider matrix designed for high-count small-parts sorting, kitting, and component protection.',
      overview: 'Tailored for high-density small-component organization, this shallow ribbed blue outer tray houses a crisp 56-compartment white interlocking divider grid that keeps miniature fasteners, clips, and molded parts neatly isolated inside individual cells.',
      applications: [
        'Small molded automotive clips, fasteners, and electrical terminal sorting',
        'High-count hardware, electronics, and precision sub-assembly kitting',
        'Batch-controlled assembly bench staging and visual part counting',
        'Returnable small-part distribution inside shallow stackable trays'
      ],
      benefits: [
        '56 uniform compartments allow dense small-parts separation in a single tray',
        'High-contrast white grid dividers highlight stocked and empty cells at a glance',
        'Shallow tray height enables fast manual picking across all rows',
        'Ribbed blue outer walls add structural rigidity during handling and stacking'
      ]
    },
    {
      id: 'blue-plastic-crate-asymmetric-white-partition-edge-lining',
      name: 'Blue Plastic Crate with Asymmetric White Partition & Edge Lining',
      category: 'crates-bins',
      categoryLabel: 'Crates & Bins',
      tag: 'Original Product',
      image: 'assets/images/products/blue-plastic-crate-asymmetric-white-partition-edge-lining.png',
      shortDesc: 'Blue industrial plastic crate fitted with cushioned checkered side-wall edge lining, a white base pad, and an asymmetric multi-bay white divider layout for mixed-size part kitting.',
      overview: 'Designed for holding mixed-size components together inside a single returnable tote, this blue industrial crate features protective checkered lining along its long side rims, a white bottom base insert, and an asymmetric white divider layout combining multiple narrow slots alongside wider storage bays.',
      applications: [
        'Mixed-size automotive and appliance sub-assembly kitting in one crate',
        'Protected transport of delicate or coated parts alongside secondary brackets',
        'Line-side assembly set delivery requiring paired small and medium bays',
        'Returnable inter-plant component staging with cushioned side rims'
      ],
      benefits: [
        'Asymmetric divider layout accommodates multiple part sizes in one container',
        'Checkered protective edge lining guards crate rims and delicate components',
        'White base insert and dividers offer clean visual contrast inside the blue tote',
        'Built-in end hand-grip slot facilitates safe manual lifting and carrying'
      ]
    },
    {
      id: 'all-blue-55-cell-small-parts-divider-crate',
      name: 'All-Blue 55-Cell Small-Parts Divider Crate',
      category: 'crates-bins',
      categoryLabel: 'Crates & Bins',
      tag: 'Original Product',
      image: 'assets/images/products/all-blue-55-cell-small-parts-divider-crate.jpg',
      shortDesc: 'Shallow all-blue industrial tray crate integrated with a uniform 55-cell blue interlocking partition grid for high-count sorting of miniature hardware, clips, and electrical terminals.',
      overview: 'Engineered for compact high-density small-parts containment, this shallow all-blue tray crate houses a straight-walled 55-compartment blue interlocking divider grid that keeps small terminals, brackets, and precision hardware neatly sorted in a single visible tray.',
      applications: [
        'Miniature electrical terminal, connector, and spring sorting',
        'High-SKU small hardware and fastener kitting at assembly benches',
        'Batch-controlled production line staging inside shallow stackable trays',
        'Returnable inter-departmental small-parts movement'
      ],
      benefits: [
        '55 uniform compartments maximize small-item count per tray',
        'All-blue interlocking divider grid keeps miniature parts neatly isolated',
        'Shallow open-top profile allows rapid visual counting and fingertip picking',
        'Structured outer tray rim supports stable stacking and handling'
      ]
    },
    {
      id: 'yellow-manual-hydraulic-hand-pallet-truck',
      name: 'Yellow Manual Hydraulic Hand Pallet Truck',
      category: 'mhe',
      categoryLabel: 'Material Handling Equipment',
      tag: 'Original Product',
      image: 'assets/images/products/yellow-manual-hydraulic-hand-pallet-truck.jpg',
      shortDesc: 'High-visibility yellow manual hydraulic pallet jack featuring twin forks, a compact hydraulic pump unit, ergonomic black loop steering handle with release lever, and red steer and fork rollers.',
      overview: 'Built for everyday horizontal pallet movement across loading docks, warehouse aisles, and production floors, this yellow manual hydraulic hand pallet truck combines twin tapered forks with a responsive hydraulic pump column, ergonomic black loop handle, and red steer and load wheels.',
      applications: [
        'Loading dock receiving, staging, and short-haul pallet transfers',
        'Warehouse aisle pallet movement and order staging',
        'Manufacturing shop-floor raw material and finished pallet handling',
        'Retail backroom and commercial stockroom pallet positioning'
      ],
      benefits: [
        'Ergonomic black loop handle with built-in release trigger simplifies lifting and lowering',
        'Compact hydraulic pump assembly supports smooth manual elevation',
        'Dual front steer wheels and fork tip rollers enable agile turning in tight aisles',
        'High-visibility yellow fork chassis enhances workplace awareness'
      ]
    },
    {
      id: 'orange-manual-hydraulic-pallet-stacker',
      name: 'Orange Manual Hydraulic Pallet Stacker with Safety Mesh Guard',
      category: 'mhe',
      categoryLabel: 'Material Handling Equipment',
      tag: 'Original Product',
      image: 'assets/images/products/orange-manual-hydraulic-pallet-stacker.jpg',
      shortDesc: 'High-visibility orange manual hydraulic pallet stacker featuring twin lifting forks, dual mast chains, an upper wire-mesh safety guard, dual mast push handles, and a wheel lock brake.',
      overview: 'Engineered for vertical pallet lifting, racking placement, and truck loading without powered infrastructure, this orange manual hydraulic pallet stacker pairs a central hydraulic lift cylinder and dual chains with a protective mast mesh screen, twin mast push handles, and brake-equipped steer wheels.',
      applications: [
        'Pallet stacking and retrieval in mid-height warehouse shelving bays',
        'Loading and unloading pallets at commercial docks and delivery vehicles',
        'Manufacturing shop-floor die, mold, and material elevation',
        'Narrow-aisle store room lifting where full forklifts cannot maneuver'
      ],
      benefits: [
        'Upper wire-mesh mast guard provides operator visibility while shielding the lift mechanism',
        'Dual tubular mast push handles and loop hydraulic lever offer ergonomic control',
        'Foot-operated steer wheel lock helps stabilize the stacker during loading',
        'Compact base legs and twin forks navigate tight industrial aisles smoothly'
      ]
    },
    {
      id: 'blue-yellow-manual-hydraulic-stacker-series',
      name: 'Blue & Yellow Manual Hydraulic Stacker Series',
      category: 'mhe',
      categoryLabel: 'Material Handling Equipment',
      tag: 'Original Product',
      image: 'assets/images/products/blue-yellow-manual-hydraulic-stacker-series.png',
      shortDesc: 'Compact fork-over manual hydraulic pallet stackers available in blue and yellow mast finishes, equipped with dual push handles, hand-and-foot hydraulic lift controls, and upper mast mesh guards.',
      overview: 'Available in high-visibility blue and yellow upright finishes, this compact fork-over manual hydraulic stacker series combines aligned forks and base legs with a central hydraulic lift cylinder, hand lever and foot pedal pumping controls, dual mast push handles, and a protective wire-mesh mast screen.',
      applications: [
        'Open-bottom pallet lifting and mid-tier racking replenishment',
        'Truck tail-lift and loading bay pallet transfer operations',
        'Compact manufacturing shop-floor and storeroom material elevation',
        'Color-coded facility zone deployment in blue or yellow fleets'
      ],
      benefits: [
        'Fork-over chassis design keeps the footprint compact for narrow warehouse aisles',
        'Hand lever and foot pump controls offer flexible manual hydraulic elevation',
        'Upper wire-mesh guard protects operators while maintaining clear forward sightlines',
        'Dual tubular mast push handles and white steer wheels aid smooth positioning'
      ]
    },
    {
      id: 'galvanized-orange-selective-pallet-racking-system',
      name: 'Galvanized & Orange Selective Pallet Racking System with Aisle Guards',
      category: 'storage-racking',
      categoryLabel: 'Warehouse Storage Systems',
      tag: 'Original Product',
      image: 'assets/images/products/galvanized-orange-selective-pallet-racking-system.jpg',
      shortDesc: 'Multi-aisle selective warehouse pallet racking featuring silver-braced upright frames, high-visibility orange load beams, and floor-anchored end-of-aisle guard barriers with yellow corner protectors.',
      overview: 'Engineered for high-capacity distribution hubs and industrial storage facilities, this selective pallet racking installation pairs silver cross-braced upright frames with bright orange multi-level load beams and heavy-duty end-of-aisle guard rails topped with yellow corner protectors.',
      applications: [
        'Multi-aisle 3PL distribution centers and regional fulfillment hubs',
        'High-bay palletized finished goods and raw material warehousing',
        'Direct-access SKU storage compatible with forklifts, reach trucks, and stackers',
        'Organized industrial depots requiring aisle-end impact protection'
      ],
      benefits: [
        'Selective bay layout provides direct access to every stored pallet position',
        'High-visibility orange beams and yellow corner guards enhance aisle safety',
        'End-of-aisle floor barrier rails help shield upright frames from turning traffic',
        'Adjustable multi-tier beam slots adapt easily to varying pallet load heights'
      ]
    },
    {
      id: 'blue-orange-drive-in-pallet-racking-system',
      name: 'Blue & Orange Drive-In High-Density Pallet Racking System',
      category: 'storage-racking',
      categoryLabel: 'Warehouse Storage Systems',
      tag: 'Original Product',
      image: 'assets/images/products/blue-orange-drive-in-pallet-racking-system.jpg',
      shortDesc: 'Deep-lane drive-in pallet racking system built with dark blue braced upright frames, bright orange internal pallet support rails, overhead tie braces, and orange end-of-aisle floor barrier guards.',
      overview: 'Engineered to maximize warehouse cube density for high-volume homogeneous SKUs, this drive-in pallet racking system pairs tall dark blue braced upright towers with deep front-to-back orange pallet support rails, overhead bay bracing, and floor-anchored orange tubular upright guards.',
      applications: [
        'High-volume cold storage and temperature-controlled warehouses',
        'Bulk beverage, FMCG, and homogeneous batch pallet storage',
        'Last-in, first-out (LIFO) or drive-through bulk staging facilities',
        'Facilities maximizing storage lane depth by minimizing intermediate aisles'
      ],
      benefits: [
        'Deep-lane drive-in layout reduces dedicated forklift aisles to boost storage density',
        'Continuous orange side support rails guide multi-level pallet placement',
        'Tubular orange floor barrier guards protect front uprights at lane entrances',
        'High-contrast blue uprights and orange rails enhance visibility for operators'
      ]
    },
    {
      id: 'modular-partitioned-office-workstation-system',
      name: 'Modular Partitioned Office Workstation & Cubicle System',
      category: 'accessories',
      categoryLabel: 'Warehouse & Office Solutions',
      tag: 'Original Product',
      image: 'assets/images/products/modular-partitioned-office-workstation-system.jpg',
      shortDesc: 'Modular corporate and warehouse administration workstation system featuring wood-finish desks, grey privacy partition panels, lockable under-desk drawer pedestals, and ergonomic seating layout.',
      overview: 'Designed for warehouse control rooms, logistics dispatch offices, and corporate administrative floors, this modular workstation and cubicle system pairs spacious wood-toned desk surfaces with grey divider panels, white lockable storage pedestals, and clustered seating configurations.',
      applications: [
        'Warehouse administration, dispatch control, and inventory supervision offices',
        'Corporate B2B back-office floors and multi-team collaborative bays',
        'Manufacturing plant engineering and quality-control office wings',
        'Modular workspace setups requiring structured desk partitioning and under-desk storage'
      ],
      benefits: [
        'Clustered cubicle layout organizes multiple desks cleanly in open office spaces',
        'Grey partition panels create focused personal workspaces with clean sightlines',
        'Lockable under-desk pedestal drawers keep documents and supplies secure',
        'Modular configuration adapts smoothly to single rows or multi-seat pods'
      ]
    },
    {
      id: 'high-privacy-beige-modular-cubicle-partitions',
      name: 'High-Privacy Beige Modular Office Cubicle Partition Walls',
      category: 'accessories',
      categoryLabel: 'Warehouse & Office Solutions',
      tag: 'Original Product',
      image: 'assets/images/products/high-privacy-beige-modular-cubicle-partitions.jpg',
      shortDesc: 'Full-height beige modular office cubicle partition wall system featuring dark baseboard trim, vertical panel connectors, and structured corridor layouts for quiet administrative bays.',
      overview: 'Engineered to divide large open corporate floors or industrial administration wings into quiet, structured work zones, this high-privacy modular cubicle partition system pairs tall beige wall panels with dark baseboard trim and multi-bay corridor alignment.',
      applications: [
        'Corporate B2B administrative floors and departmental work zones',
        'Industrial facility operations, procurement, and logistics planning offices',
        'Focused supervisory cubicles and multi-row workspace partitioning',
        'Turnkey commercial office interior bay partitioning without permanent masonry'
      ],
      benefits: [
        'Taller panel height creates visual privacy and focused work bays',
        'Dark baseboard kickplates help protect lower panel edges from scuffs',
        'Modular straight and perpendicular connectors adapt to evolving floor plans',
        'Neutral beige finish complements brightly lit modern office interiors'
      ]
    },
    {
      id: 'white-green-modular-office-workstation-layout',
      name: 'White & Green Modular Office Workstation Desking Layout',
      category: 'accessories',
      categoryLabel: 'Warehouse & Office Solutions',
      tag: 'Original Product',
      image: 'assets/images/products/white-green-modular-office-workstation-layout.jpg',
      shortDesc: 'Contemporary two-tone white and green modular office desking and cubicle layout featuring off-white tabletops, green side privacy dividers, and wood-grain under-desk drawer pedestals.',
      overview: 'Tailored for bright corporate operations floors, call desks, and logistics coordination hubs, this modular workstation desking layout pairs clean white front privacy screens and work surfaces with fresh green side dividers and warm wood-grain pedestal storage units.',
      applications: [
        'Logistics coordination, dispatch, and customer support office bays',
        'Corporate B2B multi-seat open office and partitioned team clusters',
        'Industrial facility administrative wings and operations control centers',
        'Structured multi-row office desking alongside glass-fronted cabins'
      ],
      benefits: [
        'Two-tone white and green partition panels create a clean, bright work environment',
        'Individual cubicle bays balance desk privacy with easy aisle communication',
        'Wood-grain under-desk storage pedestals keep daily files organized near each seat',
        'Modular desk rows scale smoothly across narrow or wide commercial floor plates'
      ]
    },
    {
      id: 'custom-office-space-planning-layout-solution',
      name: 'Custom Office Space Planning & Dual-Zone Layout Solution',
      category: 'accessories',
      categoryLabel: 'Warehouse & Office Solutions',
      tag: 'Original Product',
      image: 'assets/images/products/custom-office-space-planning-layout-solution.jpg',
      shortDesc: 'Tailored office space planning and dual-zone furniture layout pairing a glass-partitioned executive cabin with a collaborative multi-seat team workstation bay and vertical storage cabinets.',
      overview: 'Designed for businesses configuring new administrative wings or warehouse control offices, this dual-zone office layout solution integrates a private supervisory or meeting cabin separated by a clear glass partition alongside an open multi-seat team desk cluster, tall storage shelving, and mobile drawer pedestals.',
      applications: [
        'Combined manager cabin and operations team office planning',
        'Warehouse administration wings requiring supervisory visibility and team desks',
        'Start-up and SME corporate suite layouts with integrated document storage',
        'Turnkey workspace zoning balancing quiet meetings with team collaboration'
      ],
      benefits: [
        'Dual-zone layout separates supervisory meetings from daily team operations',
        'Glass partition preserves natural daylight and visual oversight across zones',
        'Integrated tall shelving cabinets and pedestal units keep files organized',
        'Flexible seating and desk arrangement adapts to changing business requirements'
      ]
    },
    {
      id: 'open-plan-linear-collaborative-bench-workstation',
      name: 'Open-Plan Linear Collaborative Bench Workstation',
      category: 'accessories',
      categoryLabel: 'Warehouse & Office Solutions',
      tag: 'Original Product',
      image: 'assets/images/products/open-plan-linear-collaborative-bench-workstation.jpg',
      shortDesc: 'Contemporary open-plan linear bench workstation featuring spacious white tabletops, metallic loop-frame legs, a central wood-toned under-desk spine, and minimalist black seating.',
      overview: 'Engineered for open-concept corporate studios, engineering floors, and collaborative office hubs, this linear bench workstation system pairs expansive white dual-sided desktops with slim metallic loop legs and an integrated wood-toned central under-desk modesty spine.',
      applications: [
        'Open-plan corporate engineering, planning, and design team studios',
        'Collaborative multi-seat business operation and dispatch floors',
        'Modern administrative suites favoring unobstructed team communication',
        'Scalable linear benching rows in bright daylight office interiors'
      ],
      benefits: [
        'Partition-free desktop layout encourages seamless team collaboration and sightlines',
        'Metallic loop-frame legs provide clean under-desk legroom and modern styling',
        'Central wood-toned under-desk spine neatly anchors back-to-back bench runs',
        'Minimalist black swivel chairs complement sleek, contemporary workspaces'
      ]
    },
    {
      id: 'mobile-inclined-42-tube-component-carrier-trolley',
      name: 'Mobile Inclined 42-Tube Component Carrier Trolley',
      category: 'mhe',
      categoryLabel: 'Material Handling Equipment',
      tag: 'Original Product',
      image: 'assets/images/products/mobile-inclined-42-tube-component-carrier-trolley.jpg',
      shortDesc: 'Mobile industrial carrier trolley featuring a light-teal slatted outer frame on caster wheels with 42 inclined grey tubular sleeves for safe storage and transport of shafts, rods, and cylindrical parts.',
      overview: 'Purpose-built for handling long, slender, or cylindrical components without part-to-part contact, this wheeled carrier trolley integrates 42 upward-angled grey sleeve tubes inside a light-teal framed chassis supported by vertical side guard bars and four swivel caster wheels.',
      applications: [
        'Automotive shaft, steering column, axle, and tubular component transport',
        'Precision rod, pipe, spindle, and cylinder kitting at assembly lines',
        'Scratch-free inter-bay transfer of machined or finished cylindrical parts',
        'High-count organized staging in manufacturing and warehouse cells'
      ],
      benefits: [
        '42 inclined sleeve tubes isolate each cylindrical part to prevent surface contact',
        'Upward-tilted tube orientation keeps components seated securely while rolling',
        'Open front tube mouths allow rapid single-hand loading, retrieval, and counting',
        'Four-corner caster wheels enable agile movement across production aisles'
      ]
    },
    {
      id: 'blue-upright-orange-beam-selective-pallet-racking',
      name: 'Blue Upright & Orange Beam Selective Pallet Racking System',
      category: 'storage-racking',
      categoryLabel: 'Warehouse Storage Systems',
      tag: 'Original Product',
      image: 'assets/images/products/blue-upright-orange-beam-selective-pallet-racking.jpg',
      shortDesc: 'Selective industrial pallet racking featuring slotted blue upright frames, orange horizontal load beams, location label markers, and clean floor-anchored bays suited for plastic palletized goods.',
      overview: 'Installed for organized finished-goods and clean-floor warehouse storage, this selective pallet racking configuration pairs blue slotted upright frames and diagonal bracing with bright orange horizontal beams, bay-level identification labels, and direct accessibility for palletized cartons.',
      applications: [
        'Cleanroom, pharmaceutical, and packaged goods warehouse storage',
        'Selective palletized carton storage on blue industrial plastic pallets',
        'Order picking and stock staging along clearly marked warehouse aisles',
        'Multi-bay inventory control with beam-level and upright documentation'
      ],
      benefits: [
        'Blue slotted uprights allow flexible vertical beam elevation adjustments',
        'High-visibility orange beams clearly delineate bay levels and rack lanes',
        'Direct selective access supports FIFO inventory picking and rapid restocking',
        'Clean painted finish integrates neatly into bright epoxy-floored facilities'
      ]
    },
    {
      id: 'four-tier-blue-orange-longspan-shelving-rack',
      name: '4-Tier Blue & Orange Longspan Shelving Rack with Decking',
      category: 'storage-racking',
      categoryLabel: 'Warehouse Storage Systems',
      tag: 'Original Product',
      image: 'assets/images/products/four-tier-blue-orange-longspan-shelving-rack.jpg',
      shortDesc: 'Free-standing four-tier industrial longspan shelving unit featuring blue braced slotted uprights, orange ribbed horizontal beams, and solid ribbed orange shelf decking panels.',
      overview: 'Engineered for hand-loaded cartons, picking bins, tools, and packaged stock, this four-tier longspan shelving rack pairs blue slotted braced upright frames with ribbed orange step beams and full-surface ribbed shelf decking panels across all four storage levels.',
      applications: [
        'Manual order picking of cartons, crates, and modular storage bins',
        'Automotive spare parts, maintenance stores, and workshop tool storage',
        'Retail backroom stockrooms and commercial archive warehousing',
        'E-commerce fulfillment shelving bays requiring flat shelf decks'
      ],
      benefits: [
        'Solid ribbed shelf decking panels support both small bins and oversized cartons directly',
        'Slotted blue upright posts enable easy shelf-height adjustments',
        'Braced end frames with floor footplates provide steady upright support',
        'Open front-and-back access streamlines rapid picking and stock replenishment'
      ]
    },
    {
      id: 'blue-stacking-crate-24-cell-white-partition-grid',
      name: 'Blue Stacking Crate with 24-Cell White Partition Grid',
      category: 'crates-bins',
      categoryLabel: 'Crates & Bins',
      tag: 'Original Product',
      image: 'assets/images/products/blue-stacking-crate-24-cell-white-partition-grid.jpg',
      shortDesc: 'Blue industrial stacking crate featuring built-in end hand-grip slots and a 24-cell white interlocking partition grid for medium-sized component separation and returnable kitting.',
      overview: 'Engineered for balanced separation of medium-sized industrial components, bottles, or sub-assemblies, this blue stacking tote integrates side hand-grip slots and a uniform 24-cell white interlocking divider insert that keeps every unit cleanly isolated during handling and transit.',
      applications: [
        'Medium-sized automotive, appliance, and machined component kitting',
        'Organized jar, bottle, or cylindrical container handling and transport',
        'Returnable inter-plant supplier delivery and workstation part staging',
        'Warehouse SKU sorting and batch counting inside stackable blue totes'
      ],
      benefits: [
        '24 medium-square compartments offer generous room per slot without part contact',
        'High-contrast white divider grid inside the blue crate simplifies visual checks',
        'Side hand-grip slots allow comfortable manual lifting and carrying',
        'Stackable blue outer rim enables neat vertical storage on pallets or shelves'
      ]
    },
    {
      id: 'all-blue-45-cell-interlocking-partitioned-box',
      name: 'All-Blue 45-Cell Interlocking Partitioned Divider Box',
      category: 'crates-bins',
      categoryLabel: 'Crates & Bins',
      tag: 'Original Product',
      image: 'assets/images/products/all-blue-45-cell-interlocking-partitioned-box.jpg',
      shortDesc: 'Low-profile all-blue partitioned divider box assembled with perimeter interlocking slot tabs, forming a straight-walled 45-cell grid for compact component sorting and shelf insert use.',
      overview: 'Built as a standalone partitioned tray or drop-in tote insert, this all-blue 45-cell divider box interlocks cross and longitudinal partitions cleanly through slotted perimeter walls to create 45 equal compartments for organized part handling.',
      applications: [
        'Drop-in crate insert or standalone workbench small-parts tray',
        'Automotive, electrical, and hardware fastener batch separation',
        'Returnable inter-plant component kitting and visual counting',
        'Shelf-drawer and trolley-rack modular cell partitioning'
      ],
      benefits: [
        '45 uniform compartments prevent small parts from mixing or colliding',
        'Perimeter interlocking tabs hold divider intersections firmly in alignment',
        'Straight-top walls allow smooth stacking or clean insertion inside outer crates',
        'Compact tray profile fits neatly across shelving bays and transport carts'
      ]
    },
    {
      id: 'deep-blue-36-slot-interlocking-dunnage-box',
      name: 'Deep Blue 36-Slot Interlocking Partitioned Dunnage Box',
      category: 'crates-bins',
      categoryLabel: 'Crates & Bins',
      tag: 'Original Product',
      image: 'assets/images/products/deep-blue-36-slot-interlocking-dunnage-box.png',
      shortDesc: 'Deep rectangular all-blue partitioned dunnage box featuring riveted perimeter divider tabs, 36 narrow vertical slots, and notched cross-wall cutouts for vertical plate or component staging.',
      overview: 'Engineered for upright storage and protected transport of flat, slim, or elongated industrial components, this deep blue partitioned dunnage box features a 36-slot internal divider matrix anchored through perimeter side tabs with notched top access along the outer walls.',
      applications: [
        'Upright protection of glass, metal, plastic, or PCB plates and trims',
        'Automotive stamped, molded, or slender sub-assembly kitting',
        'Deep returnable dunnage containment inside transit bins or pallets',
        'Scratch-free vertical sorting in assembly and packaging cells'
      ],
      benefits: [
        'Deep vertical slot walls keep slender or flat parts upright and separated',
        'Perimeter tab-and-rivet mounting stabilizes internal partition dividers',
        'Notched upper wall cutouts assist easy finger access when loading or picking',
        'Self-contained box profile sits neatly on benches, racks, or transport carts'
      ]
    },
    {
      id: 'hdpe-rackable-pallet',
      name: 'Heavy-Duty Rackable Plastic Pallet',
      category: 'pallets',
      categoryLabel: 'Industrial Plastic Pallets',
      tag: 'Sample Catalog Profile',
      image: 'assets/images/plastic-pallet.webp',
      shortDesc: 'Reinforced industrial plastic pallet designed for high-bay selective racking and automated material handling workflows.',
      overview: 'Engineered for demanding warehouse environments, this heavy-duty plastic pallet profile supports unit-load stability across racking bays, conveyor lines, and forklift handling.',
      applications: [
        'Selective pallet racking and high-bay warehousing',
        'Pharmaceutical and food-grade cleanroom staging',
        'Closed-loop manufacturing and inter-plant distribution',
        'Export-oriented unitized cargo dispatch'
      ],
      benefits: [
        'Moisture-resistant, washable HDPE construction with zero splintering',
        '4-way forklift and pallet truck entry for faster bay turnaround',
        'Consistent tare weight for automated inventory workflows',
        'Available in customizable color coding by facility zone (upon request)'
      ]
    },
    {
      id: 'nestable-export-pallet',
      name: 'Nestable Distribution Plastic Pallet',
      category: 'pallets',
      categoryLabel: 'Industrial Plastic Pallets',
      tag: 'Sample Catalog Profile',
      image: 'assets/images/heavy-duty-pallet.webp',
      shortDesc: 'Space-saving nestable plastic pallet built to reduce return-logistics volume and optimize floor stacking.',
      overview: 'Designed for one-way dispatch and high-frequency returnable distribution circuits, helping logistics teams minimize empty pallet storage footprints.',
      applications: [
        'E-commerce hub cross-docking and parcel staging',
        'Retail store replenishment and regional distribution',
        'Light-to-medium weight floor-stacked inventory',
        'Air and sea freight consolidation'
      ],
      benefits: [
        'Nestable geometry maximizes empty return trailer capacity',
        'Smooth deck surface protects cartons and shrink-wrapped loads',
        'Lightweight handling reduces manual operator strain',
        'Resistant to common industrial oils, acids, and humidity'
      ]
    },
    {
      id: 'stackable-industrial-crates',
      name: 'Stackable Industrial Plastic Crates',
      category: 'crates-bins',
      categoryLabel: 'Plastic Crates & Bins',
      tag: 'Sample Catalog Profile',
      image: 'assets/images/plastic-crates.webp',
      shortDesc: 'Modular injection-molded crates engineered for secure stacking, part kitting, and multi-sector component transit.',
      overview: 'Versatile returnable plastic crates tailored for organized component transport, work-in-progress buffers, and clean inventory replenishment across factories and hubs.',
      applications: [
        'Automotive sub-assembly and line-side component feeding',
        'Food, dairy, and agricultural produce collection',
        'Retail backroom sorting and store delivery loops',
        'Pharmaceutical secondary packaging transport'
      ],
      benefits: [
        'Interlocking stacking rims prevent shifting during transit',
        'Ergonomic hand-grips and label-holder pockets for traceability',
        'Available in ventilated or closed-wall configurations',
        'Long service life compared to single-use corrugated cartons'
      ]
    },
    {
      id: 'picking-storage-bins',
      name: 'Modular Picking & Shelving Bins',
      category: 'crates-bins',
      categoryLabel: 'Plastic Crates & Bins',
      tag: 'Sample Catalog Profile',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
      shortDesc: 'Open-front and divider-ready storage bins suited for high-SKU fulfillment aisles, spare parts, and assembly stations.',
      overview: 'Built for rapid SKU visibility and high-density small-parts organization across e-commerce fulfillment centers, MRO tool cribs, and manufacturing stores.',
      applications: [
        'E-commerce high-velocity pick faces and carton flow racks',
        'Spare parts and maintenance store organization',
        'Electronics and precision hardware kitting',
        'Retail stockroom shelving systems'
      ],
      benefits: [
        'Clear front access and label slots speed up order picking',
        'Modular footprints fit standard industrial shelving depths',
        'Washable polypropylene material resists dust accumulation',
        'Optional dividers and dust lids available by requirement'
      ]
    },
    {
      id: 'hydraulic-pallet-trolley',
      name: 'Manual Material Handling Trolleys & Stackers',
      category: 'mhe',
      categoryLabel: 'Material Handling Equipment',
      tag: 'Sample Catalog Profile',
      image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=900&q=80',
      shortDesc: 'Dependable manual and semi-electric material handling equipment for daily shop-floor, dock, and aisle movement.',
      overview: 'Practical floor-level handling units engineered to bridge receiving docks, production bays, and dispatch zones with controlled maneuverability.',
      applications: [
        'Loading and unloading at truck bays and staging docks',
        'Short-distance horizontal pallet movement in tight aisles',
        'Manufacturing shop-floor die and material transfer',
        'Retail backroom stock movement'
      ],
      benefits: [
        'Compact turning radius suited for confined warehouse aisles',
        'Low-maintenance hydraulic and caster assemblies',
        'Ergonomic tiller handles reduce operator fatigue',
        'Smooth-rolling wheel options for epoxy or concrete floors'
      ]
    },
    {
      id: 'counterbalance-forklift',
      name: 'Industrial Counterbalance Forklift Series',
      category: 'forklifts',
      categoryLabel: 'Forklift Equipment',
      tag: 'Sample Catalog Profile',
      image: 'https://images.unsplash.com/photo-1645736315000-6f788915923b?auto=format&fit=crop&w=900&q=80',
      shortDesc: 'Heavy-duty forklift equipment designed for high-throughput pallet lifting, container stuffing, and yard logistics.',
      overview: 'Built to support continuous industrial lifting operations across indoor warehouses and outdoor yards, pairing operator visibility with dependable chassis stability.',
      applications: [
        'High-bay pallet placement and retrieval',
        'Shipping container loading and yard staging',
        'Heavy manufacturing raw-material handling',
        'Bulk beverage and FMCG palletized dispatch'
      ],
      benefits: [
        'Wide-view mast architecture enhances aisle safety',
        'Responsive hydraulic controls for precise fork positioning',
        'Rugged frame engineered for multi-shift industrial duty',
        'Backed by application consultation for mast & attachment fit'
      ]
    },
    {
      id: 'selective-pallet-racking',
      name: 'Heavy-Duty Selective Pallet Racking',
      category: 'storage-racking',
      categoryLabel: 'Industrial Racking Systems',
      tag: 'Sample Catalog Profile',
      image: 'https://images.unsplash.com/photo-1709804945989-c8be542e04db?auto=format&fit=crop&w=900&q=80',
      shortDesc: 'Adjustable selective pallet racking engineered for direct SKU accessibility and scalable vertical warehouse density.',
      overview: 'Our flagship warehouse storage structure allows direct access to every pallet position, adapting smoothly as SKU counts, beam elevations, and inventory mixes evolve.',
      applications: [
        '3PL and multi-client distribution centers',
        'Cold storage and temperature-controlled chambers',
        'Manufacturing finished-goods warehouses',
        'Wholesale and retail regional hubs'
      ],
      benefits: [
        '100% individual pallet selectivity for FIFO/LIFO control',
        'Adjustable beam levels accommodate varying load heights',
        'Compatible with reach trucks, counterbalance forklifts, and stackers',
        'Layout planning support to match aisle width and ceiling clear height'
      ]
    },
    {
      id: 'multi-tier-warehouse-storage',
      name: 'Warehouse Shelving & Mezzanine Storage',
      category: 'storage-racking',
      categoryLabel: 'Warehouse Storage Systems',
      tag: 'Sample Catalog Profile',
      image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=900&q=80',
      shortDesc: 'Modular shelving and multi-tier storage systems designed to unlock vertical cube utilization in modern facilities.',
      overview: 'Ideal for high-SKU carton and bin picking operations where vertical building height can be converted into organized, walkable storage levels.',
      applications: [
        'E-commerce fulfillment and apparel distribution',
        'Automotive aftermarket and spare parts hubs',
        'Pharmaceutical secondary storage rooms',
        'Document and industrial tool archiving'
      ],
      benefits: [
        'Maximizes usable floor area without facility expansion',
        'Integrates seamlessly with plastic bins, crates, and picking carts',
        'Powder-coated steel finish for clean indoor appearance',
        'Reconfigurable bay layouts as order profiles change'
      ]
    },
    {
      id: 'electric-pallet-truck',
      name: 'Electric Pallet Truck (Battery Operated)',
      category: 'electric-trucks',
      categoryLabel: 'Electric Pallet Trucks',
      tag: 'Sample Catalog Profile',
      image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=900&q=80',
      shortDesc: 'Walk-behind and ride-on electric pallet trucks built for effortless long-aisle pallet transport and dock throughput.',
      overview: 'Designed to boost operator productivity over longer warehouse travel distances while eliminating manual pumping and push-pull fatigue.',
      applications: [
        'High-volume loading dock cross-docking',
        'Long-aisle distribution center replenishment',
        'Food, beverage, and retail warehouse staging',
        'Multi-shift manufacturing internal logistics'
      ],
      benefits: [
        'Electric drive and lift cut manual exertion and speed up cycles',
        'Regenerative braking and emergency reverse safety switch',
        'Compact chassis navigates dock levelers and narrow staging lanes',
        'Consistent performance across full warehouse shifts'
      ]
    },
    {
      id: 'warehouse-safety-accessories',
      name: 'Warehouse Dock & Safety Accessories',
      category: 'accessories',
      categoryLabel: 'Warehouse Accessories',
      tag: 'Sample Catalog Profile',
      image: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=900&q=80',
      shortDesc: 'Essential warehouse accessories including upright protectors, wheel chocks, dock bumpers, and load containment aids.',
      overview: 'Protect racking investments, equipment fleets, and warehouse personnel with purpose-built accessories engineered for busy industrial aisles and loading bays.',
      applications: [
        'Racking column and end-of-aisle impact protection',
        'Loading bay truck immobilization and dock cushioning',
        'Aisle demarcation and floor workflow organization',
        'Pallet load stabilization during internal transit'
      ],
      benefits: [
        'Helps reduce accidental impact damage to racking uprights',
        'High-visibility industrial finishes improve operator awareness',
        'Quick floor-anchor installation with minimal downtime',
        'Supports safer, more standardized warehouse operations'
      ]
    }
  ];

  // Expose catalog for detail page script usage
  window.KAMDHENU_PRODUCTS = PRODUCTS_DATA;

  /* ------------------------------------------------------------------------
     2. Sticky Header & Mobile Navigation
     ------------------------------------------------------------------------ */
  const header = document.querySelector('.site-header');
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileNav = document.getElementById('mobileNav');

  window.addEventListener('scroll', () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 24);
    }
  });

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // Mobile dropdown accordions
  document.querySelectorAll('[data-mobile-dropdown]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = trigger.getAttribute('data-mobile-dropdown');
      const sublist = document.getElementById(targetId);
      if (sublist) {
        sublist.classList.toggle('open');
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. Hero 3-Slide Slider
     ------------------------------------------------------------------------ */
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroDots = document.querySelectorAll('.hero-dot');
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  const heroSection = document.querySelector('.hero');

  if (heroSlides.length > 0) {
    let currentSlide = 0;
    let autoPlayTimer = null;

    const showSlide = (index) => {
      currentSlide = (index + heroSlides.length) % heroSlides.length;
      heroSlides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentSlide);
      });
      heroDots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
        dot.setAttribute('aria-selected', String(i === currentSlide));
      });
    };

    const startAutoPlay = () => {
      stopAutoPlay();
      autoPlayTimer = setInterval(() => showSlide(currentSlide + 1), 6000);
    };

    const stopAutoPlay = () => {
      if (autoPlayTimer) {
        clearInterval(autoPlayTimer);
        autoPlayTimer = null;
      }
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        showSlide(currentSlide - 1);
        startAutoPlay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        showSlide(currentSlide + 1);
        startAutoPlay();
      });
    }

    heroDots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        showSlide(idx);
        startAutoPlay();
      });
    });

    if (heroSection) {
      heroSection.addEventListener('mouseenter', stopAutoPlay);
      heroSection.addEventListener('mouseleave', startAutoPlay);
    }

    startAutoPlay();
  }

  /* ------------------------------------------------------------------------
     4. Product Category Filtering & Search (Homepage + Products Page)
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
  const productCards = document.querySelectorAll('.product-card[data-category]');
  const productSearchInput = document.getElementById('productSearchInput');
  const emptyResultsNotice = document.getElementById('noProductsNotice');

  let activeCategory = 'all';
  let activeQuery = '';

  const applyProductFilters = () => {
    if (productCards.length === 0) return;
    let visibleCount = 0;

    productCards.forEach((card) => {
      const cat = card.getAttribute('data-category') || '';
      const text = (card.textContent || '').toLowerCase();
      const matchesCat = activeCategory === 'all' || cat === activeCategory;
      const matchesSearch = !activeQuery || text.includes(activeQuery);

      if (matchesCat && matchesSearch) {
        card.classList.remove('hidden-item');
        visibleCount++;
      } else {
        card.classList.add('hidden-item');
      }
    });

    if (emptyResultsNotice) {
      emptyResultsNotice.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  };

  if (filterButtons.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-filter') || 'all';
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        applyProductFilters();
      });
    });

    // Check URL query param ?category=...
    const urlParams = new URLSearchParams(window.location.search);
    const paramCat = urlParams.get('category');
    if (paramCat) {
      const matchingBtn = document.querySelector(`.filter-btn[data-filter="${paramCat}"]`);
      if (matchingBtn) {
        matchingBtn.click();
      }
    }
  }

  if (productSearchInput) {
    productSearchInput.addEventListener('input', (e) => {
      activeQuery = (e.target.value || '').trim().toLowerCase();
      applyProductFilters();
    });
  }

  /* ------------------------------------------------------------------------
     5. Enquire Now Pre-Fill Helper
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-enquire-product]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const productName = btn.getAttribute('data-enquire-product');
      const productSelect = document.getElementById('productInterest');
      const contactSection = document.getElementById('contact') || document.getElementById('quote-form');

      if (productSelect && contactSection) {
        e.preventDefault();
        // Match or add custom option
        let matched = false;
        Array.from(productSelect.options).forEach((opt) => {
          if (opt.value.toLowerCase() === productName.toLowerCase() || opt.text.toLowerCase().includes(productName.toLowerCase())) {
            productSelect.value = opt.value;
            matched = true;
          }
        });
        if (!matched) {
          const opt = document.createElement('option');
          opt.value = productName;
          opt.textContent = productName;
          productSelect.appendChild(opt);
          productSelect.value = productName;
        }
        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const fullNameField = document.getElementById('fullName');
        if (fullNameField) {
          setTimeout(() => fullNameField.focus(), 500);
        }
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Product Details Page Dynamic Renderer
     ------------------------------------------------------------------------ */
  const detailContainer = document.getElementById('productDetailRoot');
  if (detailContainer) {
    const params = new URLSearchParams(window.location.search);
    const pid = params.get('id');
    const product = PRODUCTS_DATA.find((p) => p.id === pid) || PRODUCTS_DATA[0];

    const titleEl = document.getElementById('detailTitle');
    const breadcrumbEl = document.getElementById('detailBreadcrumb');
    const categoryEl = document.getElementById('detailCategory');
    const imgEl = document.getElementById('detailImage');
    const shortDescEl = document.getElementById('detailShortDesc');
    const overviewEl = document.getElementById('detailOverview');
    const appsListEl = document.getElementById('detailApps');
    const benefitsListEl = document.getElementById('detailBenefits');
    const quoteBtnEl = document.getElementById('detailQuoteBtn');
    const whatsappBtnEl = document.getElementById('detailWhatsappBtn');
    const specNoticeEl = document.getElementById('detailSpecNotice');
    const relatedGridEl = document.getElementById('relatedProductsGrid');

    if (titleEl) titleEl.textContent = product.name;
    if (breadcrumbEl) breadcrumbEl.textContent = product.name;
    if (categoryEl) categoryEl.textContent = product.categoryLabel;
    if (imgEl) {
      imgEl.src = product.image;
      imgEl.alt = product.name;
    }
    if (shortDescEl) shortDescEl.textContent = product.shortDesc;
    if (overviewEl) overviewEl.textContent = product.overview;
    if (specNoticeEl && product.tag === 'Original Product') {
      specNoticeEl.innerHTML = '<strong>Kamdhenu Internationals Product:</strong> Contact our Bengaluru sales desk for exact compartment configurations, sizing details, and pricing.';
    }
    if (appsListEl) {
      appsListEl.innerHTML = product.applications.map((item) => `<li>${item}</li>`).join('');
    }
    if (benefitsListEl) {
      benefitsListEl.innerHTML = product.benefits.map((item) => `<li>${item}</li>`).join('');
    }
    if (quoteBtnEl) {
      quoteBtnEl.href = `contact.html?product=${encodeURIComponent(product.name)}#quote-form`;
    }
    if (whatsappBtnEl) {
      const waMsg = encodeURIComponent(`Hello Kamdhenu Internationals, I would like to enquire about ${product.name}.`);
      whatsappBtnEl.href = `https://wa.me/919651982823?text=${waMsg}`;
    }
    document.title = `${product.name} | Kamdhenu Internationals`;

    if (relatedGridEl) {
      const related = PRODUCTS_DATA.filter((p) => p.id !== product.id).slice(0, 3);
      relatedGridEl.innerHTML = related
        .map(
          (item) => {
            const isOriginal = item.tag === 'Original Product';
            const badgeText = isOriginal ? 'Kamdhenu Product' : 'Sample Catalog Profile';
            const waText = encodeURIComponent(`Hello Kamdhenu Internationals, I would like to enquire about ${item.name}.`);
            const enquireHref = isOriginal
              ? `https://wa.me/919651982823?text=${waText}`
              : `contact.html?product=${encodeURIComponent(item.name)}#quote-form`;
            const extraAttrs = isOriginal ? ' target="_blank" rel="noopener noreferrer"' : '';
            return `
          <article class="product-card">
            <div class="card-img-box">
              <img src="${item.image}" alt="${item.name}" loading="lazy" />
              <span class="product-tag">${item.categoryLabel}</span>
            </div>
            <div class="card-body">
              <span class="sample-note">${badgeText}</span>
              <h3 class="card-title">${item.name}</h3>
              <p class="card-desc">${item.shortDesc}</p>
              <div class="product-actions">
                <a href="product-details.html?id=${item.id}" class="btn btn-outline-navy btn-sm">View Details</a>
                <a href="${enquireHref}"${extraAttrs} class="btn btn-gold btn-sm">Enquire Now</a>
              </div>
            </div>
          </article>
        `;
          }
        )
        .join('');
    }
  }

  /* ------------------------------------------------------------------------
     7. Contact & Quote Form Validation (Ready for Backend Integration)
     ------------------------------------------------------------------------ */
  const enquiryForm = document.getElementById('enquiryForm');
  if (enquiryForm) {
    // Pre-select product if passed via URL query string
    const urlParams = new URLSearchParams(window.location.search);
    const preProduct = urlParams.get('product');
    const productSelect = document.getElementById('productInterest');
    if (preProduct && productSelect) {
      let matched = false;
      Array.from(productSelect.options).forEach((opt) => {
        if (opt.value.toLowerCase() === preProduct.toLowerCase() || opt.text.toLowerCase().includes(preProduct.toLowerCase())) {
          productSelect.value = opt.value;
          matched = true;
        }
      });
      if (!matched) {
        const opt = document.createElement('option');
        opt.value = preProduct;
        opt.textContent = preProduct;
        productSelect.appendChild(opt);
        productSelect.value = preProduct;
      }
    }

    const setFieldError = (inputId, message) => {
      const input = document.getElementById(inputId);
      const errEl = document.getElementById(`${inputId}Error`);
      if (input) input.classList.toggle('is-invalid', Boolean(message));
      if (errEl) errEl.textContent = message || '';
    };

    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const fullName = (document.getElementById('fullName')?.value || '').trim();
      const companyName = (document.getElementById('companyName')?.value || '').trim();
      const email = (document.getElementById('email')?.value || '').trim();
      const phone = (document.getElementById('phone')?.value || '').trim();
      const productInterest = (document.getElementById('productInterest')?.value || '').trim();
      const message = (document.getElementById('message')?.value || '').trim();
      const formAlert = document.getElementById('formAlert');

      let isValid = true;

      if (fullName.length < 2) {
        setFieldError('fullName', 'Please enter your full name (at least 2 characters).');
        isValid = false;
      } else {
        setFieldError('fullName', '');
      }

      if (companyName.length < 2) {
        setFieldError('companyName', 'Please enter your company or organization name.');
        isValid = false;
      } else {
        setFieldError('companyName', '');
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailRegex.test(email)) {
        setFieldError('email', 'Please enter a valid business email address.');
        isValid = false;
      } else {
        setFieldError('email', '');
      }

      const digitsOnly = phone.replace(/\D/g, '');
      if (digitsOnly.length < 10 || digitsOnly.length > 15) {
        setFieldError('phone', 'Please enter a valid 10 to 15 digit phone number.');
        isValid = false;
      } else {
        setFieldError('phone', '');
      }

      if (!productInterest) {
        setFieldError('productInterest', 'Please select a product category or requirement.');
        isValid = false;
      } else {
        setFieldError('productInterest', '');
      }

      if (message.length < 10) {
        setFieldError('message', 'Please provide brief requirement details (at least 10 characters).');
        isValid = false;
      } else {
        setFieldError('message', '');
      }

      if (!isValid) {
        if (formAlert) {
          formAlert.className = 'form-alert error show';
          formAlert.textContent = 'Please review and correct the highlighted fields above before continuing.';
        }
        return;
      }

      // Prepare mailto / WhatsApp convenience links without pretending server submission
      const mailSubject = encodeURIComponent(`Business Enquiry: ${productInterest} — ${companyName}`);
      const mailBody = encodeURIComponent(
        `Full Name: ${fullName}\nCompany: ${companyName}\nEmail: ${email}\nPhone: ${phone}\nProduct Interested In: ${productInterest}\n\nRequirement Details:\n${message}`
      );
      const waText = encodeURIComponent(
        `Hello Kamdhenu Internationals, I am ${fullName} (${companyName}). Product Interested In: ${productInterest}. Requirement: ${message}. Contact: ${phone} / ${email}`
      );

      if (formAlert) {
        formAlert.className = 'form-alert success show';
        formAlert.innerHTML = `
          <strong>Thank you, ${fullName}. Your enquiry details have been validated.</strong><br />
          This static website form is ready for backend/CRM integration. To dispatch your enquiry immediately right now, please choose an option below:<br /><br />
          <a href="mailto:sales@kamdhenuinternationals.in?subject=${mailSubject}&body=${mailBody}" class="btn btn-navy btn-sm" style="margin-right:8px;margin-bottom:6px;">Send via Email (sales@kamdhenuinternationals.in)</a>
          <a href="https://wa.me/919651982823?text=${waText}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">Send via WhatsApp</a>
        `;
      }

      enquiryForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     8. FAQ Accordions (Resources Page)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((el) => el.classList.remove('open'));
      if (!wasOpen) {
        item.classList.add('open');
      }
    });
  });

  /* ------------------------------------------------------------------------
     9. Scroll Reveal & Animated Counters
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  const counterEls = document.querySelectorAll('[data-counter]');
  if ('IntersectionObserver' in window && counterEls.length > 0) {
    const animateCounter = (el) => {
      const target = parseInt(el.getAttribute('data-counter'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const prefix = el.getAttribute('data-prefix') || '';
      const start = parseInt(el.getAttribute('data-start') || '0', 10);
      const duration = 1100;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = Math.round(start + (target - start) * eased);
        el.textContent = `${prefix}${val}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };
      requestAnimationFrame(step);
    };

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    counterEls.forEach((el) => counterObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     10. Back To Top Button
     ------------------------------------------------------------------------ */
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      backToTopBtn.classList.toggle('visible', window.scrollY > 420);
    });
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     11. Automatic Get a Quote Popup Modal (Single Reusable Component)
     ------------------------------------------------------------------------ */
  const initQuotePopupModal = () => {
    if (document.getElementById('quoteModalOverlay')) return;

    const modalOverlay = document.createElement('div');
    modalOverlay.id = 'quoteModalOverlay';
    modalOverlay.className = 'quote-modal-overlay';
    modalOverlay.setAttribute('role', 'dialog');
    modalOverlay.setAttribute('aria-modal', 'true');
    modalOverlay.setAttribute('aria-labelledby', 'quoteModalTitle');
    modalOverlay.setAttribute('aria-hidden', 'true');

    modalOverlay.innerHTML = `
      <div class="quote-modal" role="document">
        <button type="button" id="quoteModalClose" class="quote-modal-close" aria-label="Close Quote Enquiry Popup">&times;</button>

        <div class="quote-modal-header">
          <img src="assets/images/logo.webp" alt="Kamdhenu Internationals Est. 2016 Logo" class="quote-modal-logo" />
          <h2 id="quoteModalTitle" class="quote-modal-title">Get a Quote &mdash; Industrial Enquiry</h2>
          <p class="quote-modal-subtitle">Share your material handling, storage, or industrial facility requirements with Kamdhenu Internationals.</p>
        </div>

        <form id="quoteModalForm" novalidate>
          <div class="quote-modal-grid">
            <div class="form-group">
              <label for="qmFullName">Full Name <span class="req">*</span></label>
              <input type="text" id="qmFullName" name="fullName" class="form-control" placeholder="Enter your full name" required />
              <span class="field-error" id="qmFullNameError"></span>
            </div>

            <div class="form-group">
              <label for="qmEmail">Email Address <span class="req">*</span></label>
              <input type="email" id="qmEmail" name="email" class="form-control" placeholder="name@company.com" required />
              <span class="field-error" id="qmEmailError"></span>
            </div>

            <div class="form-group">
              <label for="qmCountry">Select Country <span class="req">*</span></label>
              <select id="qmCountry" name="country" class="form-control" required>
                <option value="">-- Select Country --</option>
                <option value="India" selected>India</option>
                <option value="United Arab Emirates">United Arab Emirates</option>
                <option value="Saudi Arabia">Saudi Arabia</option>
                <option value="Singapore">Singapore</option>
                <option value="Malaysia">Malaysia</option>
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Germany">Germany</option>
                <option value="Australia">Australia</option>
                <option value="Other">Other</option>
              </select>
              <span class="field-error" id="qmCountryError"></span>
            </div>

            <div class="form-group">
              <label for="qmState">State <span class="req">*</span></label>
              <input type="text" id="qmState" name="state" class="form-control" placeholder="e.g., Karnataka" required />
              <span class="field-error" id="qmStateError"></span>
            </div>

            <div class="form-group">
              <label for="qmCity">City <span class="req">*</span></label>
              <input type="text" id="qmCity" name="city" class="form-control" placeholder="e.g., Bengaluru" required />
              <span class="field-error" id="qmCityError"></span>
            </div>

            <div class="form-group">
              <label for="qmCompany">Company Name <span class="req">*</span></label>
              <input type="text" id="qmCompany" name="company" class="form-control" placeholder="Enter your company name" required />
              <span class="field-error" id="qmCompanyError"></span>
            </div>

            <div class="form-group">
              <label for="qmMobile">Mobile Number <span class="req">*</span></label>
              <input type="tel" id="qmMobile" name="mobile" class="form-control" placeholder="10-digit mobile number" required />
              <span class="field-error" id="qmMobileError"></span>
            </div>

            <div class="form-group">
              <label for="qmProduct">Product Interested In</label>
              <select id="qmProduct" name="product" class="form-control">
                <option value="General Material Handling Enquiry">General Material Handling Enquiry</option>
                <option value="Industrial Plastic Pallets">Industrial Plastic Pallets</option>
                <option value="Plastic Crates & Partitioned Bins">Plastic Crates &amp; Partitioned Bins</option>
                <option value="Mobile Kitting & Component Trolleys">Mobile Kitting &amp; Component Trolleys</option>
                <option value="Manual Hydraulic Pallet Trucks & Stackers">Manual Hydraulic Pallet Trucks &amp; Stackers</option>
                <option value="Forklift Equipment">Forklift Equipment</option>
                <option value="Electric Pallet Trucks">Electric Pallet Trucks</option>
                <option value="Industrial Racking & Warehouse Storage Systems">Industrial Racking &amp; Warehouse Storage Systems</option>
                <option value="Modular Office Workstations & Partitions">Modular Office Workstations &amp; Partitions</option>
                <option value="Warehouse Accessories">Warehouse Accessories</option>
              </select>
            </div>

            <div class="form-group full">
              <label for="qmSpec">Enquiry Specification <span class="req">*</span></label>
              <textarea id="qmSpec" name="specification" rows="4" class="form-control" placeholder="Please share required quantity, application, or any specific operational details..." required></textarea>
              <span class="field-error" id="qmSpecError"></span>
            </div>

            <div class="form-group full">
              <button type="submit" class="btn btn-gold quote-submit-btn">SUBMIT ENQUIRY</button>
            </div>
          </div>

          <div id="quoteModalAlert" class="form-alert" role="status" aria-live="polite"></div>
        </form>

        <div class="quote-modal-footer">
          <strong>Kamdhenu Internationals</strong> &bull; Phone: <a href="tel:9651982823">9651982823</a><br />
          Email: <a href="mailto:kamdhenu.internationals@gmail.com">kamdhenu.internationals@gmail.com</a> &bull;
          Sales Email: <a href="mailto:sales@kamdhenuinternationals.in">sales@kamdhenuinternationals.in</a><br />
          Address: Unit 101, 139/88, Oxford Towers, HAL Old Airport Road, Bengaluru, Bengaluru Urban, Karnataka &ndash; 560008.
        </div>
      </div>
    `;

    document.body.appendChild(modalOverlay);

    const closeBtn = document.getElementById('quoteModalClose');
    const modalForm = document.getElementById('quoteModalForm');
    const modalAlert = document.getElementById('quoteModalAlert');
    const productSelect = document.getElementById('qmProduct');

    const openQuoteModal = (preselectedProduct) => {
      if (preselectedProduct && productSelect) {
        let matched = false;
        Array.from(productSelect.options).forEach((opt) => {
          if (opt.value.toLowerCase() === preselectedProduct.toLowerCase()) {
            productSelect.value = opt.value;
            matched = true;
          }
        });
        if (!matched) {
          const opt = document.createElement('option');
          opt.value = preselectedProduct;
          opt.textContent = preselectedProduct;
          productSelect.appendChild(opt);
          productSelect.value = preselectedProduct;
        }
      }

      modalOverlay.classList.add('open');
      modalOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      const firstInput = document.getElementById('qmFullName');
      if (firstInput) {
        setTimeout(() => firstInput.focus(), 180);
      }
    };

    const closeQuoteModal = () => {
      modalOverlay.classList.remove('open');
      modalOverlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    window.openKamdhenuQuoteModal = openQuoteModal;

    if (closeBtn) {
      closeBtn.addEventListener('click', closeQuoteModal);
    }

    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeQuoteModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalOverlay.classList.contains('open')) {
        closeQuoteModal();
      }
    });

    // Reopen popup when clicking "Get a Quote" in navigation (desktop or mobile)
    document.querySelectorAll('.header-cta .btn-gold, .mobile-nav-cta, [data-open-quote-modal]').forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        if (mobileNav && mobileNav.classList.contains('open')) {
          mobileNav.classList.remove('open');
          if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
        }
        const preProduct = trigger.getAttribute('data-open-quote-modal') || '';
        openQuoteModal(preProduct);
      });
    });

    // Validate all required popup fields
    const setModalError = (id, msg) => {
      const input = document.getElementById(id);
      const err = document.getElementById(`${id}Error`);
      if (input) input.classList.toggle('is-invalid', Boolean(msg));
      if (err) err.textContent = msg || '';
    };

    if (modalForm) {
      modalForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const fullName = (document.getElementById('qmFullName')?.value || '').trim();
        const email = (document.getElementById('qmEmail')?.value || '').trim();
        const country = (document.getElementById('qmCountry')?.value || '').trim();
        const state = (document.getElementById('qmState')?.value || '').trim();
        const city = (document.getElementById('qmCity')?.value || '').trim();
        const company = (document.getElementById('qmCompany')?.value || '').trim();
        const mobile = (document.getElementById('qmMobile')?.value || '').trim();
        const product = (document.getElementById('qmProduct')?.value || '').trim() || 'General Material Handling Enquiry';
        const spec = (document.getElementById('qmSpec')?.value || '').trim();

        let valid = true;

        if (fullName.length < 2) {
          setModalError('qmFullName', 'Please enter your full name.');
          valid = false;
        } else {
          setModalError('qmFullName', '');
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailPattern.test(email)) {
          setModalError('qmEmail', 'Please enter a valid email address.');
          valid = false;
        } else {
          setModalError('qmEmail', '');
        }

        if (!country) {
          setModalError('qmCountry', 'Please select your country.');
          valid = false;
        } else {
          setModalError('qmCountry', '');
        }

        if (state.length < 2) {
          setModalError('qmState', 'Please enter your state.');
          valid = false;
        } else {
          setModalError('qmState', '');
        }

        if (city.length < 2) {
          setModalError('qmCity', 'Please enter your city.');
          valid = false;
        } else {
          setModalError('qmCity', '');
        }

        if (company.length < 2) {
          setModalError('qmCompany', 'Please enter your company name.');
          valid = false;
        } else {
          setModalError('qmCompany', '');
        }

        const digits = mobile.replace(/\D/g, '');
        if (digits.length < 10 || digits.length > 15) {
          setModalError('qmMobile', 'Please enter a valid 10 to 15 digit mobile number.');
          valid = false;
        } else {
          setModalError('qmMobile', '');
        }

        if (spec.length < 10) {
          setModalError('qmSpec', 'Please provide your enquiry specification (at least 10 characters).');
          valid = false;
        } else {
          setModalError('qmSpec', '');
        }

        if (!valid) {
          if (modalAlert) {
            modalAlert.className = 'form-alert error show';
            modalAlert.textContent = 'Please complete all highlighted required fields before submitting.';
          }
          return;
        }

        const subject = encodeURIComponent(`Quote Enquiry: ${product} — ${company}`);
        const body = encodeURIComponent(
          `Full Name: ${fullName}\nEmail Address: ${email}\nCompany Name: ${company}\nMobile Number: ${mobile}\nLocation: ${city}, ${state}, ${country}\nProduct Interested In: ${product}\n\nEnquiry Specification:\n${spec}`
        );
        const waText = encodeURIComponent(
          `Hello Kamdhenu Internationals, I am ${fullName} from ${company} (${city}, ${state}, ${country}). Product Interested In: ${product}. Enquiry Specification: ${spec}. Contact: ${mobile} / ${email}`
        );

        const escapeHtml = (str) =>
          str.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

        if (modalAlert) {
          modalAlert.className = 'form-alert success show';
          modalAlert.innerHTML = `
            <strong>Thank you, ${escapeHtml(fullName)}. Your enquiry has been validated.</strong><br />
            Send your enquiry directly to Kamdhenu Internationals using either option below:<br /><br />
            <a href="mailto:sales@kamdhenuinternationals.in?subject=${subject}&body=${body}" class="btn btn-navy btn-sm" style="margin-right:8px;margin-bottom:6px;">Email Sales Desk</a>
            <a href="https://wa.me/919651982823?text=${waText}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">Send via WhatsApp</a>
          `;
        }

        modalForm.reset();
        const countrySelect = document.getElementById('qmCountry');
        if (countrySelect) countrySelect.value = 'India';
      });
    }

    // Automatically display once per browser session after ~1 second
    let alreadyShown = false;
    try {
      alreadyShown = sessionStorage.getItem('kamdhenuQuoteModalShown') === '1';
    } catch (_) {
      alreadyShown = false;
    }

    if (!alreadyShown) {
      setTimeout(() => {
        try {
          sessionStorage.setItem('kamdhenuQuoteModalShown', '1');
        } catch (_) {
          // Ignore storage restrictions in private browsing
        }
        if (!modalOverlay.classList.contains('open')) {
          openQuoteModal();
        }
      }, 1000);
    }
  };

  initQuotePopupModal();
})();
