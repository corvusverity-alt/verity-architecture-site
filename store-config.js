/* =============================================================================
   VERITY ARCHITECTURE — STORE CONFIG
   -----------------------------------------------------------------------------
   This is the ONLY file you edit to go live. The cart itself (store.js) never
   needs changing. Once you create your checkout account, paste each product's
   hosted checkout link into `checkoutUrl` below and the store starts taking
   real payments. Until then the cart works normally and checkout shows a
   friendly "not connected yet" notice instead of charging anyone.

   WHERE PEOPLE PAY (Dec 2026):
       • Books, kits, spreadsheets: shopUrl + checkoutUrl = the product's page
         on shop.verityarchitect.com (Shopify). Buy buttons go straight there;
         Shopify takes payment, shows tax and delivers the download.
       • Book Promotions + Promo Stacks: checkoutUrl = a hosted payment link.
       • provider:"hosted" = one product per checkout.
============================================================================= */

window.VERITY_STORE_CONFIG = {

  /* ---- Store-wide settings ------------------------------------------------ */
  currency:       "CAD",
  currencySymbol: "$",
  provider:       "hosted",                    // one product per hosted checkout: digital products -> Shopify product page (shopUrl), promos -> payment link
  taxNote:        "Applicable sales tax is calculated and shown on the secure checkout page before you pay.",
  refundNote:     "Digital goods are delivered instantly. Refund terms are shown before payment — see the Store Policies.",
  policiesUrl:    "store-policies.html",
  thankYouUrl:    "thank-you.html",
  cartPageUrl:    "cart.html",

  /* ---- Product catalog (Financially Trapped — Book One) ------------------- *
     id        : internal key, used by Add-to-Cart buttons (do not change once live)
     name      : full product name shown in cart
     price     : number, in the currency above
     image     : thumbnail file that already lives in the site folder
     checkoutUrl: PASTE your hosted checkout link here to go live ("" = not yet)  */
  products: {

    "ft-worksheets": {
      name:        "Worksheet Pack — Interactive Edition",
      blurb:       "All 16 chapter worksheets (HTML) + Excel worksheet workbook.",
      price:       4.99,
      image:       "ft-cover-2026.jpg?v=20261205",
      shopUrl:     "https://shop.verityarchitect.com/products/financially-trapped-worksheet-pack-interactive-edition",
      checkoutUrl: "https://shop.verityarchitect.com/products/financially-trapped-worksheet-pack-interactive-edition"
    },

    "ft-bundle": {
      name:        "Book One Bundle — Financially Trapped Complete",
      blurb:       "Ebook (EPUB) + interactive HTML + Excel workbook + 3 portfolio trackers.",
      price:       18.99,
      image:       "ft-cover-2026.jpg?v=20261205",
      shopUrl:     "https://shop.verityarchitect.com/products/book-one-bundle-financially-trapped-complete",
      checkoutUrl: "https://shop.verityarchitect.com/products/book-one-bundle-financially-trapped-complete"   /* Restored Dec 22 2026 after KDP Select ended. To pause again: set checkoutUrl to "" and remove shopUrl. */
    },

    "ft-ebook": {
      name:        "Ebook — Financially Trapped (EPUB)",
      blurb:       "EPUB format. Delivered instantly.",
      price:       8.99,
      image:       "ft-cover-2026.jpg?v=20261205",
      shopUrl:     "https://shop.verityarchitect.com/products/financially-trapped-ebook-epub",
      checkoutUrl: "https://shop.verityarchitect.com/products/financially-trapped-ebook-epub"   /* Restored Dec 22 2026 after KDP Select ended. To pause again: set checkoutUrl to "" and remove shopUrl. */
    },

    "ft-interactive": {
      name:        "Interactive Book — Financially Trapped (Fillable HTML)",
      blurb:       "The complete book, fillable right in your browser. Works offline, no account.",
      price:       14.99,
      image:       "ft-cover-2026.jpg?v=20261205",
      shopUrl:     "https://shop.verityarchitect.com/products/financially-trapped-interactive-book-fillable-html",
      checkoutUrl: "https://shop.verityarchitect.com/products/financially-trapped-interactive-book-fillable-html"   /* Restored Dec 22 2026 after KDP Select ended. To pause again: set checkoutUrl to "" and remove shopUrl. */
    },

    /* ---- The Portfolio Architecture — Book Two ---- */
    "pa-ebook": {
      name:        "Ebook — The Portfolio Architecture (EPUB)",
      blurb:       "EPUB format. Delivered instantly.",
      price:       8.99,
      image:       "pa-cover-2026.jpg",
      shopUrl:     "https://shop.verityarchitect.com/products/the-portfolio-architecture-ebook-epub",
      checkoutUrl: "https://shop.verityarchitect.com/products/the-portfolio-architecture-ebook-epub"
    },

    "pa-toolkit": {
      name:        "Worksheet & Tracker Toolkit — The Portfolio Architecture",
      blurb:       "10 fillable Word worksheets + 10 Excel portfolio trackers + how-to guide.",
      price:       9.99,
      image:       "pa-cover-2026.jpg",
      shopUrl:     "https://shop.verityarchitect.com/products/the-portfolio-architecture-worksheet-tracker-toolkit",
      checkoutUrl: "https://shop.verityarchitect.com/products/the-portfolio-architecture-worksheet-tracker-toolkit"
    },

    "pa-interactive": {
      name:        "Interactive Book — The Portfolio Architecture (Fillable HTML)",
      blurb:       "The whole book, fillable in your browser. Autosave, backup, print. Works offline.",
      price:       14.99,
      image:       "pa-cover-2026.jpg",
      shopUrl:     "https://shop.verityarchitect.com/products/the-portfolio-architecture-interactive-book-fillable-html",
      checkoutUrl: "https://shop.verityarchitect.com/products/the-portfolio-architecture-interactive-book-fillable-html"
    },

    "pa-bundle": {
      name:        "Complete Bundle — The Portfolio Architecture",
      blurb:       "Ebook (EPUB) + interactive fillable book + Worksheet & Tracker Toolkit.",
      price:       22.99,
      image:       "pa-cover-2026.jpg",
      shopUrl:     "https://shop.verityarchitect.com/products/the-portfolio-architecture-complete-bundle",
      checkoutUrl: "https://shop.verityarchitect.com/products/the-portfolio-architecture-complete-bundle"
    },

    "architects-bundle": {
      name:        "Full Architects Bundle — Both Books + Everything",
      blurb:       "Both ebooks, both interactive books, all worksheets and every portfolio tracker.",
      price:       29.99,
      image:       "pa-cover-2026.jpg",
      shopUrl:     "https://shop.verityarchitect.com/products/full-architects-bundle-both-books-everything",
      checkoutUrl: "https://shop.verityarchitect.com/products/full-architects-bundle-both-books-everything"   /* Restored Dec 22 2026 after KDP Select ended. To pause again: set checkoutUrl to "" and remove shopUrl. */
    }
,

    /* ---- Money tools ---- */
    "paycheque-escape-kit": {
      name:        "The Paycheque Escape Kit",
      blurb:       "Excel workbook (26-pay budget, debt planner, TFSA dividend & net worth trackers) + 14-page guide + quick-start checklist.",
      price:       19.00,
      image:       "paycheque-escape-kit-cover.jpg",
      shopUrl:     "https://shop.verityarchitect.com/products/the-paycheque-escape-kit",
      checkoutUrl: "https://shop.verityarchitect.com/products/the-paycheque-escape-kit"
    },

    /* ---- New money tools (Dec 2026) ---- */
    "overtime-budget": {
      name:        "Overtime & Shift-Work Budget Spreadsheet",
      blurb:       "Budget on base pay, then split every overtime cheque across debt, sinking funds, TFSA and fun. Excel + Google Sheets.",
      price:       12.00,
      image:       "shop-assets/shopify/overtime-budget/1-cover.jpg",
      shopUrl:     "https://shop.verityarchitect.com/products/overtime-shift-work-budget-spreadsheet",
      checkoutUrl: "https://shop.verityarchitect.com/products/overtime-shift-work-budget-spreadsheet"
    },

    "503020-budget": {
      name:        "50/30/20 Canadian Budget Spreadsheet",
      blurb:       "Needs, wants and savings checked every month, with Canadian TFSA/RRSP/FHSA savings lines. Excel + Google Sheets.",
      price:       12.00,
      image:       "shop-assets/shopify/503020-budget/1-cover.jpg",
      shopUrl:     "https://shop.verityarchitect.com/products/50-30-20-canadian-budget-spreadsheet",
      checkoutUrl: "https://shop.verityarchitect.com/products/50-30-20-canadian-budget-spreadsheet"
    },

    "sinking-funds": {
      name:        "Sinking Funds Tracker Spreadsheet",
      blurb:       "Plan for car repairs, gifts, insurance and other big bills so they never ambush your budget. Excel + Google Sheets.",
      price:       12.00,
      image:       "shop-assets/shopify/sinking-funds/1-cover.jpg",
      shopUrl:     "https://shop.verityarchitect.com/products/sinking-funds-tracker-spreadsheet",
      checkoutUrl: "https://shop.verityarchitect.com/products/sinking-funds-tracker-spreadsheet"
    },

    "rental-tracker": {
      name:        "Canadian Rental Property Tracker (T776)",
      blurb:       "Rental income and expenses organised to line up with CRA form T776, ready for tax time. Excel + Google Sheets.",
      price:       24.00,
      image:       "shop-assets/shopify/rental-tracker/1-cover.jpg",
      shopUrl:     "https://shop.verityarchitect.com/products/canadian-rental-property-tracker-t776",
      checkoutUrl: "https://shop.verityarchitect.com/products/canadian-rental-property-tracker-t776"
    },

    "planner-2027": {
      name:        "2027 Canadian Money Planner (Printable + Digital)",
      blurb:       "Dated 2027 money planner with Canadian money dates built in. Printable PDF + digital version.",
      price:       19.00,
      image:       "shop-assets/shopify/planner-2027/1-cover.jpg",
      shopUrl:     "https://shop.verityarchitect.com/products/2027-canadian-money-planner-printable-digital",
      checkoutUrl: "https://shop.verityarchitect.com/products/2027-canadian-money-planner-printable-digital"
    },

    "debt-savings-printables": {
      name:        "Debt Payoff & Savings Challenge Printables",
      blurb:       "Colour-in debt payoff and savings challenge trackers. Printable PDF.",
      price:       7.00,
      image:       "shop-assets/shopify/debt-savings-printables/1-cover.jpg",
      shopUrl:     "https://shop.verityarchitect.com/products/debt-payoff-savings-challenge-printables",
      checkoutUrl: "https://shop.verityarchitect.com/products/debt-payoff-savings-challenge-printables"
    },


    /* ---- New Canadian money tools (on our Shopify store, Dec 2026) ---- */
    "canadian-mortgage-renewal-switch-planner": {
      name:        "Canadian Mortgage Renewal & Switch Planner",
      blurb:       "Compare renewal offers, switch costs and prepayment options side by side before your mortgage renews. Excel + Google Sheets.",
      price:       19.99,
      image:       "https://cdn.shopify.com/s/files/1/1001/9710/5848/files/il_fullxfull.9004867526_dazk.jpg?width=400",
      shopUrl:     "https://shop.verityarchitect.com/products/canadian-mortgage-renewal-switch-planner",
      checkoutUrl: "https://shop.verityarchitect.com/products/canadian-mortgage-renewal-switch-planner"
    },
    "canadian-contractor-tax-job-profit-kit": {
      name:        "Canadian Contractor Tax & Job Profit Kit (T2125)",
      blurb:       "Job-by-job profit, expenses, GST/HST and T2125-ready totals for self-employed trades and contractors.",
      price:       24.99,
      image:       "https://cdn.shopify.com/s/files/1/1001/9710/5848/files/il_fullxfull.9052659241_b27c.jpg?width=400",
      shopUrl:     "https://shop.verityarchitect.com/products/canadian-contractor-tax-job-profit-kit",
      checkoutUrl: "https://shop.verityarchitect.com/products/canadian-contractor-tax-job-profit-kit"
    },
    "ontario-first-home-closing-planner": {
      name:        "Ontario First-Home Closing Planner",
      blurb:       "Every closing cost, land transfer tax, rebate and FHSA/HBP step for Ontario first-time buyers.",
      price:       24.99,
      image:       "https://cdn.shopify.com/s/files/1/1001/9710/5848/files/il_fullxfull.9052713875_lvdm.jpg?width=400",
      shopUrl:     "https://shop.verityarchitect.com/products/ontario-first-home-closing-planner",
      checkoutUrl: "https://shop.verityarchitect.com/products/ontario-first-home-closing-planner"
    },
    "canadian-family-emergency-legacy-binder": {
      name:        "Canadian Family Emergency & Legacy Binder",
      blurb:       "39-page printable binder for accounts, wills, insurance, contacts and wishes, so your family knows what to do.",
      price:       24.99,
      image:       "https://cdn.shopify.com/s/files/1/1001/9710/5848/files/il_fullxfull.9052667873_qb24.jpg?width=400",
      shopUrl:     "https://shop.verityarchitect.com/products/canadian-family-emergency-legacy-binder",
      checkoutUrl: "https://shop.verityarchitect.com/products/canadian-family-emergency-legacy-binder"
    },
    "ontario-landlord-turnover-repairs-kit": {
      name:        "Ontario Landlord Turnover & Repairs Kit",
      blurb:       "Move-out inspections, turnover checklists, repair logs and costs for Ontario landlords. Pairs with the T776 tracker.",
      price:       19.99,
      image:       "https://cdn.shopify.com/s/files/1/1001/9710/5848/files/il_fullxfull.9052720369_7a8q.jpg?width=400",
      shopUrl:     "https://shop.verityarchitect.com/products/ontario-landlord-turnover-repairs-kit",
      checkoutUrl: "https://shop.verityarchitect.com/products/ontario-landlord-turnover-repairs-kit"
    },
    "canadian-renovation-quote-change-order-planner": {
      name:        "Canadian Renovation Quote & Change-Order Planner",
      blurb:       "Compare contractor quotes, track change orders and keep your renovation on budget.",
      price:       22.99,
      image:       "https://cdn.shopify.com/s/files/1/1001/9710/5848/files/il_fullxfull.9052704345_1950.jpg?width=400",
      shopUrl:     "https://shop.verityarchitect.com/products/canadian-renovation-quote-change-order-planner",
      checkoutUrl: "https://shop.verityarchitect.com/products/canadian-renovation-quote-change-order-planner"
    },
    "canadian-medical-expenses-reimbursement-tracker": {
      name:        "Canadian Medical Expenses & Reimbursement Tracker",
      blurb:       "Track medical receipts, insurance claims and the medical expense tax credit for the whole family.",
      price:       22.99,
      image:       "https://cdn.shopify.com/s/files/1/1001/9710/5848/files/il_fullxfull.9004858814_iorl.jpg?width=400",
      shopUrl:     "https://shop.verityarchitect.com/products/canadian-medical-expenses-reimbursement-tracker",
      checkoutUrl: "https://shop.verityarchitect.com/products/canadian-medical-expenses-reimbursement-tracker"
    },
    "ontario-vehicle-deal-ownership-cost-calculator": {
      name:        "Ontario Vehicle Deal & Ownership Cost Calculator",
      blurb:       "Compare buy, finance and lease deals and see the true cost of owning a car in Ontario.",
      price:       29.99,
      image:       "https://cdn.shopify.com/s/files/1/1001/9710/5848/files/il_fullxfull.9052726827_3tvw.jpg?width=400",
      shopUrl:     "https://shop.verityarchitect.com/products/ontario-vehicle-deal-ownership-cost-calculator",
      checkoutUrl: "https://shop.verityarchitect.com/products/ontario-vehicle-deal-ownership-cost-calculator"
    },
    "canadian-parental-leave-return-to-work-planner": {
      name:        "Canadian Parental Leave & Return-to-Work Planner",
      blurb:       "Plan EI maternity and parental leave income, your budget and the return to work.",
      price:       18.99,
      image:       "https://cdn.shopify.com/s/files/1/1001/9710/5848/files/il_fullxfull.9052691851_sdg4.jpg?width=400",
      shopUrl:     "https://shop.verityarchitect.com/products/canadian-parental-leave-return-to-work-planner",
      checkoutUrl: "https://shop.verityarchitect.com/products/canadian-parental-leave-return-to-work-planner"
    },
    "canadian-resp-grant-catch-up-planner": {
      name:        "Canadian RESP Grant Catch-Up Planner",
      blurb:       "Catch up on missed CESG grant room and plan RESP contributions for each child.",
      price:       13.99,
      image:       "https://cdn.shopify.com/s/files/1/1001/9710/5848/files/il_fullxfull.9052698265_7hzg.jpg?width=400",
      shopUrl:     "https://shop.verityarchitect.com/products/canadian-resp-grant-catch-up-planner",
      checkoutUrl: "https://shop.verityarchitect.com/products/canadian-resp-grant-catch-up-planner"
    },

    /* ---- New for 2027: US planners & spreadsheets (on our Shopify store, Dec 2026) ---- */
    "us-paycheck-and-overtime-budget-spreadsheet": {
      name:        "US Paycheck & Overtime Budget Spreadsheet",
      blurb:       "See exactly which paycheck covers every bill, with charts, overtime planning and 5 colour themes.",
      price:       13.99,
      image:       "https://cdn.shopify.com/s/files/1/1001/9710/5848/files/il_fullxfull.9054573687_ggnn.jpg?width=400",
      shopUrl:     "https://shop.verityarchitect.com/products/us-paycheck-and-overtime-budget-spreadsheet",
      checkoutUrl: "https://shop.verityarchitect.com/products/us-paycheck-and-overtime-budget-spreadsheet"
    },
    "reseller-and-etsy-seller-bookkeeping-spreadsheet": {
      name:        "Reseller & Etsy Seller Bookkeeping Spreadsheet",
      blurb:       "Inventory, sales, fees and profit per item for resellers and Etsy sellers in the US and Canada.",
      price:       18.99,
      image:       "https://cdn.shopify.com/s/files/1/1001/9710/5848/files/il_fullxfull.9054619033_2ljx.jpg?width=400",
      shopUrl:     "https://shop.verityarchitect.com/products/reseller-and-etsy-seller-bookkeeping-spreadsheet",
      checkoutUrl: "https://shop.verityarchitect.com/products/reseller-and-etsy-seller-bookkeeping-spreadsheet"
    },
    "wedding-planner-spreadsheet-and-bridal-binder": {
      name:        "Wedding Planner Spreadsheet & Bridal Binder",
      blurb:       "Wedding budget, guest list and vendor tracker plus a 58-page printable bridal binder.",
      price:       23.99,
      image:       "https://cdn.shopify.com/s/files/1/1001/9710/5848/files/il_fullxfull.9006804720_iclu.jpg?width=400",
      shopUrl:     "https://shop.verityarchitect.com/products/wedding-planner-spreadsheet-and-bridal-binder",
      checkoutUrl: "https://shop.verityarchitect.com/products/wedding-planner-spreadsheet-and-bridal-binder"
    },
    "2027-budget-planner-bundle-printable-digital": {
      name:        "2027 Budget Planner Bundle (Printable + Digital)",
      blurb:       "96-page printable 2027 budget planner plus a linked tablet version, in 5 colour themes.",
      price:       12.99,
      image:       "https://cdn.shopify.com/s/files/1/1001/9710/5848/files/il_fullxfull.9006813208_6xhh.jpg?width=400",
      shopUrl:     "https://shop.verityarchitect.com/products/2027-budget-planner-bundle-printable-digital",
      checkoutUrl: "https://shop.verityarchitect.com/products/2027-budget-planner-bundle-printable-digital"
    },
    "2027-us-money-planner": {
      name:        "2027 US Money Planner",
      blurb:       "Budget, debt, savings and 2027 401(k), IRA and HSA limits in one planner.",
      price:       18.99,
      image:       "https://cdn.shopify.com/s/files/1/1001/9710/5848/files/il_fullxfull.9006821496_8f86.jpg?width=400",
      shopUrl:     "https://shop.verityarchitect.com/products/2027-us-money-planner",
      checkoutUrl: "https://shop.verityarchitect.com/products/2027-us-money-planner"
    },
    "family-emergency-and-legacy-binder-us-and-canada": {
      name:        "Family Emergency & Legacy Binder (US & Canada)",
      blurb:       "Printable binder for accounts, documents, insurance, contacts and final wishes.",
      price:       25.99,
      image:       "https://cdn.shopify.com/s/files/1/1001/9710/5848/files/il_fullxfull.9054606161_dkiy.jpg?width=400",
      shopUrl:     "https://shop.verityarchitect.com/products/family-emergency-and-legacy-binder-us-and-canada",
      checkoutUrl: "https://shop.verityarchitect.com/products/family-emergency-and-legacy-binder-us-and-canada"
    },
    "hsa-receipt-vault-and-reimbursement-tracker": {
      name:        "HSA Receipt Vault & Reimbursement Tracker",
      blurb:       "Log HSA receipts now and reimburse yourself later, with 2027 contribution limits built in.",
      price:       15.99,
      image:       "https://cdn.shopify.com/s/files/1/1001/9710/5848/files/il_fullxfull.9054596963_bcyv.jpg?width=400",
      shopUrl:     "https://shop.verityarchitect.com/products/hsa-receipt-vault-and-reimbursement-tracker",
      checkoutUrl: "https://shop.verityarchitect.com/products/hsa-receipt-vault-and-reimbursement-tracker"
    },
    /* ---- Book Promotions (sponsored author features) ----
       Create each as a product in Lemon Squeezy, then paste its checkout link. */
    "promo-spotlight": { name:"Book Promotions — Spotlight", blurb:"100–150-word sponsored book feature.", price:7.00, image:"thumbnail.jpg", checkoutUrl:"https://verityarchitect.lemonsqueezy.com/checkout/buy/5a5ef295-17e0-48eb-9828-fbf044150fda" },
    "promo-featured":  { name:"Book Promotions — Featured", blurb:"200–300-word sponsored feature and book page.", price:12.00, image:"thumbnail.jpg", checkoutUrl:"https://verityarchitect.lemonsqueezy.com/checkout/buy/4af49b38-c317-498a-8539-0c375749041a" },
    "promo-premium":   { name:"Book Promotions — Premium", blurb:"Featured + 1 social graphic + 1 social post.", price:20.00, image:"thumbnail.jpg", checkoutUrl:"https://verityarchitect.lemonsqueezy.com/checkout/buy/fccc1b5a-ee03-45fb-91f6-add6016d72e6" },
    "promo-extended":  { name:"Book Promotions — Extended Launch", blurb:"Long feature, Q&A, 3 graphics, 2 social posts.", price:32.00, image:"thumbnail.jpg", checkoutUrl:"https://verityarchitect.lemonsqueezy.com/checkout/buy/6991fd22-ab83-485e-83f9-5b309fab4b7b" }
  }
};
