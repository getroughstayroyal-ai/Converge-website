import { FeatureStatus } from './convergeCatalog';
import { PageId } from '../types/navigation';

export type LearningTrack =
  | 'Store & Sourcing'
  | 'Product & Profit'
  | 'Marketing & Creative'
  | 'Messaging & Apps';

export interface LessonStep {
  title: string;
  instruction: string;
}

export interface PracticeExample {
  heading: string;
  details: string[];
  disclaimer: string;
}

export interface LearningLesson {
  id: string;
  number: string;
  track: LearningTrack;
  title: string;
  durationLabel: string;
  status: FeatureStatus;
  costDisclosure: string;
  freeApproachNote: string;
  goal: string;
  prerequisites: string[];
  steps: LessonStep[];
  originalAppNavGuide: string;
  verifiedWebRoute: PageId;
  verifiedWebLabel: string;
  practiceExample: PracticeExample;
  checklist: string[];
  troubleshooting: { issue: string; fix: string }[];
}

export const LEARNING_LESSONS: LearningLesson[] = [
  {
    id: 'shopify-setup',
    number: '01',
    track: 'Store & Sourcing',
    title: 'Shopify Setup & Connecting an Existing Store',
    durationLabel: '10 min read',
    status: 'Pending Integration / Approval',
    costDisclosure:
      'Training is Free. Shopify charges separate subscription plans and payment transaction fees after any free trial ends. Converge membership (proposed $11.99/mo) is not active and would be separate from Shopify billing.',
    freeApproachNote:
      'Start free by auditing your existing Shopify store URL, product titles, and inventory rules before authorizing any app connection.',
    goal: 'Prepare a new or existing Shopify store so it can connect cleanly to the original Converge Shop module without duplicating products.',
    prerequisites: [
      'A Shopify store (or Shopify trial) you personally own and administer',
      'Your verified original Converge account login (configured via VITE_CONVERGE_APP_URL)',
      'At least 1 active product with title, price, SKU, and photo ready',
    ],
    steps: [
      {
        title: 'Audit your existing store first',
        instruction:
          'Log into your Shopify admin and confirm your store domain, currency, and at least one published product are accurate. Never connect a test store filled with placeholder prices to live campaigns.',
      },
      {
        title: 'Review Shopify sync scope on Converge Shop',
        instruction:
          'Open the Shop preview page here to inspect the planned multi-store Shopify data scope (products, variants, pricing, inventory, and ad links).',
      },
      {
        title: 'Authorize only inside the original Converge app',
        instruction:
          'Once your owner confirms the live original Converge URL (VITE_CONVERGE_APP_URL), open the original Converge app, navigate to Shop → Shopify, and complete Shopify’s official OAuth screen.',
      },
      {
        title: 'Verify without overwriting your catalog',
        instruction:
          'Confirm imported SKUs match your Shopify admin counts. Keep Shopify as your source of truth for inventory and checkout pricing.',
      },
    ],
    originalAppNavGuide:
      'Inside the original Converge app: open Shop → select Shopify → review permissions → connect store (exact deep-link URL pending owner confirmation).',
    verifiedWebRoute: 'shop',
    verifiedWebLabel: 'Preview Shop → Shopify',
    practiceExample: {
      heading: 'Practice Store Snapshot (Example Data Only)',
      details: [
        'Store: neon-studio-demo.myshopify.com (example — not a real store)',
        'Sample SKU: CNV-HP-001 · Midnight Studio Headphones · Price: $79.00 · Stock: 25 units',
        'Multi-store plan: Tag each store clearly (e.g., “Main Retail” vs. “Seasonal Drops”).',
      ],
      disclaimer:
        'Practice example only. No real Shopify store connection, billing, or product change is performed on this website.',
    },
    checklist: [
      'Confirmed I own admin access to the Shopify store I want to connect',
      'Reviewed Shopify plan and transaction fee disclosures',
      'Verified SKU, price, and stock accuracy on at least 1 product',
      'Checked whether the original Converge app URL is configured before authorizing',
    ],
    troubleshooting: [
      {
        issue: '“Open in Converge” says link pending',
        fix: 'VITE_CONVERGE_APP_URL has not been confirmed yet. Open /connect to review setup once you have the live original Converge app HTTPS URL.',
      },
      {
        issue: 'Multi-store Shopify selector is not visible',
        fix: 'Multi-store sync status inside the original app is pending owner verification. Confirm your store account permissions and active connector state with the owner.',
      },
    ],
  },
  {
    id: 'product-research',
    number: '02',
    track: 'Product & Profit',
    title: 'Product Research & Validating Ideas',
    durationLabel: '8 min read',
    status: 'Unverified',
    costDisclosure:
      'Training is Free. Start with free public research methods (TikTok/YouTube search, customer reviews, supplier listings). Optional third-party research software is paid and billed separately.',
    freeApproachNote:
      'Use free keyword search, comment questions, and competitor review mining before paying for any research subscription.',
    goal: 'Shortlist 3 realistic product candidates that solve a clear customer problem and leave room for shipping, fees, and marketing costs.',
    prerequisites: [
      'A target customer group (creators, online sellers, or small business buyers)',
      'A simple spreadsheet or notepad to track candidate pros, cons, and landed cost',
    ],
    steps: [
      {
        title: 'Spot recurring buyer questions for free',
        instruction:
          'Browse public search results and product reviews for phrases like “wish it had”, “breaks easily”, or “takes too long to ship”. Write down the top 5 pain points.',
      },
      {
        title: 'Check visual commercial appeal',
        instruction:
          'Favor products that can be demonstrated clearly in a 15-second vertical video (before/after, unboxing, or problem-solution hook).',
      },
      {
        title: 'Verify fulfillment reliability before marketing',
        instruction:
          'Check whether the product ships from a local warehouse (e.g., US/EU) or takes 2–3 weeks. Avoid promoting items with unreliable stock.',
      },
      {
        title: 'Check Converge’s Product Research tool status',
        instruction:
          'The original Converge app’s Product Research tool is currently Unverified from this website repo. Confirm its live screen in the original app before relying on automated data.',
      },
    ],
    originalAppNavGuide:
      'Inside the original Converge app: check Discover or Seller Tools for Product Research (exact route pending owner verification).',
    verifiedWebRoute: 'discover',
    verifiedWebLabel: 'Open Discover & Seller Tools',
    practiceExample: {
      heading: 'Practice Product Shortlist (Example Data Only)',
      details: [
        'Candidate A: Desk Cable Organizer Clip · Lightweight, easy 10s demo, low breakage risk',
        'Candidate B: Custom Creator Hoodie (POD) · High brand identity, zero upfront stock',
        'Candidate C: Fragile Oversized Glass Lamp · Skip for beginners (high shipping damage risk)',
      ],
      disclaimer:
        'Illustrative example only — validate real demand and supplier stock directly before spending money.',
    },
    checklist: [
      'Identified 1 clear buyer problem each product solves',
      'Confirmed item is easy to demonstrate in a 9:16 video',
      'Verified shipping weight and local stock availability',
      'Used free public research before purchasing any paid research tool',
    ],
    troubleshooting: [
      {
        issue: 'Automated Product Research tool is missing or locked',
        fix: 'Seller Tools are marked Unverified in our audit. Use the free manual validation steps above until the owner confirms the live tool inside the original app.',
      },
    ],
  },
  {
    id: 'profit-calculations',
    number: '03',
    track: 'Product & Profit',
    title: 'Profit Calculations & Margin Planning',
    durationLabel: '9 min read',
    status: 'Unverified',
    costDisclosure:
      'Training is Free. Always include real product cost, shipping, Shopify/payment processing fees, refunds, taxes, supplier costs, and any ad spend or membership costs.',
    freeApproachNote:
      'Calculate margins with the free step-by-step formula below before purchasing inventory or turning on paid ads.',
    goal: 'Calculate true net profit per order so you price products sustainably before launching any storefront or ad campaign.',
    prerequisites: [
      'Estimated retail selling price',
      'Supplier unit cost + shipping cost',
      'Payment processing fee percentage (commonly ~2.9% + $0.30 on card transactions; verify your provider)',
    ],
    steps: [
      {
        title: 'Add up total landed cost',
        instruction:
          'Combine unit product cost + supplier shipping + packaging. Do not treat “free shipping” offers as free—if you absorb shipping, subtract it from your margin.',
      },
      {
        title: 'Subtract payment & platform transaction fees',
        instruction:
          'Include card processing fees and any Shopify third-party transaction fees. Small percentages add up quickly on low-priced items.',
      },
      {
        title: 'Reserve buffer for marketing and returns',
        instruction:
          'Set aside a realistic marketing allowance (even organic content takes time) and return/damage reserve (often 5%–10% for beginners).',
      },
      {
        title: 'Confirm break-even before running ads',
        instruction:
          'Your profit BEFORE ads is your maximum allowable ad spend per sale. If you spend more than that margin on ads, every sale loses money.',
      },
    ],
    originalAppNavGuide:
      'Inside the original Converge app: check Seller Tools → Profit Calculator (availability and deep-link route pending owner verification).',
    verifiedWebRoute: 'discover',
    verifiedWebLabel: 'View Seller Tools Status',
    practiceExample: {
      heading: 'Practice Margin Breakdown (Example Numbers Only)',
      details: [
        'Selling Price: $45.00',
        'Product Cost ($14.00) + Shipping ($6.00) = -$20.00',
        'Estimated Processing Fee (~2.9% + $0.30) = -$1.61',
        'Profit Before Ads & Returns = $23.39 (52.0% gross margin)',
        'If Paid Ad Cost per Order is $12.00 → Net Contribution = $11.39',
      ],
      disclaimer:
        'Hypothetical practice numbers only. Check your actual Shopify, Printify, CJ Dropshipping, tax, and payment fee rates.',
    },
    checklist: [
      'Calculated unit cost + shipping + packaging (landed cost)',
      'Subtracted payment processing and platform transaction fees',
      'Identified exact break-even ad spend per order',
      'Avoided pricing solely by guessing competitors’ prices',
    ],
    troubleshooting: [
      {
        issue: 'Profit looks too low under $15',
        fix: 'Low-ticket items rarely absorb paid ads or shipping. Test product bundles (2-pack or starter kit) or focus strictly on free organic content.',
      },
    ],
  },
  {
    id: 'store-health',
    number: '04',
    track: 'Store & Sourcing',
    title: 'Store Health Check & Pre-Launch QA',
    durationLabel: '7 min read',
    status: 'Unverified',
    costDisclosure:
      'Training is Free. Manual store health checks cost $0 using your browser and mobile phone. Paid speed or SEO apps are optional and billed separately.',
    freeApproachNote:
      'Test your own storefront on a real phone before investing in paid plugins or external audits.',
    goal: 'Catch broken links, confusing checkout steps, missing legal pages, and mobile layout flaws before sending traffic to your store.',
    prerequisites: [
      'Access to your storefront URL on desktop and mobile',
      'Your store policies (shipping, returns, privacy, contact email)',
    ],
    steps: [
      {
        title: 'Test navigation on a mobile phone',
        instruction:
          'Open your store on your phone. Verify the menu opens cleanly, text is bright and easy to read, and Add to Cart buttons never clip off-screen.',
      },
      {
        title: 'Verify trust & policy pages',
        instruction:
          'Confirm Privacy Policy, Terms, Shipping/Returns, and a real Contact email load with zero login wall. This is also essential for TikTok and Meta ad reviews.',
      },
      {
        title: 'Audit product pages for clarity',
        instruction:
          'Check every hero product for sharp images, honest delivery estimates, clear variant sizing, and visible final price.',
      },
      {
        title: 'Run Store Health Checker if verified in original app',
        instruction:
          'Check your original Converge app for an automated Store Health Checker once the owner verifies that module is active.',
      },
    ],
    originalAppNavGuide:
      'Inside the original Converge app: check Seller Tools → Store Health Checker (unverified from this website repo; confirm with owner).',
    verifiedWebRoute: 'discover',
    verifiedWebLabel: 'View Store Health Status',
    practiceExample: {
      heading: 'Practice QA Findings (Example Data Only)',
      details: [
        'Issue Found: Shipping estimate missing on product page → Fixed with “Ships in 3–5 business days”',
        'Issue Found: Contact email showed placeholder → Fixed with monitored support inbox',
        'Issue Found: Mobile product photo cropped top → Switched to 1:1 / 4:5 centered framing',
      ],
      disclaimer:
        'Example audit log only. No automatic scans are executed on your live store from this website.',
    },
    checklist: [
      'Tested home, product page, and cart on a real mobile screen',
      'Confirmed Privacy, Terms, Returns, and Contact links load publicly',
      'Verified honest shipping timeframes and clear variant names',
      'Removed placeholder text and broken image links',
    ],
    troubleshooting: [
      {
        issue: 'Low conversion rate despite page clicks',
        fix: 'Re-check unexpected shipping costs at checkout, slow mobile image loading, and missing customer trust policies.',
      },
    ],
  },
  {
    id: 'printify',
    number: '05',
    track: 'Store & Sourcing',
    title: 'Printify Print-on-Demand Workflow',
    durationLabel: '9 min read',
    status: 'Pending Integration / Approval',
    costDisclosure:
      'Training is Free. Printify offers a free account tier to design products, while optional Printify paid plans cost extra. You pay Printify base production + shipping cost per customer order (plus any Shopify fees).',
    freeApproachNote:
      'Start on Printify’s free account tier to test designs and order mockups before subscribing to paid Printify discounts.',
    goal: 'Prepare print-on-demand apparel or creator merch mockups and connect them cleanly for Converge Shop showcases and social drops.',
    prerequisites: [
      'A Printify account and original artwork you have full rights to sell',
      'A target storefront (such as Shopify) if selling online directly',
    ],
    steps: [
      {
        title: 'Choose a reliable print provider',
        instruction:
          'Inside Printify, compare print providers by location (US/EU), fulfillment speed, stock reliability, and base unit + shipping cost.',
      },
      {
        title: 'Double-check artwork resolution and margins',
        instruction:
          'Upload high-resolution PNG artwork with transparent background. Inspect print-area crop lines and avoid tiny low-contrast text.',
      },
      {
        title: 'Price for full profitability',
        instruction:
          'Apply Lesson 03’s margin formula: subtract Printify base cost, shipping, and Shopify/payment processing fees before setting retail price.',
      },
      {
        title: 'Review Printify integration status on Converge',
        instruction:
          'Open /integrations/commerce#printify or Shop to verify Printify sync scope. Connect Printify only inside the original Converge app once enabled.',
      },
    ],
    originalAppNavGuide:
      'Inside the original Converge app: open Shop → Printify (exact deep-link route pending owner confirmation).',
    verifiedWebRoute: 'commerce-integrations',
    verifiedWebLabel: 'Inspect Printify Overview',
    practiceExample: {
      heading: 'Practice Merch Drop Setup (Example Data Only)',
      details: [
        'Product: Unisex Heavyweight Hoodie (Black, S–2XL)',
        'Example Base Cost + Shipping: $29.50 → Retail Price: $54.00',
        'Mockup Export: 1 clean front lifestyle shot + 1 back graphic close-up for 9:16 reels',
      ],
      disclaimer:
        'Illustrative numbers only. Verify live Printify catalog prices and shipping tables directly inside your Printify account.',
    },
    checklist: [
      'Verified I own commercial usage rights to my uploaded design',
      'Checked print provider location and shipping cost',
      'Confirmed retail price leaves healthy margin after base + shipping + fees',
      'Saved high-res mockups ready for product showcases',
    ],
    troubleshooting: [
      {
        issue: 'Print colors look duller than on screen',
        fix: 'Screens emit bright light; dark neon graphics print differently on matte fabric. Order a physical sample before running big paid campaigns.',
      },
    ],
  },
  {
    id: 'cj-dropshipping',
    number: '06',
    track: 'Store & Sourcing',
    title: 'CJ Dropshipping Sourcing & Fulfillment',
    durationLabel: '9 min read',
    status: 'Pending Integration / Approval',
    costDisclosure:
      'Training is Free. Browsing CJ Dropshipping is free, but you pay wholesale product cost + shipping per fulfilled order, plus any separate Shopify plan, transaction, or ad costs.',
    freeApproachNote:
      'Inspect warehouse locations and shipping estimates for free before importing any product to a live store.',
    goal: 'Source reliable products from CJ Dropshipping with clear shipping times so customer orders fulfill smoothly and profitably.',
    prerequisites: [
      'A CJ Dropshipping account',
      'A target customer market (e.g., US, Canada, UK, or EU)',
    ],
    steps: [
      {
        title: 'Filter by local warehouse dispatch',
        instruction:
          'Prioritize SKUs stocked in warehouses near your customers to keep delivery windows predictable and reduce chargebacks.',
      },
      {
        title: 'Verify total landed cost including tracked shipping',
        instruction:
          'Check shipping costs for 1 unit AND 2 units—sometimes tracked express shipping costs more than the item itself.',
      },
      {
        title: 'Rewrite supplier titles and descriptions',
        instruction:
          'Never copy raw supplier jargon verbatim. Rewrite product copy clearly for real buyers and highlight exact dimensions and materials.',
      },
      {
        title: 'Stage CJ sync inside the original Converge app',
        instruction:
          'Keep CJ Dropshipping authorization inside the original Converge Shop module. Do not create duplicate product databases.',
      },
    ],
    originalAppNavGuide:
      'Inside the original Converge app: open Shop → CJ Dropshipping (exact deep-link route pending owner confirmation).',
    verifiedWebRoute: 'commerce-integrations',
    verifiedWebLabel: 'Inspect CJ Dropshipping Overview',
    practiceExample: {
      heading: 'Practice Sourcing Check (Example Data Only)',
      details: [
        'Item: Portable LED Desk Light · Local US Warehouse: In Stock',
        'Wholesale Cost: $11.50 · Tracked Shipping: $5.80 · Total Landed: $17.30',
        'Target Retail: $39.99 · Clear Delivery Notice: “Estimated 4–7 business days”',
      ],
      disclaimer:
        'Example data only — confirm real-time stock, tariffs, and shipping quotes directly in CJ Dropshipping.',
    },
    checklist: [
      'Confirmed local warehouse stock or honest international delivery notice',
      'Calculated wholesale + tracked shipping landed cost',
      'Planned clean original title and description instead of raw supplier text',
      'Confirmed returns/damaged-item policy with supplier',
    ],
    troubleshooting: [
      {
        issue: 'Product goes out of stock mid-campaign',
        fix: 'Pause promotion immediately until inventory replenishes or an equivalent backup SKU is confirmed.',
      },
    ],
  },
  {
    id: 'product-listings',
    number: '07',
    track: 'Product & Profit',
    title: 'High-Converting Product Listings & Showcases',
    durationLabel: '8 min read',
    status: 'Pending Integration / Approval',
    costDisclosure:
      'Training is Free. Writing clear product listings and shooting daylight photos on your phone costs $0.',
    freeApproachNote:
      'Good lighting, clear benefit bullets, and honest sizing outperform expensive graphic templates for beginners.',
    goal: 'Structure every product page and social showcase so shoppers immediately understand what the item does, who it is for, and how to buy.',
    prerequisites: [
      '1 product you researched or sourced (Lessons 02–06)',
      '3–5 sharp product photos showing scale, angle, and use case',
    ],
    steps: [
      {
        title: 'Write a plain-English title',
        instruction:
          'Format: [Brand/Style] + [Core Product] + [Key Feature]. Keep titles short and scannable on mobile screens.',
      },
      {
        title: 'Lead with benefits, then specs',
        instruction:
          'Start with 3 short bullet points describing what improves for the customer, followed by exact size, weight, materials, and what is included in the box.',
      },
      {
        title: 'Use a clean hero showcase photo',
        instruction:
          'Make the first photo unambiguous with high contrast and no cluttered sticker text over the product.',
      },
      {
        title: 'Align showcase copy with social posts',
        instruction:
          'Keep pricing and offer phrasing identical between your store listing, Instagram/TikTok captions, and any commercial brief.',
      },
    ],
    originalAppNavGuide:
      'Inside the original Converge app: manage synced listings inside Shop before linking to Social Hub or Ad Studio (pending store connection).',
    verifiedWebRoute: 'shop',
    verifiedWebLabel: 'Open Converge Shop Overview',
    practiceExample: {
      heading: 'Practice Listing Template (Example Data Only)',
      details: [
        'Title: Matte Black Studio Headphones – Foldable Wireless Audio',
        'Benefit 1: Clear studio sound for editing reels and commercials anywhere',
        'Benefit 2: Soft memory-foam cushions for long creative sessions',
        'Specs: USB-C fast charge · Carrying pouch included · Ships in 3–5 business days',
      ],
      disclaimer: 'Practice copy only — verify exact technical specs for every real product you sell.',
    },
    checklist: [
      'Title clearly names the product without keyword stuffing',
      'First 3 bullets highlight real customer benefits',
      'Exact dimensions, materials, and shipping estimates included',
      'Hero photo looks clean and centered on a phone screen',
    ],
    troubleshooting: [
      {
        issue: 'Shoppers ask basic questions already buried at the bottom',
        fix: 'Move shipping speed, sizing, and “what’s in the box” higher up near the Add to Cart button.',
      },
    ],
  },
  {
    id: 'background-removal',
    number: '08',
    track: 'Product & Profit',
    title: 'Product Photo Cleanup & Background Removal',
    durationLabel: '6 min read',
    status: 'Unverified',
    costDisclosure:
      'Training is Free. Built-in phone portrait/cutout tools cost $0. Converge’s AI Background Remover status is Unverified; third-party automated APIs may carry usage limits or paid plans.',
    freeApproachNote:
      'Shoot near a bright window against a plain poster board or use free built-in mobile cutout tools before paying for batch background-removal credits.',
    goal: 'Produce clean, distraction-free product cutouts suitable for Shopify showcases, Printify mockups, and commercial video overlays.',
    prerequisites: [
      'A clear, sharp product photo with good lighting and minimal shadows overlapping the edges',
    ],
    steps: [
      {
        title: 'Capture high-contrast source lighting',
        instruction:
          'Place the product on a surface that clearly contrasts with the product color (e.g., light background for black hardware) so edge cutouts stay crisp.',
      },
      {
        title: 'Remove the background cleanly',
        instruction:
          'Use free built-in cutout tools on iOS/Android or a verified background-removal tool inside your original Converge app once owner verification confirms availability.',
      },
      {
        title: 'Inspect edges closely at 100% zoom',
        instruction:
          'Check thin handles, cables, and transparent packaging for jagged halos before uploading to your storefront.',
      },
      {
        title: 'Export consistent aspect ratios',
        instruction:
          'Save transparent PNGs for commercial video layers, and clean 1:1 or 4:5 JPEGs/WebPs for fast-loading storefront grids.',
      },
    ],
    originalAppNavGuide:
      'Inside the original Converge app: check Seller Tools → AI Background Remover (unverified from this repo; confirm availability and any usage limits with owner).',
    verifiedWebRoute: 'discover',
    verifiedWebLabel: 'Check Seller Tools Status',
    practiceExample: {
      heading: 'Practice Export Specs (Example Only)',
      details: [
        'Storefront Thumbnail: 1200 × 1200 px (1:1 square) on clean dark or pure white ground',
        'Commercial Video Layer: Transparent PNG with ≥ 100 px padding around product edges',
      ],
      disclaimer:
        'Guide only — this public website does not run paid image-processing API calls.',
    },
    checklist: [
      'Shot photo with sharp focus and contrasting background',
      'Checked edges at 100% zoom for stray cutout artifacts',
      'Exported transparent PNG for video/ad overlays',
      'Kept file sizes compressed for fast mobile loading',
    ],
    troubleshooting: [
      {
        issue: 'Product edges blend into the background',
        fix: 'Re-shoot with side window light and a contrasting solid sheet behind the item—clean capture fixes 90% of cutout errors.',
      },
    ],
  },
  {
    id: 'product-ads',
    number: '09',
    track: 'Marketing & Creative',
    title: 'Product Advertisements & Campaign Blueprints',
    durationLabel: '9 min read',
    status: 'Unverified',
    costDisclosure:
      'Training is Free. Launching paid ads costs real ad spend billed directly by TikTok, Meta, Google, or other ad networks. Never assume ad spend is included in Converge. No billing runs on this public website.',
    freeApproachNote:
      'Validate every product hook organically for free first (Lesson 10) before putting any paid ad dollars behind it.',
    goal: 'Build a disciplined, low-risk ad blueprint pairing one clear product, one audience, one hook, and one measurable checkout link.',
    prerequisites: [
      'Completed margin calculation (Lesson 03) showing break-even ad cost per order',
      'Verified product listing and mobile checkout check (Lessons 04 & 07)',
    ],
    steps: [
      {
        title: 'Pick ONE hero product and objective',
        instruction:
          'Avoid advertising ten unrelated items in one ad set. Focus on a single hero SKU with healthy margin and reliable inventory.',
      },
      {
        title: 'Draft a 3-part ad structure',
        instruction:
          'Hook (0–3s problem or visual stop) → Proof/Demo (3–12s showing real product use) → Single CTA (12–15s directing to the exact product page).',
      },
      {
        title: 'Stage your blueprint in Ad Studio preview',
        instruction:
          'Use Converge Neon Web’s Ad Studio page to organize your target objective, placement channel, and catalog source (Shopify, CJ Dropshipping, or Printify).',
      },
      {
        title: 'Authorize live ad spend only after verification',
        instruction:
          'Live ad creation and billing occur strictly inside your authenticated original Converge app or native ad manager—after platform review approves your accounts.',
      },
    ],
    originalAppNavGuide:
      'Inside the original Converge app: check Ad Studio (status Unverified from this repo; confirm live ad-account links with owner before spending).',
    verifiedWebRoute: 'ad-studio',
    verifiedWebLabel: 'Open Ad Studio Preview',
    practiceExample: {
      heading: 'Practice Ad Blueprint (Example Data Only)',
      details: [
        'Objective: Storefront Conversions · Channel: Instagram Reels (9:16)',
        'Break-Even Ad Cost (from Lesson 03): $23.39 max per order',
        'Test Rule: Never increase budget until landing-page checkout converts cleanly',
      ],
      disclaimer:
        'Blueprint practice only — this website never purchases ads or spends money automatically.',
    },
    checklist: [
      'Know exact break-even ad spend per order',
      'Tested the same hook organically first for free',
      'Paired ad link directly to the specific product page (not generic homepage)',
      'Confirmed ad compliance (no exaggerated or prohibited claims)',
    ],
    troubleshooting: [
      {
        issue: 'Ads get clicks but zero orders',
        fix: 'Pause spend and audit product price, shipping surprise at checkout, mobile load speed, and message match between the video and product page.',
      },
    ],
  },
  {
    id: 'organic-social',
    number: '10',
    track: 'Marketing & Creative',
    title: 'Organic Social Marketing Across Channels',
    durationLabel: '8 min read',
    status: 'Pending Integration / Approval',
    costDisclosure:
      'Training is Free. Organic posting directly on social networks is $0. Automated API scheduling inside Converge remains Pending Integration / Approval (TikTok is not yet operational).',
    freeApproachNote:
      'Start 100% free by filming and posting natively while platform OAuth approvals are pending.',
    goal: 'Build a repeatable weekly organic content rhythm across TikTok, Instagram, Facebook, YouTube, X, LinkedIn, Pinterest, and Threads.',
    prerequisites: [
      'At least 1 social channel set up as a creator or business profile',
      '1 product or business message you want to educate buyers about',
    ],
    steps: [
      {
        title: 'Choose 1–2 primary channels first',
        instruction:
          'Do not burn out trying to master all 8 channels on day one. Focus on where your buyers already spend time (e.g., TikTok + Instagram Reels or YouTube Shorts).',
      },
      {
        title: 'Use a 3-pillar weekly rotation',
        instruction:
          'Rotate between (1) Educational/Tip post, (2) Behind-the-scenes/Build process, and (3) Clear Product Showcase with one call to action.',
      },
      {
        title: 'Draft & preview inside Converge Social Hub',
        instruction:
          'Open Social Hub here to review channel formats, required OAuth scopes, and practice drafting captions and target schedule times.',
      },
      {
        title: 'Publish natively while API approvals are pending',
        instruction:
          'Because TikTok, Meta, and other social APIs are Pending Integration / Approval, publish manually inside each native app until approvals complete.',
      },
    ],
    originalAppNavGuide:
      'Inside the original Converge app: open Social Hub once channel OAuth approvals (including TikTok verification) are approved.',
    verifiedWebRoute: 'social-hub',
    verifiedWebLabel: 'Open Social Hub',
    practiceExample: {
      heading: 'Practice 3-Day Organic Schedule (Example Only)',
      details: [
        'Monday: 15s Problem-Solution Reel (No hard sell — pure helpful demo)',
        'Wednesday: Behind-the-scenes packaging or design clip + question for comments',
        'Friday: Clean Product Showcase linking to your verified storefront',
      ],
      disclaimer:
        'Drafting practice only — no posts are published automatically from this website.',
    },
    checklist: [
      'Picked 1–2 primary channels matching my audience',
      'Prepared 3 balanced post drafts (tip, story, product showcase)',
      'Verified captions disclose any paid or affiliate relationships',
      'Understood TikTok and Meta API publishing is currently Pending Verification',
    ],
    troubleshooting: [
      {
        issue: 'TikTok direct publishing fails or is unavailable',
        fix: 'TikTok Developer Verification is pending. Check /tiktok-verification for current review status and post natively in the TikTok app meanwhile.',
      },
    ],
  },
  {
    id: 'stories-reels',
    number: '11',
    track: 'Marketing & Creative',
    title: 'Stories & Reels Creation (9:16 Vertical)',
    durationLabel: '8 min read',
    status: 'Pending Integration / Approval',
    costDisclosure:
      'Training is Free. Filming vertical 9:16 video on your smartphone and using built-in platform captions costs $0. External AI video generators, voiceover, or avatar tools may be paid and are billed separately.',
    freeApproachNote:
      'Use natural window lighting and native phone editing before paying for commercial studio subscriptions.',
    goal: 'Create crisp, readable 9:16 vertical Stories, Reels, Shorts, and commercial storyboard outlines without cluttered text or cropped edges.',
    prerequisites: [
      'A smartphone capable of vertical 9:16 video recording',
      'Clean product framing and readable caption plan',
    ],
    steps: [
      {
        title: 'Respect 9:16 safe zones',
        instruction:
          'Keep faces, products, and captions centered away from the bottom caption overlay, top status icons, and right-side like/comment buttons.',
      },
      {
        title: 'Hook visually within 2 seconds',
        instruction:
          'Show motion or the finished result immediately. Avoid slow 4-second logo fades at the start of vertical videos.',
      },
      {
        title: 'Add bright, legible captions',
        instruction:
          'Many viewers watch muted. Place short 3–6 word captions with high contrast against the background.',
      },
      {
        title: 'Review AI Commercial Studio capability statuses',
        instruction:
          'AI Avatars, Photo-to-Video, Voiceovers, and automated Commercial Creation are marked Unverified from this repo. Do not assume they are active until verified in the original app.',
      },
    ],
    originalAppNavGuide:
      'Inside the original Converge app: check AI Commercial Studio for live video, avatar, photo-to-video, or voiceover availability (pending owner verification).',
    verifiedWebRoute: 'ai-commercial-studio',
    verifiedWebLabel: 'Open Creative Studio Overview',
    practiceExample: {
      heading: 'Practice 15-Second Reel Outline (Example Only)',
      details: [
        '0–2s: Macro product movement + caption “Tired of messy cables?”',
        '3–10s: Real-time clip snapping cables cleanly into organizer',
        '11–15s: Clean end card + caption “Link in bio to shop”',
      ],
      disclaimer:
        'Outline preview only — no automated AI rendering or paid API calls run on this site.',
    },
    checklist: [
      'Recorded vertically (9:16) with lens wiped clean',
      'Kept key text inside central safe zones',
      'Added readable captions for muted viewers',
      'Checked AI Commercial Studio honest status notice before planning workflows',
    ],
    troubleshooting: [
      {
        issue: 'AI Avatar / Voiceover / Photo-to-Video tools show Unverified',
        fix: 'We cannot inspect the original Converge app backend from this repo. Confirm which creative tools are live with the owner inside the original app.',
      },
    ],
  },
  {
    id: 'unified-messaging',
    number: '12',
    track: 'Messaging & Apps',
    title: 'Customer Messaging & Unified Inbox',
    durationLabel: '7 min read',
    status: 'Unverified',
    costDisclosure:
      'Training is Free. Manual replies inside social apps are free. Third-party Email providers, SMS/MMS carrier fees, and WhatsApp Business messaging charges are separate paid services.',
    freeApproachNote:
      'Handle early customer replies directly inside native social inboxes and your monitored business email before paying for SMS/WhatsApp automation.',
    goal: 'Respond to buyer questions, shipping inquiries, and creator DMs quickly while complying with messaging opt-in rules.',
    prerequisites: [
      'A monitored support email address (e.g., support@yourdomain.com)',
      'Clear answers saved for shipping times, returns, and sizing',
    ],
    steps: [
      {
        title: 'Write 3 honest canned reply snippets',
        instruction:
          'Save clear templates for (1) Order/shipping status, (2) Return/refund instructions, and (3) Product sizing/spec questions.',
      },
      {
        title: 'Never message without opt-in consent',
        instruction:
          'For Email, SMS/MMS, and WhatsApp, only message customers who explicitly opted in, and always include a simple unsubscribe/STOP option.',
      },
      {
        title: 'Check Unified Messages channel statuses',
        instruction:
          'Open /messages on this website to see honest statuses: Social DMs/Comments are Pending Integration / Approval; Email, SMS/MMS, and WhatsApp are Unverified.',
      },
      {
        title: 'Protect privacy & honor deletion requests',
        instruction:
          'Never paste payment card data into chat threads. Route privacy or deletion requests cleanly using your public /data-deletion page.',
      },
    ],
    originalAppNavGuide:
      'Inside the original Converge app: check Messages (Email, SMS/MMS, and WhatsApp provider connections require owner verification).',
    verifiedWebRoute: 'messages',
    verifiedWebLabel: 'Open Messages Overview',
    practiceExample: {
      heading: 'Practice Customer Reply Snippet (Example Only)',
      details: [
        'Customer: “When will my order arrive?”',
        'Reply: “Thanks for reaching out! Orders typically dispatch in 2–4 business days. Share your order number via support@convergesocial26.com and we’ll check live tracking.”',
      ],
      disclaimer:
        'Template example only — no real emails, SMS/MMS, or WhatsApp messages are sent from this site.',
    },
    checklist: [
      'Prepared honest shipping, return, and FAQ reply snippets',
      'Confirmed explicit opt-in compliance for email, SMS/MMS, or WhatsApp',
      'Understood carrier/WhatsApp/email costs are billed separately',
      'Checked /data-deletion link is accessible for customer privacy requests',
    ],
    troubleshooting: [
      {
        issue: 'Email, SMS/MMS, or WhatsApp inbox not syncing',
        fix: 'These channels are marked Unverified in our audit. Confirm connected API providers and carrier approvals inside the original Converge app.',
      },
    ],
  },
  {
    id: 'launch-pad-discovery',
    number: '13',
    track: 'Messaging & Apps',
    title: 'Launch Pad Discovery & Choosing Free vs. Paid Apps',
    durationLabel: '5 min read',
    status: 'Verified Available',
    costDisclosure:
      'Training and Launch Pad browsing are Free. Individual third-party apps listed from the Google Play Store or Apple App Store may be Free, Free Trial, or Paid—always review billing terms inside the official app store before installing.',
    freeApproachNote:
      'Filter Launch Pad by “Free” first so you only add paid subscriptions when a real revenue need justifies the cost.',
    goal: 'Navigate Converge’s centralized Launch Pad marketplace to find verified free, free-trial, and paid companion apps across Google Play, Apple App Store, and Converge built-in tools.',
    prerequisites: [
      'No account or paid subscription required—Launch Pad works right now on this public website!',
    ],
    steps: [
      {
        title: 'Open Launch Pad right inside Converge Neon Web',
        instruction:
          'Click “Open Launch Pad” below. You will see a Return-to-Training bar at the top so you can jump back to this lesson anytime.',
      },
      {
        title: 'Filter by Source (Store vs. Built-In)',
        instruction:
          'Switch between All Sources, Converge Built-In, Google Play Store, and Apple App Store depending on your device.',
      },
      {
        title: 'Filter by Pricing & Category',
        instruction:
          'Select “Free” to keep overhead at $0, or inspect “Free Trial” and “Paid” listings carefully. Use the Category dropdown and Search box to narrow down tools.',
      },
      {
        title: 'Verify official store publishing status',
        instruction:
          'Remember: Converge itself is currently a web platform and is NOT yet verified as published on the Google Play Store or Apple App Store.',
      },
    ],
    originalAppNavGuide:
      'Verified available right here on Converge Neon Web at /launch-pad (no login required).',
    verifiedWebRoute: 'launch-pad',
    verifiedWebLabel: 'Open Launch Pad Now',
    practiceExample: {
      heading: 'Practice Discovery Exercise (Try It Live)',
      details: [
        'Step 1: Open Launch Pad → Click Pricing: “Free” → Source: “Google Play Store”',
        'Step 2: Try Audience: “Online Sellers” + Category: “Product Sourcing”',
        'Step 3: Click “← Back to Learning Center” at the top to mark Lesson 13 complete!',
      ],
      disclaimer:
        'Browsing Launch Pad is free and safe—nothing installs or bills automatically.',
    },
    checklist: [
      'Filtered Launch Pad by Source (Google Play, App Store, Converge Built-In)',
      'Tested Free, Free Trial, and Paid filters + Category dropdown',
      'Confirmed I read store billing terms before starting any paid Free Trial',
      'Confirmed Converge itself is web-only until app-store publication is verified',
    ],
    troubleshooting: [
      {
        issue: '“No marketplace listings match those filters”',
        fix: 'You combined too many filters (e.g., a category that only exists under one source). Click “Reset Filters” inside Launch Pad to restore all listings.',
      },
    ],
  },
];

export const LEARNING_TRACKS: LearningTrack[] = [
  'Store & Sourcing',
  'Product & Profit',
  'Marketing & Creative',
  'Messaging & Apps',
];
