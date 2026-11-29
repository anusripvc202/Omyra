/* ==========================================================================
   OMYRA – Official Brochure Master Service Catalog
   4 Main Categories · 47 Individual Service Entries (Exact Brochure Source)
   ========================================================================== */
window.OMYRA_CATEGORIES = [
  {
    id: "salon-services",
    navLabel: "Salon Services",
    title: "Salon Services",
    shortTitle: "Salon Services",
    subtitle: "Hair, Skin & Signature Grooming",
    description: "Tailored hairstyling, nourishing scalp rituals, classic beauty care and occasion-ready styling delivered in a calm, luxury salon setting.",
    icon: "bi-scissors",
    homeImg: "assets/img/cat-salon-services.jpg?v=37",
    count: 14
  },
  {
    id: "aesthetic-clinic",
    navLabel: "Aesthetic Clinic",
    title: "Aesthetic Clinic Services",
    shortTitle: "Aesthetic Clinic",
    subtitle: "Dermatologist-Guided Skin, Hair & Body Care",
    description: "Evidence-guided clinical aesthetics combining personalised assessments, advanced devices and gentle protocols tailored to your skin and hair goals.",
    icon: "bi-stars",
    homeImg: "assets/img/cat-aesthetic-clinic.jpg?v=37",
    count: 13
  },
  {
    id: "semi-permanent-makeup",
    navLabel: "Semi-Permanent Makeup",
    title: "Semi-Permanent Makeup Centre Services",
    shortTitle: "Semi-Permanent Makeup",
    subtitle: "Precision Micropigmentation & Natural Definition",
    description: "Thoughtfully mapped brow, lip, eye and corrective micropigmentation performed with sterile single-use pigments for soft, natural-looking definition.",
    icon: "bi-brush",
    homeImg: "assets/img/cat-semi-permanent-makeup.jpg?v=37",
    count: 9
  },
  {
    id: "nail-bar",
    navLabel: "Nail Bar",
    title: "Nail Bar Services",
    shortTitle: "Nail Bar",
    subtitle: "Luxury Manicures, Extensions & Custom Nail Art",
    description: "Hygienic hand and foot care, durable gel and acrylic enhancements, restorative nail spa rituals and bespoke artistic finishes.",
    icon: "bi-gem",
    homeImg: "assets/img/cat-nail-bar.jpg?v=37",
    count: 11
  }
];

window.OMYRA_SERVICES = [
  /* ========================================================================
     CATEGORY 1: SALON SERVICES (14)
     ======================================================================== */
  {
    slug: "haircut-styling",
    category: "salon-services",
    categoryLabel: "Salon Services",
    name: "Haircut & Styling",
    shortDesc: "Precision cuts and bespoke styling tailored to your face shape, hair texture and everyday routine.",
    overview: "Our stylists begin with a personal hair and face-shape consultation before crafting a balanced cut and polished finish that grows out gracefully and feels effortless to maintain.",
    img: "assets/img/services/haircut-styling.jpg",
    sessionInfo: "Personalised consultation & finish",
    approach: "Tailored to hair texture & lifestyle",
    highlights: [
      "Detailed consultation based on hair density, texture and face shape",
      "Precision cutting techniques for manageable, natural movement",
      "Custom blowout or heat styling tailored to your preferred look",
      "Practical styling and home-maintenance tips from your stylist"
    ]
  },
  {
    slug: "hair-wash-blow-dry",
    category: "salon-services",
    categoryLabel: "Salon Services",
    name: "Hair Wash & Blow Dry",
    shortDesc: "Refreshing cleanse, nourishing conditioning and a smooth, voluminous salon blow-dry finish.",
    overview: "Enjoy a gentle, thorough hair cleanse using formulations selected for your scalp and strand type, followed by a sleek or bouncy blow-dry designed for softness and shine.",
    img: "assets/img/services/hair-wash-blow-dry.jpg",
    sessionInfo: "Cleansing & brush-styled finish",
    approach: "Gentle heat-protected styling",
    highlights: [
      "Shampoo and conditioner selected for your scalp and hair type",
      "Relaxing wash-chair cleanse to leave hair light and refreshed",
      "Heat-protectant prep prior to brush-drying for smoother strands",
      "Choice of sleek straight, soft waves or natural-volume finish"
    ]
  },
  {
    slug: "hair-colouring",
    category: "salon-services",
    categoryLabel: "Salon Services",
    name: "Hair Colouring (Global, Highlights, Balayage, Ombré)",
    shortDesc: "Custom shade matching for global colour, dimensional highlights, soft balayage and blended ombré.",
    overview: "From rich all-over coverage to sun-kissed balayage, seamless ombré and soft framing highlights, our colour specialists formulate shades that complement your undertone while respecting hair integrity.",
    img: "assets/img/services/hair-colouring.jpg",
    sessionInfo: "Shade consultation & custom application",
    approach: "Bond-conscious colour care",
    highlights: [
      "Custom tone and shade selection suited to your complexion",
      "Global coverage, classic foil highlights, balayage and ombré techniques",
      "Conditioning post-colour rinse to support softness and shine",
      "Guidance on colour-safe home cleansing and maintenance"
    ]
  },
  {
    slug: "hair-spa-deep-conditioning",
    category: "salon-services",
    categoryLabel: "Salon Services",
    name: "Hair Spa & Deep Conditioning",
    shortDesc: "Restorative moisture masks, gentle steam and massage to replenish dry, dull or frizz-prone hair.",
    overview: "Designed to revive stressed strands, our Hair Spa & Deep Conditioning ritual combines rich botanical masks, warm steam infusion and a soothing massage for smoother, softer hair.",
    img: "assets/img/services/hair-spa-deep-conditioning.jpg",
    sessionInfo: "Multi-step conditioning ritual",
    approach: "Hydration & softness focused",
    highlights: [
      "Targeted nourishing mask selected for dryness, frizz or colour-treated hair",
      "Warm mist or steam to help conditioning actives coat the hair shaft",
      "Soothing scalp massage to promote relaxation during the session",
      "Leaves strands feeling softer, smoother and easier to detangle"
    ]
  },
  {
    slug: "keratin-smoothing-rebonding",
    category: "salon-services",
    categoryLabel: "Salon Services",
    name: "Keratin, Smoothing & Rebonding",
    shortDesc: "Frizz-control and texture-refining salon treatments for sleeker, more manageable hair.",
    overview: "Following a thorough strand assessment, our stylists help you choose between gentle keratin frizz-control, soft smoothing or structured rebonding tailored to your hair condition and styling preferences.",
    img: "assets/img/services/keratin-smoothing-rebonding.jpg",
    sessionInfo: "Strand assessment & tailored smoothing",
    approach: "Texture & manageability care",
    highlights: [
      "Pre-service hair elasticity and history check before application",
      "Options ranging from natural frizz reduction to sleek smoothness",
      "Helps shorten daily blow-drying and heat-styling time",
      "Aftercare advice including sulphate-free cleansing recommendations"
    ]
  },
  {
    slug: "scalp-treatments",
    category: "salon-services",
    categoryLabel: "Salon Services",
    name: "Scalp Treatments",
    shortDesc: "Purifying and soothing salon scalp rituals to lift buildup and support a balanced scalp environment.",
    overview: "Healthy-looking hair begins with a clean, comfortable scalp. Our salon scalp treatments gently exfoliate product residue, calm dryness or excess oil and refresh the roots.",
    img: "assets/img/services/scalp-treatments.jpg",
    sessionInfo: "Cleansing, exfoliation & soothing care",
    approach: "Balanced scalp comfort",
    highlights: [
      "Gentle removal of styling buildup, excess sebum and surface flakes",
      "Formulations selected for dry, oily or sensitive scalp types",
      "Relaxing application with targeted scalp massage techniques",
      "Leaves roots feeling clean, airy and refreshed"
    ]
  },
  {
    slug: "head-massage",
    category: "salon-services",
    categoryLabel: "Salon Services",
    name: "Head Massage",
    shortDesc: "Unhurried, rhythmic oil or dry head massage to ease everyday tension and promote calm.",
    overview: "Step away from daily stress with a traditional, slow-paced head, temple and neck massage using nourishing warm oils or light botanical blends tailored to your preference.",
    img: "assets/img/services/head-massage.jpg",
    sessionInfo: "Relaxing oil or dry ritual",
    approach: "Calm & tension relief",
    highlights: [
      "Gentle, rhythmic pressure across scalp, temples, neck and shoulders",
      "Choice of warm nourishing botanical oils or oil-free massage",
      "Helps ease everyday head and neck stiffness",
      "Can be paired effortlessly with a Hair Wash & Blow Dry"
    ]
  },
  {
    slug: "facials-clean-ups",
    category: "salon-services",
    categoryLabel: "Salon Services",
    name: "Facials & Clean-ups",
    shortDesc: "Gentle salon facials and deep clean-ups to refresh tired skin and maintain a clean glow.",
    overview: "Our salon facials and clean-ups combine thorough cleansing, mild exfoliation, gentle steam, relaxing facial massage and a soothing mask suited to your skin's current needs.",
    img: "assets/img/services/facials-clean-ups.jpg",
    sessionInfo: "Cleanse, exfoliate, massage & mask",
    approach: "Customised for skin comfort",
    highlights: [
      "Thorough yet gentle surface cleansing and pore refresh",
      "Skin-type-appropriate exfoliation and soothing hydrating masks",
      "Relaxing facial massage to leave skin feeling supple and refreshed",
      "Ideal for routine monthly upkeep or pre-event prep"
    ]
  },
  {
    slug: "waxing",
    category: "salon-services",
    categoryLabel: "Salon Services",
    name: "Waxing (Full Body, Brazilian, Bikini)",
    shortDesc: "Hygienic, gentle waxing services for full body, Brazilian and bikini areas in private suites.",
    overview: "Performed in private, sanitized rooms with strict single-use hygiene practices, our waxing services use gentle skin-calming waxes and soothing post-wax lotions for smooth comfort.",
    img: "assets/img/services/waxing.jpg",
    sessionInfo: "Private suite · strict hygiene",
    approach: "Gentle skin-soothing technique",
    highlights: [
      "Full body, underarms, arms, legs, Brazilian and bikini options",
      "Single-use spatulas and clean, private treatment rooms",
      "Gentle wax formulations selected for sensitive and delicate areas",
      "Calming post-wax lotion and simple aftercare guidance"
    ]
  },
  {
    slug: "threading-eyebrow-shaping",
    category: "salon-services",
    categoryLabel: "Salon Services",
    name: "Threading & Eyebrow Shaping",
    shortDesc: "Clean, precise facial threading and natural brow shaping to frame your features softly.",
    overview: "Our aestheticians shape brows cleanly to complement your natural arch and facial proportions, offering gentle facial threading finished with a cooling soothing gel.",
    img: "assets/img/services/threading-eyebrow-shaping.jpg",
    sessionInfo: "Precision brow & facial threading",
    approach: "Natural face-framing symmetry",
    highlights: [
      "Natural eyebrow shaping tailored to your bone structure",
      "Upper lip, chin, forehead and full-face threading available",
      "Gentle technique with hygienic single-use cotton thread",
      "Soothing post-threading gel to calm freshly shaped skin"
    ]
  },
  {
    slug: "bleach-detan",
    category: "salon-services",
    categoryLabel: "Salon Services",
    name: "Bleach & Detan",
    shortDesc: "Mild tan-removal packs and gentle brightening care for face, neck, arms and body.",
    overview: "Designed to refresh sun-exposed, dull-looking skin, our Bleach & Detan services use mild, skin-conscious packs and soothing hydration to leave skin looking fresher and more even.",
    img: "assets/img/services/bleach-detan.jpg",
    sessionInfo: "Gentle pack & soothing finish",
    approach: "Skin-sensitivity checked first",
    highlights: [
      "Patch-conscious, mild detan packs for face, neck, arms and back",
      "Helps lift dullness from everyday sun exposure",
      "Finished with calming moisture and sun-protection advice",
      "Can be combined with clean-ups or grooming packages"
    ]
  },
  {
    slug: "bridal-party-makeup",
    category: "salon-services",
    categoryLabel: "Salon Services",
    name: "Bridal & Party Makeup",
    shortDesc: "Luminous, camera-ready bridal and occasion makeup tailored to your outfit, lighting and style.",
    overview: "Whether you envision a timeless bridal look or soft evening glam, our makeup artists prep the skin thoughtfully and build seamless, comfortable makeup that celebrates your natural features.",
    img: "assets/img/services/bridal-party-makeup.jpg",
    sessionInfo: "Skin prep, custom makeup & setting",
    approach: "Soft, breathable & photo-ready",
    highlights: [
      "Personalised look planning matched to outfit, jewellery and lighting",
      "Thoughtful hydrating skin preparation for a smooth base",
      "Clean, sanitised brushes and quality professional products",
      "Pre-event trial consultations available for brides"
    ]
  },
  {
    slug: "saree-draping-hairstyling",
    category: "salon-services",
    categoryLabel: "Salon Services",
    name: "Saree Draping & Hairstyling",
    shortDesc: "Neat, secure saree draping paired with classic buns, braids, soft curls or floral hairstyling.",
    overview: "Complete your festive or bridal ensemble with crisp, comfortable saree pleating and elegant hairstyling—from traditional floral buns and braids to modern soft waves.",
    img: "assets/img/services/saree-draping-hairstyling.jpg",
    sessionInfo: "Draping, pleating & occasion hair",
    approach: "Secure, comfortable all-event hold",
    highlights: [
      "Classic and contemporary saree draping styles pinned cleanly",
      "Traditional buns, braids, fresh-flower styling and modern waves",
      "Secure finishing designed for hours of comfortable wear",
      "Seamless pairing with Bridal & Party Makeup bookings"
    ]
  },
  {
    slug: "grooming-packages",
    category: "salon-services",
    categoryLabel: "Salon Services",
    name: "Grooming Packages",
    shortDesc: "Curated multi-service salon and self-care packages for pre-bridal, festive and routine upkeep.",
    overview: "Save time and enjoy a cohesive self-care experience with our curated Grooming Packages, thoughtfully combining hair, skin, waxing and nail essentials for everyday upkeep or special occasions.",
    img: "assets/img/services/grooming-packages.jpg",
    sessionInfo: "Customisable bundled sessions",
    approach: "All-in-one curated care",
    highlights: [
      "Curated combinations of hair, facial, grooming and hand/foot care",
      "Options suited for routine monthly upkeep or pre-wedding schedules",
      "Customisable around your timeline and personal preferences",
      "Guided scheduling during your initial consultation"
    ]
  },

  /* ========================================================================
     CATEGORY 2: AESTHETIC CLINIC SERVICES (13)
     ======================================================================== */
  {
    slug: "chemical-peels",
    category: "aesthetic-clinic",
    categoryLabel: "Aesthetic Clinic Services",
    name: "Chemical Peels",
    shortDesc: "Dermatologist-guided exfoliating peels tailored to support smoother texture and brighter-looking skin.",
    overview: "Performed after a clinical skin evaluation, our Chemical Peels use carefully selected acid formulations and strengths suited to your skin type to gently exfoliate dull surface buildup.",
    img: "assets/img/services/chemical-peels.jpg",
    sessionInfo: "Clinical assessment & tailored peel",
    approach: "Dermatologist-guided protocol",
    highlights: [
      "Peel type and concentration chosen after individual skin evaluation",
      "Gentle controlled exfoliation to refresh uneven texture and dullness",
      "Soothing post-peel calming care and sun-protection guidance",
      "Planned as a safe, gradual series based on skin tolerance"
    ]
  },
  {
    slug: "hydrafacial-oxy-facial",
    category: "aesthetic-clinic",
    categoryLabel: "Aesthetic Clinic Services",
    name: "HydraFacial / Oxy Facial",
    shortDesc: "Multi-step clinical cleansing, gentle extraction, oxygenation and serum hydration for refreshed skin.",
    overview: "Our HydraFacial and Oxy Facial protocols gently cleanse pores, lift surface impurities and infuse hydrating, antioxidant-rich serums to leave skin feeling clean, plump and comfortably refreshed.",
    img: "assets/img/services/hydrafacial-oxy-facial.jpg",
    sessionInfo: "Multi-step non-invasive facial",
    approach: "Deep hydration & pore care",
    highlights: [
      "Gentle cleansing, mild exfoliation and painless pore extraction",
      "Serum and oxygen-assisted hydration tailored to your skin type",
      "Comfortable experience with minimal to no social downtime",
      "Suitable for routine skin maintenance and pre-occasion glow"
    ]
  },
  {
    slug: "acne-acne-scar-treatment",
    category: "aesthetic-clinic",
    categoryLabel: "Aesthetic Clinic Services",
    name: "Acne & Acne Scar Treatment",
    shortDesc: "Structured clinical care plans addressing active breakouts, post-acne marks and uneven texture.",
    overview: "Acne and post-acne marks vary widely from person to person. Our clinical team evaluates your skin barrier, breakout pattern and scar type to recommend a tailored, step-by-step care plan.",
    img: "assets/img/services/acne-acne-scar-treatment.jpg",
    sessionInfo: "Clinical evaluation & staged plan",
    approach: "Barrier-respectful dermatology care",
    highlights: [
      "Thorough consultation to assess breakout triggers and scar patterns",
      "Tailored clinical sessions paired with supportive daily skincare guidance",
      "Focused on gentle pore care, calming inflammation and texture refinement",
      "Ongoing follow-ups to adjust your routine as skin responds"
    ]
  },
  {
    slug: "anti-aging-treatments",
    category: "aesthetic-clinic",
    categoryLabel: "Aesthetic Clinic Services",
    name: "Anti-Aging Treatments (Botox, Fillers, PRP)",
    shortDesc: "Doctor-led consultations and personalised aesthetic options including Botox, Fillers and PRP.",
    overview: "Our doctor-led anti-aging consultations take a conservative, natural-looking approach—reviewing facial proportions, skin elasticity and your personal goals before discussing options such as Botox, dermal fillers or PRP.",
    img: "assets/img/services/anti-aging-treatments.jpg",
    sessionInfo: "Doctor consultation & tailored plan",
    approach: "Subtle, balanced aesthetic care",
    highlights: [
      "Comprehensive facial assessment led by a qualified clinician",
      "Individualised discussion of Botox, dermal fillers and PRP options",
      "Conservative approach aimed at natural-looking expression and balance",
      "Clear pre-procedure and post-care guidance at every step"
    ]
  },
  {
    slug: "skin-rejuvenation-therapies",
    category: "aesthetic-clinic",
    categoryLabel: "Aesthetic Clinic Services",
    name: "Skin Rejuvenation Therapies",
    shortDesc: "Personalised clinical therapies designed to support skin vitality, tone evenness and healthy radiance.",
    overview: "Combining thorough skin analysis with gentle clinic-grade modalities, our Skin Rejuvenation Therapies are tailored to address dullness, tired-looking texture and early signs of environmental stress.",
    img: "assets/img/services/skin-rejuvenation-therapies.jpg",
    sessionInfo: "Custom clinical rejuvenation session",
    approach: "Gradual, supportive skin renewal",
    highlights: [
      "Customised selection of gentle clinic therapies after skin assessment",
      "Supports smoother texture, hydration and refreshed radiance",
      "Designed to integrate smoothly with your home skincare regimen",
      "Comfortable sessions with personalised recovery guidance"
    ]
  },
  {
    slug: "laser-hair-removal",
    category: "aesthetic-clinic",
    categoryLabel: "Aesthetic Clinic Services",
    name: "Laser Hair Removal",
    shortDesc: "Clinical laser hair reduction sessions tailored to skin tone and hair type for long-term smoothness.",
    overview: "Our clinic uses modern, comfort-focused laser technology calibrated to your individual skin phototype and hair thickness, following a structured multi-session schedule discussed during consultation.",
    img: "assets/img/services/laser-hair-removal.jpg",
    sessionInfo: "Patch test & multi-session schedule",
    approach: "Calibrated for Indian skin tones",
    highlights: [
      "Pre-treatment skin and hair assessment with test patch as needed",
      "Available for face, underarms, arms, legs, bikini and full body",
      "Cooling comfort features and hygienic clinical protocols",
      "Clear pre-session prep and sun-care aftercare instructions"
    ]
  },
  {
    slug: "pigmentation-melasma-treatment",
    category: "aesthetic-clinic",
    categoryLabel: "Aesthetic Clinic Services",
    name: "Pigmentation & Melasma Treatment",
    shortDesc: "Targeted dermatologist-guided protocols to help manage uneven tone, sun spots and melasma.",
    overview: "Uneven pigmentation and melasma require careful, patient management. Our clinicians evaluate pigment depth and lifestyle factors to craft gentle in-clinic protocols paired with sun-safe home care.",
    img: "assets/img/services/pigmentation-melasma-treatment.jpg",
    sessionInfo: "Pigment evaluation & ongoing care",
    approach: "Gentle, sun-smart clinical strategy",
    highlights: [
      "Detailed evaluation of sun spots, post-inflammatory marks and melasma",
      "Conservative in-clinic treatments selected for your skin tone",
      "Emphasis on daily broad-spectrum sun protection and gentle actives",
      "Structured follow-up reviews to monitor gradual progress"
    ]
  },
  {
    slug: "skin-tightening-rf-hifu",
    category: "aesthetic-clinic",
    categoryLabel: "Aesthetic Clinic Services",
    name: "Skin Tightening (RF, HIFU)",
    shortDesc: "Non-surgical radiofrequency (RF) and HIFU sessions designed to support firmer-looking skin contours.",
    overview: "Following a facial or neck laxity consultation, our team discusses non-invasive Radiofrequency (RF) and HIFU options tailored to support gradual skin firmness without surgical downtime.",
    img: "assets/img/services/skin-tightening-rf-hifu.jpg",
    sessionInfo: "Non-surgical RF / HIFU consultation",
    approach: "Non-invasive contouring support",
    highlights: [
      "Individual assessment to determine suitability for RF or HIFU",
      "Non-invasive energy-based sessions with minimal disruption to routine",
      "Targets areas such as jawline, cheeks, neck and brow region",
      "Clear discussion of expected timelines and maintenance care"
    ]
  },
  {
    slug: "prp-hair-skin",
    category: "aesthetic-clinic",
    categoryLabel: "Aesthetic Clinic Services",
    name: "PRP for Hair & Skin",
    shortDesc: "Autologous platelet-rich plasma (PRP) clinical sessions tailored for scalp and skin rejuvenation support.",
    overview: "Using your own processed plasma under strict sterile clinical protocols, PRP sessions are offered following doctor consultation to support scalp nourishment or overall skin vitality.",
    img: "assets/img/services/prp-hair-skin.jpg",
    sessionInfo: "Doctor-supervised sterile procedure",
    approach: "Autologous clinical protocol",
    highlights: [
      "Performed under sterile medical protocols by trained clinicians",
      "Available as tailored protocols for scalp support or skin rejuvenation",
      "Individual suitability reviewed thoroughly during medical consultation",
      "Guided post-session care and spaced follow-up scheduling"
    ]
  },
  {
    slug: "hair-fall-control-regrowth",
    category: "aesthetic-clinic",
    categoryLabel: "Aesthetic Clinic Services",
    name: "Hair Fall Control & Hair Regrowth Therapies",
    shortDesc: "Diagnostic scalp assessment and personalised clinical programs to support hair density and scalp health.",
    overview: "Hair thinning and shedding can stem from multiple factors. We start with a detailed scalp and lifestyle evaluation to design an individualised clinical care plan aimed at supporting healthier hair growth.",
    img: "assets/img/services/hair-fall-control-regrowth.jpg",
    sessionInfo: "Scalp evaluation & tailored program",
    approach: "Root-cause clinical assessment",
    highlights: [
      "Comprehensive scalp, follicle and lifestyle consultation",
      "Personalised combination of in-clinic therapies and home care",
      "Designed to support scalp circulation and follicle environment",
      "Regular progress check-ins to refine your care plan"
    ]
  },
  {
    slug: "carbon-laser-facial",
    category: "aesthetic-clinic",
    categoryLabel: "Aesthetic Clinic Services",
    name: "Carbon Laser Facial",
    shortDesc: "Activated carbon mask paired with gentle laser toning to refresh oily, congested or dull-looking skin.",
    overview: "A thin layer of medical-grade carbon lotion is applied and gently targeted with specialized laser energy to help lift surface oil and debris, leaving skin feeling cleaner and smoother.",
    img: "assets/img/services/carbon-laser-facial.jpg",
    sessionInfo: "Non-invasive laser-assisted facial",
    approach: "Pore-refining & oil-balancing care",
    highlights: [
      "Helps cleanse excess oil and refine the appearance of enlarged pores",
      "Comfortable, quick clinic session with minimal downtime",
      "Finished with soothing hydration and broad-spectrum SPF",
      "Suitability confirmed by clinician prior to treatment"
    ]
  },
  {
    slug: "body-contouring-fat-reduction",
    category: "aesthetic-clinic",
    categoryLabel: "Aesthetic Clinic Services",
    name: "Body Contouring & Fat Reduction",
    shortDesc: "Non-surgical body shaping sessions tailored to complement a healthy, active lifestyle.",
    overview: "Our non-invasive Body Contouring & Fat Reduction consultations assess targeted areas and outline comfortable, clinic-based shaping protocols designed to complement balanced nutrition and movement.",
    img: "assets/img/services/body-contouring-fat-reduction.jpg",
    sessionInfo: "Body assessment & staged sessions",
    approach: "Non-surgical silhouette support",
    highlights: [
      "Personalised area assessment and realistic goal setting",
      "Non-invasive clinic sessions with no surgical recovery time",
      "Can target areas such as abdomen, flanks, arms or thighs",
      "Paired with supportive wellness and lifestyle guidance"
    ]
  },
  {
    slug: "iv-glutathione-vitamin-therapy",
    category: "aesthetic-clinic",
    categoryLabel: "Aesthetic Clinic Services",
    name: "IV Glutathione & Vitamin Therapy",
    shortDesc: "Doctor-screened intravenous hydration, antioxidant and vitamin wellness infusions in a calm clinic lounge.",
    overview: "Administered only after a medical screening and doctor consultation, our IV Glutathione & Vitamin Therapy sessions are tailored to support hydration and antioxidant wellness in a relaxing clinical setting.",
    img: "assets/img/services/iv-glutathione-vitamin-therapy.jpg",
    sessionInfo: "Medical screening & supervised drip",
    approach: "Clinician-monitored wellness care",
    highlights: [
      "Pre-infusion health screening and doctor consultation required",
      "Sterile, clinician-supervised administration in a calm private chair",
      "Tailored vitamin and antioxidant formulations based on wellness goals",
      "Clear hydration and follow-up guidance provided"
    ]
  },

  /* ========================================================================
     CATEGORY 3: SEMI-PERMANENT MAKEUP CENTRE SERVICES (9)
     ======================================================================== */
  {
    slug: "microblading-eyebrows",
    category: "semi-permanent-makeup",
    categoryLabel: "Semi-Permanent Makeup Centre",
    name: "Microblading for Eyebrows",
    shortDesc: "Fine, hair-like pigment strokes mapped to your natural brow arch for soft, fuller-looking eyebrows.",
    overview: "Using careful facial symmetry mapping and shade matching, Microblading places delicate hair-like strokes to gently enhance sparse areas while maintaining a soft, natural brow appearance.",
    img: "assets/img/services/microblading-eyebrows.jpg",
    sessionInfo: "Brow mapping & precision session",
    approach: "Sterile single-use pigments",
    highlights: [
      "Custom brow mapping approved by you before pigment application",
      "Shade matched carefully to your natural brow hair and undertone",
      "Sterile, single-use micro-tools and comfort-focused numbing prep",
      "Detailed healing and aftercare instructions provided"
    ]
  },
  {
    slug: "ombre-powder-brows",
    category: "semi-permanent-makeup",
    categoryLabel: "Semi-Permanent Makeup Centre",
    name: "Ombre Brows / Powder Brows",
    shortDesc: "Soft, misty gradient brow shading for a gently filled, powder-makeup finish suited to many skin types.",
    overview: "Ombre and Powder Brows create a smooth gradient—lighter and airy at the front of the brow, softly deepening toward the tail—for a neat, polished finish that heals softly.",
    img: "assets/img/services/ombre-powder-brows.jpg",
    sessionInfo: "Custom mapping & gradient shading",
    approach: "Soft powdered definition",
    highlights: [
      "Soft shaded finish ranging from subtle tint to defined makeup look",
      "Often well suited for combination or oilier skin types",
      "Careful symmetry mapping and custom pigment blending",
      "Guided post-session healing and touch-up planning"
    ]
  },
  {
    slug: "lip-blush-pigmentation",
    category: "semi-permanent-makeup",
    categoryLabel: "Semi-Permanent Makeup Centre",
    name: "Lip Blush / Lip Pigmentation Correction",
    shortDesc: "Sheer, natural-looking lip tinting and gentle tone-balancing for uneven or darkened lip tones.",
    overview: "Lip Blush softly enhances lip symmetry and colour with a sheer tint, while Lip Pigmentation Correction uses thoughtful colour theory to gently balance uneven or darker lip tones over staged sessions.",
    img: "assets/img/services/lip-blush-pigmentation.jpg",
    sessionInfo: "Shade consultation & gentle tinting",
    approach: "Custom tone-neutralising artistry",
    highlights: [
      "Personalised shade selection from soft nude-pink to warm rose",
      "Staged neutralisation approach for darker or uneven lip tones",
      "Enhances natural lip border definition without a harsh outline",
      "Soothing balm and complete lip-healing aftercare kit guidance"
    ]
  },
  {
    slug: "eyeliner-tattoo",
    category: "semi-permanent-makeup",
    categoryLabel: "Semi-Permanent Makeup Centre",
    name: "Eyeliner Tattoo (Upper, Lower, Winged)",
    shortDesc: "Subtle lash-line enhancement or classic upper, lower and softly winged semi-permanent eyeliner.",
    overview: "Designed around your natural eye shape, our Eyeliner Tattoo options range from an ultra-subtle lash-line enhancement to defined upper, lower or gently winged eyeliner for smudge-free definition.",
    img: "assets/img/services/eyeliner-tattoo.jpg",
    sessionInfo: "Eye-shape design & precision lining",
    approach: "Eye-safe sterile technique",
    highlights: [
      "Choice of natural lash-line fill, upper, lower or soft winged styles",
      "Pre-drawn shape previewed and approved before application",
      "Gentle topical comfort prep and strict eye-area hygiene",
      "Clear post-procedure eye-care guidelines"
    ]
  },
  {
    slug: "scalp-micropigmentation",
    category: "semi-permanent-makeup",
    categoryLabel: "Semi-Permanent Makeup Centre",
    name: "Scalp Micropigmentation",
    shortDesc: "Micro-stippled pigment impressions designed to create the visual appearance of denser hairlines and parting.",
    overview: "Scalp Micropigmentation uses ultra-fine, follicle-mimicking pigment dots matched to your natural hair shade to visually soften sparse parting lines, thinning areas or scalp visibility.",
    img: "assets/img/services/scalp-micropigmentation.jpg",
    sessionInfo: "Hairline mapping & staged sessions",
    approach: "Natural follicle-dot realism",
    highlights: [
      "Custom pigment tone matched to your natural hair and scalp undertone",
      "Gradual layered sessions for soft, realistic density appearance",
      "Suitable for refining parting lines, crown thinning or hairline framing",
      "Individual consultation and scalp care guidance"
    ]
  },
  {
    slug: "areola-pigmentation",
    category: "semi-permanent-makeup",
    categoryLabel: "Semi-Permanent Makeup Centre",
    name: "Areola Pigmentation",
    shortDesc: "Compassionate, private restorative micropigmentation focused on natural-looking colour and symmetry.",
    overview: "Offered in complete privacy with sensitivity and care, Areola Pigmentation uses natural skin-toned pigment blending to gently restore colour harmony and balanced visual symmetry following medical consultation.",
    img: "assets/img/services/areola-pigmentation.jpg",
    sessionInfo: "Private consultation & restorative care",
    approach: "Discreet, compassionate artistry",
    highlights: [
      "Private, unhurried 1-on-1 consultation in a discreet clinical suite",
      "Custom multi-tone pigment blending for natural-looking shading",
      "Strict medical-grade sterility and single-use cartridges",
      "Thoughtful aftercare support and follow-up review"
    ]
  },
  {
    slug: "beauty-spot-mole-creation",
    category: "semi-permanent-makeup",
    categoryLabel: "Semi-Permanent Makeup Centre",
    name: "Beauty Spot / Mole Creation",
    shortDesc: "Delicate, natural-toned semi-permanent beauty mark placement customised to flatter your features.",
    overview: "A quick, subtle semi-permanent accent: our specialist maps your preferred placement and blends a soft brown pigment matched to your natural skin undertone for an understated beauty spot.",
    img: "assets/img/services/beauty-spot-mole-creation.jpg",
    sessionInfo: "Placement preview & quick session",
    approach: "Natural undertone pigment match",
    highlights: [
      "Placement previewed visually before application",
      "Soft, natural brown tone blended for your complexion",
      "Quick, gentle session with sterile single-use tools",
      "Simple healing aftercare instructions included"
    ]
  },
  {
    slug: "camouflage-for-scars",
    category: "semi-permanent-makeup",
    categoryLabel: "Semi-Permanent Makeup Centre",
    name: "Camouflage for Scars",
    shortDesc: "Skin-tone-matched paramedical micropigmentation to help visually soften matured, lighter scars.",
    overview: "Following evaluation to ensure the scar is fully matured and suitable, our specialist custom-blends skin-matched pigments to gently reduce visual contrast between the scar and surrounding skin.",
    img: "assets/img/services/camouflage-for-scars.jpg",
    sessionInfo: "Scar maturity review & colour match",
    approach: "Custom skin-tone blending",
    highlights: [
      "Consultation to verify scar maturity and treatment suitability",
      "Bespoke pigment mixing calibrated to surrounding skin tone",
      "Layered, conservative sessions for natural-looking blending",
      "Complete healing and sun-protection guidance"
    ]
  },
  {
    slug: "touch-up-correction-sessions",
    category: "semi-permanent-makeup",
    categoryLabel: "Semi-Permanent Makeup Centre",
    name: "Touch-up & Correction Sessions",
    shortDesc: "Scheduled colour boosts, perfecting touch-ups and gentle tone or shape corrections for existing SPMU.",
    overview: "Keep your brows, lips or eyeliner looking fresh and balanced with routine colour-boost touch-ups, or consult our artists regarding thoughtful tone and shape refinement for previously healed work.",
    img: "assets/img/services/touch-up-correction-sessions.jpg",
    sessionInfo: "Healed-work assessment & refresh",
    approach: "Precision colour & shape balance",
    highlights: [
      "Perfecting follow-up sessions after initial healing is complete",
      "Annual colour-refresh visits to maintain soft definition",
      "Assessment and colour-correction planning for faded or uneven work",
      "Honest consultation on what can be safely refined"
    ]
  },

  /* ========================================================================
     CATEGORY 4: NAIL BAR SERVICES (11)
     ======================================================================== */
  {
    slug: "manicure-pedicure",
    category: "nail-bar",
    categoryLabel: "Nail Bar Services",
    name: "Manicure & Pedicure",
    shortDesc: "Classic and luxury hand and foot grooming with soaking, shaping, exfoliation, massage and polish.",
    overview: "Unwind in our serene Nail Bar with thorough nail shaping, gentle cuticle tidy, soothing exfoliation, moisturising hand or foot massage and your choice of classic polish or natural buff.",
    img: "assets/img/services/manicure-pedicure.jpg",
    sessionInfo: "Full hand & foot grooming ritual",
    approach: "Sanitised tools & relaxing care",
    highlights: [
      "Warm aromatic soak, gentle exfoliation and nail shaping",
      "Careful cuticle grooming and moisturising massage",
      "Wide palette of neutral, classic and seasonal polish shades",
      "Hospital-grade tool sanitisation between every guest"
    ]
  },
  {
    slug: "gel-nails",
    category: "nail-bar",
    categoryLabel: "Nail Bar Services",
    name: "Gel Nails",
    shortDesc: "High-gloss, chip-resistant LED-cured gel polish applied cleanly over natural nails for lasting shine.",
    overview: "Enjoy mirror-like gloss and instant dry time with our Gel Nails service—featuring careful natural-nail prep, thin even colour coats and durable LED curing for neat everyday wear.",
    img: "assets/img/services/gel-nails.jpg",
    sessionInfo: "Prep, gel colour & LED cure",
    approach: "Long-wearing glossy finish",
    highlights: [
      "Clean nail prep and cuticle tidy for smooth colour adhesion",
      "Curated range of earth-tone nudes, pastels and bold classics",
      "Instant LED cure with high-shine, smudge-free finish",
      "Gentle removal guidance to keep natural nails healthy"
    ]
  },
  {
    slug: "acrylic-nails",
    category: "nail-bar",
    categoryLabel: "Nail Bar Services",
    name: "Acrylic Nails",
    shortDesc: "Durable, sculpted acrylic overlays and enhancements shaped cleanly to your preferred length and silhouette.",
    overview: "For guests seeking added strength and structured shape, our technicians sculpt balanced, comfortable Acrylic Nails in almond, coffin, square or soft oval silhouettes finished with your chosen colour.",
    img: "assets/img/services/acrylic-nails.jpg",
    sessionInfo: "Custom sculpting & colour finish",
    approach: "Balanced structure & durability",
    highlights: [
      "Tailored shape options: almond, oval, square, squoval or coffin",
      "Smooth apex shaping for durable, natural-feeling comfort",
      "Finished with glossy gel colour or minimalist neutral tones",
      "Scheduled infills available to keep growth neat"
    ]
  },
  {
    slug: "nail-extensions",
    category: "nail-bar",
    categoryLabel: "Nail Bar Services",
    name: "Nail Extensions",
    shortDesc: "Custom-fitted soft-gel, builder-gel or sculpted extensions for elegant length and seamless natural balance.",
    overview: "Achieve graceful, uniform nail length tailored to your hands. Our nail artists help you pick the right extension method and length for everyday comfort, bridal events or festive styling.",
    img: "assets/img/services/nail-extensions.jpg",
    sessionInfo: "Custom length & silhouette fitting",
    approach: "Lightweight, seamless finish",
    highlights: [
      "Soft-gel, builder-gel and sculpted extension options available",
      "Length and shape customised to suit your hand proportions",
      "Smooth cuticle blending for an effortless, clean look",
      "Ready to pair with French tips, chrome or custom nail art"
    ]
  },
  {
    slug: "nail-art-custom-designs",
    category: "nail-bar",
    categoryLabel: "Nail Bar Services",
    name: "Nail Art & Custom Designs",
    shortDesc: "Hand-painted minimal accents, floral motifs, bridal embellishments and bespoke nail art creations.",
    overview: "Bring your inspiration or collaborate with our nail artists for delicate minimalist lines, botanical accents, pearl or foil details and bridal nail art crafted cleanly on natural nails or extensions.",
    img: "assets/img/services/nail-art-custom-designs.jpg",
    sessionInfo: "Bespoke hand-painted artistry",
    approach: "Minimalist to bridal-ready styles",
    highlights: [
      "Fine hand-painted motifs, subtle swirls, florals and geometric accents",
      "Custom bridal and festive sets matched to your outfit palette",
      "Sealed cleanly with durable high-gloss or velvety matte top coat",
      "Available on natural gel nails or nail extensions"
    ]
  },
  {
    slug: "french-tips",
    category: "nail-bar",
    categoryLabel: "Nail Bar Services",
    name: "French Tips",
    shortDesc: "Timeless sheer-nude base with crisp classic white, micro-French or soft pastel tip lines.",
    overview: "Clean, effortless and universally flattering—choose a traditional crisp white French manicure, ultra-fine micro-French tips or a soft tinted twist over natural nails or extensions.",
    img: "assets/img/services/french-tips.jpg",
    sessionInfo: "Sheer base & crisp smile-line",
    approach: "Timeless, clean elegance",
    highlights: [
      "Flattering sheer nude or soft blush base matched to your skin tone",
      "Classic white, micro-French, double-line or coloured tip variations",
      "Hand-painted cleanly for symmetrical smile lines across every nail",
      "Available in classic polish, gel or over extensions"
    ]
  },
  {
    slug: "nail-repair-strengthening",
    category: "nail-bar",
    categoryLabel: "Nail Bar Services",
    name: "Nail Repair & Strengthening",
    shortDesc: "Targeted repair for split or broken nails plus supportive builder-base overlays for fragile natural nails.",
    overview: "Whether you need a single broken nail mended cleanly or gentle strengthening support for thin, peeling natural nails, our Nail Repair & Strengthening service helps restore neat uniformity.",
    img: "assets/img/services/nail-repair-strengthening.jpg",
    sessionInfo: "Individual fix or strengthening overlay",
    approach: "Natural-nail health first",
    highlights: [
      "Clean single-nail silk wrap, gel or extension repair for breaks",
      "Supportive builder-base strengthening overlays for thin or peeling nails",
      "Gentle filing without over-buffing the natural nail plate",
      "Nourishing cuticle and nail-care advice for stronger growth"
    ]
  },
  {
    slug: "cuticle-care",
    category: "nail-bar",
    categoryLabel: "Nail Bar Services",
    name: "Cuticle Care",
    shortDesc: "Gentle cuticle softening, tidy grooming and botanical oil nourishment for clean, healthy-looking nail beds.",
    overview: "Keep nail beds neat and comfortable with focused Cuticle Care—softening dry skin, gently removing loose hangnails and sealing moisture with vitamin-rich botanical cuticle oils.",
    img: "assets/img/services/cuticle-care.jpg",
    sessionInfo: "Gentle tidy & oil nourishment",
    approach: "Clean, healthy nail-bed upkeep",
    highlights: [
      "Warm softening soak and careful, gentle cuticle grooming",
      "Clean removal of dry hangnails without irritation",
      "Vitamin-E and botanical oil infusion for supple nail folds",
      "Ideal as a standalone refresh or add-on to any nail service"
    ]
  },
  {
    slug: "nail-spa-treatments",
    category: "nail-bar",
    categoryLabel: "Nail Bar Services",
    name: "Nail Spa Treatments",
    shortDesc: "Indulgent exfoliating scrubs, warm paraffin or hydrating masks and relaxing massage for hands and feet.",
    overview: "Elevate routine grooming into a calming wellness ritual. Our Nail Spa Treatments pair aromatic soaks, botanical exfoliation, rich hydrating wraps and unhurried massage for silky-soft hands and feet.",
    img: "assets/img/services/nail-spa-treatments.jpg",
    sessionInfo: "Spa soak, mask & restorative massage",
    approach: "Deep moisture & relaxation",
    highlights: [
      "Botanical soak and gentle sugar or salt exfoliation",
      "Deep-hydrating hand and foot mask with warm towel wrap",
      "Relaxing reflex-inspired forearm, hand, calf and foot massage",
      "Leaves dry skin noticeably softer and deeply comforted"
    ]
  },
  {
    slug: "chrome-cat-eye-glitter-marble",
    category: "nail-bar",
    categoryLabel: "Nail Bar Services",
    name: "Chrome, Cat Eye, Glitter, Marble Finishes",
    shortDesc: "Editorial glazed-chrome shimmer, magnetic velvet cat-eye, fine glitter fades and soft stone marble finishes.",
    overview: "Give your manicure a modern luxury twist with pearlescent glazed chrome, dimensional magnetic cat-eye shine, delicate shimmer ombre or organic hand-swirled stone marble nail finishes.",
    img: "assets/img/services/chrome-cat-eye-glitter-marble.jpg",
    sessionInfo: "Special-effect gel & art finishes",
    approach: "High-fashion luminous textures",
    highlights: [
      "Glazed pearl, champagne and mirror-chrome finishes",
      "Dimensional velvet magnetic cat-eye effects in soft or deep tones",
      "Fine glitter gradients and hand-swirled marble accents",
      "Sealed smoothly for lasting luminous sheen"
    ]
  },
  {
    slug: "nail-removal-refilling",
    category: "nail-bar",
    categoryLabel: "Nail Bar Services",
    name: "Nail Removal & Refilling",
    shortDesc: "Safe, damage-conscious gel/extension removal and seamless growth infills to keep nails looking fresh.",
    overview: "Protect your natural nails with proper salon soak-off removal or keep your acrylic and gel extensions looking freshly done with neat growth refilling, reshaping and a fresh colour coat.",
    img: "assets/img/services/nail-removal-refilling.jpg",
    sessionInfo: "Gentle soak-off or seamless infill",
    approach: "Safe natural-nail preservation",
    highlights: [
      "Gentle, patient soak-off and e-file removal without peeling or forcing",
      "Seamless 2–3 week growth refilling and structure rebalancing",
      "Followed by soothing cuticle oil and strengthening buff if removing",
      "Option to refresh into a brand-new colour or nail finish"
    ]
  }
];

/* ==========================================================================
   GROUP 5 – YONIVEDA & GARBHA SANSKAR (Client-Approved PDF Master Catalogue)
   Source PDF 1: GARBHA SANSKAR (13 pages)
   Source PDF 2: YONIVEDA – Holistic Feminine Wellness (17 pages)
   NOTE: Kept strictly separate from the 47 official brochure services above
   so all 47 brochure entries remain completely unchanged.
   ========================================================================== */
window.OMYRA_GROUP5 = {
  id: "yoniveda-garbha-sanskar",
  title: "YONIVEDA & GARBHA SANSKAR",
  brandTitle: "YONIVEDA – Holistic Feminine Wellness",
  tagline: "Honouring Womanhood. Nurturing Life. Embracing Wellness.",
  secondaryTagline: "THE WISDOM OF WOMANHOOD",
  positioning: "YONIVEDA is positioned as a comprehensive women's wellness brand integrating reproductive health education, holistic nutrition, fertility wellness, Garbha Sanskar and emotional well-being.",
  philosophy: "We believe that every woman deserves to experience motherhood with knowledge, confidence, dignity and emotional strength.",
  commitment: "At YONIVEDA, we honour the uniqueness of every woman and every pregnancy. Our mission is to create a compassionate and supportive environment where women feel informed, empowered and nurtured throughout their motherhood journey.",
  disclaimerPdf1: "Medical Disclaimer: This programme is intended for prenatal wellness and educational purposes. All pregnancy-related exercises, nutritional interventions and health practices should be undertaken in consultation with a qualified healthcare professional.",
  disclaimerPdf2: "YONIVEDA Garbha Sanskar is a complementary prenatal wellness programme and does not replace obstetric care. Physical activities and nutritional interventions require appropriate medical guidance. The programme does not guarantee conception, pregnancy outcomes or enhanced foetal intelligence.",
  dimensions: [
    { name: "Physical Wellness", desc: "Supporting a healthy and active pregnancy.", icon: "bi-activity" },
    { name: "Nutritional Wellness", desc: "Nourishing the mother and supporting foetal development.", icon: "bi-cup-hot" },
    { name: "Emotional Wellness", desc: "Cultivating emotional balance and resilience.", icon: "bi-heart" },
    { name: "Mental Wellness", desc: "Encouraging mindfulness, relaxation and positive thinking.", icon: "bi-sun" },
    { name: "Spiritual Wellness", desc: "Promoting inner peace and meaningful connection in accordance with individual beliefs.", icon: "bi-flower1" }
  ],
  phases: [
    { num: "Phase 1", name: "Prepare", stage: "Preconception Wellness", desc: "Prepare your body and mind for the journey towards motherhood." },
    { num: "Phase 2", name: "Nurture", stage: "First Trimester", desc: "Focus on nourishment, rest, emotional adjustment and healthy pregnancy habits." },
    { num: "Phase 3", name: "Connect", stage: "Second Trimester", desc: "Strengthen mother–baby bonding through mindful activities, nutrition and appropriate physical movement." },
    { num: "Phase 4", name: "Empower", stage: "Third Trimester", desc: "Prepare physically and emotionally for childbirth and the responsibilities of motherhood." },
    { num: "Phase 5", name: "Restore", stage: "Postpartum Wellness", desc: "Support maternal recovery, emotional balance and the transition into parenthood." }
  ],
  trimesters: [
    {
      title: "First Trimester – Foundation and Care",
      weeks: "Weeks 1–13",
      items: [
        "Early pregnancy nutrition and lifestyle guidance",
        "Emotional adjustment and relaxation",
        "Healthy sleep practices",
        "Pregnancy-related discomfort management education",
        "Gentle mother–baby connection"
      ]
    },
    {
      title: "Second Trimester – Connection and Growth",
      weeks: "Weeks 14–27",
      items: [
        "Balanced nutrition and healthy movement",
        "Prenatal yoga, where medically appropriate",
        "Music, storytelling and bonding activities",
        "Emotional wellness and mindfulness",
        "Foetal development awareness"
      ]
    },
    {
      title: "Third Trimester – Preparation and Confidence",
      weeks: "Week 28 onwards",
      items: [
        "Childbirth preparation",
        "Relaxation and breathing techniques",
        "Managing childbirth-related fears",
        "Breastfeeding and newborn care education",
        "Postpartum recovery preparation"
      ]
    }
  ],
  subcategories: [
    {
      id: "yoniveda",
      name: "YONIVEDA",
      tag: "Holistic Feminine Wellness",
      detailUrl: "treatments/yoniveda-garbha-sanskar/yoniveda.html",
      consultationSlug: "yoniveda",
      img: "assets/img/services/yoniveda-wellness.jpg",
      secondaryImg: "assets/img/services/yoniveda-sanctuary.jpg",
      shortDesc: "Honouring Womanhood. Nurturing Life. Embracing Wellness. A comprehensive women's wellness brand integrating reproductive health education, holistic nutrition, fertility wellness, Garbha Sanskar and emotional well-being.",
      /* All 8 YONIVEDA Website Categories exactly as listed in PDF 2 (pp. 14–15) */
      services: [
        {
          slug: "fertility-wellness",
          category: "yoniveda-garbha-sanskar",
          subcategory: "yoniveda",
          categoryLabel: "YONIVEDA – Holistic Feminine Wellness",
          parentUrl: "treatments/yoniveda-garbha-sanskar/yoniveda.html",
          name: "Fertility Wellness",
          shortDesc: "Preconception and reproductive health guidance supporting readiness for motherhood.",
          overview: "Fertility Wellness under YONIVEDA focuses on preconception and reproductive health. Related educational areas noted in YONIVEDA's Preconception Care pillar include fertility wellness education, reproductive health awareness, preconception nutritional guidance, healthy lifestyle modifications and emotional preparation for parenthood.",
          img: "assets/img/services/g5-cat-fertility.jpg",
          sessionInfo: "Preconception & reproductive health",
          approach: "Consultation-led wellness education",
          highlights: [
            "Fertility wellness education",
            "Reproductive health awareness",
            "Preconception nutritional guidance",
            "Healthy lifestyle modifications",
            "Emotional preparation for parenthood"
          ],
          disclaimer: "YONIVEDA wellness programmes are complementary educational and lifestyle offerings and do not replace medical care or guarantee conception."
        },
        {
          slug: "hormonal-wellness",
          category: "yoniveda-garbha-sanskar",
          subcategory: "yoniveda",
          categoryLabel: "YONIVEDA – Holistic Feminine Wellness",
          parentUrl: "treatments/yoniveda-garbha-sanskar/yoniveda.html",
          name: "Hormonal Wellness",
          shortDesc: "Focused on PCOS, menstrual and hormonal health through personalised women's wellness guidance.",
          overview: "Hormonal Wellness is a dedicated YONIVEDA category focused on PCOS, menstrual and hormonal health. Individual session offerings under this category are shared during a personal consultation and will be expanded here as additional client-approved programme listings are published.",
          img: "assets/img/services/g5-cat-hormonal.jpg",
          sessionInfo: "PCOS, menstrual & hormonal health",
          approach: "Personalised consultation guidance",
          highlights: [
            "Focus area: PCOS, menstrual and hormonal health",
            "Confidential 1-on-1 wellness consultation at OMYRA",
            "Complementary lifestyle and wellness education aligned with medical care"
          ],
          disclaimer: "Hormonal wellness education is complementary and does not replace evaluation or prescribed treatment by a qualified physician or gynaecologist."
        },
        {
          slug: "aahara",
          category: "yoniveda-garbha-sanskar",
          subcategory: "yoniveda",
          categoryLabel: "YONIVEDA – Holistic Feminine Wellness",
          parentUrl: "treatments/yoniveda-garbha-sanskar/yoniveda.html",
          name: "Aahara",
          shortDesc: "Therapeutic nutrition and lifestyle education designed to nourish women across life stages.",
          overview: "Aahara is YONIVEDA's dedicated category for therapeutic nutrition and lifestyle education. For expectant mothers, maternal nutrition is further structured under Garbha Aahara (trimester-specific nutritional guidance, balanced meal planning, essential micronutrient awareness and healthy weight management during pregnancy). General Aahara plans are discussed individually during consultation.",
          img: "assets/img/services/g5-cat-aahara.jpg",
          sessionInfo: "Therapeutic nutrition & lifestyle education",
          approach: "Balanced, personalised nutrition guidance",
          highlights: [
            "Focus area: Therapeutic nutrition and lifestyle education",
            "Personalised nutritional guidance tailored to individual goals",
            "Connects with Garbha Aahara for pregnancy-specific maternal nutrition"
          ],
          disclaimer: "Nutritional guidance is for wellness and educational purposes; medical dietary requirements should be reviewed with a qualified healthcare professional."
        },
        {
          slug: "matrutva",
          category: "yoniveda-garbha-sanskar",
          subcategory: "yoniveda",
          categoryLabel: "YONIVEDA – Holistic Feminine Wellness",
          parentUrl: "treatments/yoniveda-garbha-sanskar/yoniveda.html",
          name: "Matrutva",
          shortDesc: "Pregnancy and postpartum wellness supporting maternal recovery, lactation awareness and motherhood.",
          overview: "Matrutva encompasses pregnancy and postpartum wellness within YONIVEDA. As a core pillar of the programme (Matrutva – Postpartum Wellness), it supports maternal recovery, emotional balance and the transition into parenthood after childbirth.",
          img: "assets/img/services/g5-cat-matrutva.jpg",
          sessionInfo: "Pregnancy & postpartum wellness",
          approach: "Compassionate maternal care & recovery education",
          highlights: [
            "Postpartum nutritional guidance",
            "Maternal recovery education",
            "Lactation awareness",
            "Emotional well-being",
            "Transition into motherhood"
          ],
          disclaimer: "Matrutva wellness education is complementary and does not replace obstetric or postnatal medical follow-up."
        },
        {
          slug: "manoveda",
          category: "yoniveda-garbha-sanskar",
          subcategory: "yoniveda",
          categoryLabel: "YONIVEDA – Holistic Feminine Wellness",
          parentUrl: "treatments/yoniveda-garbha-sanskar/yoniveda.html",
          name: "ManoVeda",
          shortDesc: "Emotional and mental wellness focused on calm, resilience and mindful living.",
          overview: "ManoVeda is YONIVEDA's dedicated category for emotional and mental wellness. Individual standalone offerings under ManoVeda are discussed during a private consultation and will be added here as client-approved listings are published. Prenatal meditation, mindfulness and emotional wellness practices are also integrated across our Garbha Sanskar programme.",
          img: "assets/img/services/g5-cat-manoveda.jpg",
          sessionInfo: "Emotional & mental wellness",
          approach: "Calm, private consultation-led support",
          highlights: [
            "Focus area: Emotional and mental wellness",
            "Supportive, private women-centred environment at OMYRA",
            "Connects with Garbha Dhyana and prenatal emotional wellness programmes"
          ],
          disclaimer: "Wellness and mindfulness support does not replace clinical psychiatric or psychological medical care."
        },
        {
          slug: "yoni-care",
          category: "yoniveda-garbha-sanskar",
          subcategory: "yoniveda",
          categoryLabel: "YONIVEDA – Holistic Feminine Wellness",
          parentUrl: "treatments/yoniveda-garbha-sanskar/yoniveda.html",
          name: "Yoni Care",
          shortDesc: "Intimate health and hygiene education delivered respectfully in an exclusively women-only space.",
          overview: "Yoni Care is a dedicated YONIVEDA category focused on intimate health and hygiene education. Individual sessions and educational guidance are shared confidentially during a personal consultation and updated as client-approved listings are supplied.",
          img: "assets/img/services/g5-cat-yonicare.jpg",
          sessionInfo: "Intimate health & hygiene education",
          approach: "Confidential, dignified women's education",
          highlights: [
            "Focus area: Intimate health and hygiene education",
            "Delivered exclusively for women in a private, respectful setting",
            "Personalised guidance available through private consultation"
          ],
          disclaimer: "Intimate health education is informational and does not replace medical gynaecological diagnosis or treatment."
        },
        {
          slug: "menopause-wellness",
          category: "yoniveda-garbha-sanskar",
          subcategory: "yoniveda",
          categoryLabel: "YONIVEDA – Holistic Feminine Wellness",
          parentUrl: "treatments/yoniveda-garbha-sanskar/yoniveda.html",
          name: "Menopause Wellness",
          shortDesc: "Healthy ageing and hormonal transition support designed for grace, comfort and well-being.",
          overview: "Menopause Wellness is a dedicated YONIVEDA category focused on healthy ageing and hormonal transition. Individual programme offerings are discussed during a private consultation and will appear here as client-approved details are published.",
          img: "assets/img/services/g5-cat-menopause.jpg",
          sessionInfo: "Healthy ageing & hormonal transition",
          approach: "Supportive, personalised transition guidance",
          highlights: [
            "Focus area: Healthy ageing and hormonal transition",
            "Unhurried 1-on-1 wellness consultations exclusively for women",
            "Complementary lifestyle and well-being support"
          ],
          disclaimer: "Menopause wellness education is complementary and should be paired with routine medical guidance from your healthcare provider."
        },
        {
          slug: "yoniveda-consultations",
          category: "yoniveda-garbha-sanskar",
          subcategory: "yoniveda",
          categoryLabel: "YONIVEDA – Holistic Feminine Wellness",
          parentUrl: "treatments/yoniveda-garbha-sanskar/yoniveda.html",
          name: "Consultations",
          shortDesc: "Personalised wellness guidance tailored to your stage of womanhood, pregnancy or life transition.",
          overview: "Consultations under YONIVEDA provide personalised wellness guidance in a warm, confidential women-only sanctuary in Gachibowli, Hyderabad. Whether you are preparing for conception, navigating pregnancy, recovering postpartum or seeking holistic feminine wellness education, your journey begins with an unhurried conversation.",
          img: "assets/img/services/g5-cat-consult.jpg",
          sessionInfo: "Personalised 1-on-1 wellness guidance",
          approach: "Private, woman-centred consultation",
          highlights: [
            "Focus area: Personalised wellness guidance",
            "Tailored overview of YONIVEDA and Garbha Sanskar programmes",
            "Respectful of individual beliefs, health status and cultural preferences"
          ],
          disclaimer: "YONIVEDA consultations provide complementary wellness guidance and do not replace medical consultations or obstetric care."
        }
      ]
    },
    {
      id: "garbha-sanskar",
      name: "GARBHA SANSKAR",
      tag: "Nurturing Life Before Birth",
      detailUrl: "treatments/yoniveda-garbha-sanskar/garbha-sanskar.html",
      consultationSlug: "garbha-sanskar",
      img: "assets/img/services/garbha-sanskar-prenatal.jpg",
      secondaryImg: "assets/img/services/garbha-sanskar-care.jpg",
      shortDesc: "A holistic prenatal wellness programme bringing together traditional Indian wisdom and evidence-informed maternal care across all 11 components and 8 named YONIVEDA pillars.",
      /* All 11 Garbha Sanskar Components (PDF 1) mapped cleanly with all 8 Named YONIVEDA Pillars (PDF 2) */
      services: [
        {
          slug: "preconception-wellness",
          category: "yoniveda-garbha-sanskar",
          subcategory: "garbha-sanskar",
          categoryLabel: "GARBHA SANSKAR",
          pillarName: "Preconception Care – Preparing for Life",
          parentUrl: "treatments/yoniveda-garbha-sanskar/garbha-sanskar.html",
          name: "Preconception Wellness (Preconception Care – Preparing for Life)",
          shortDesc: "Prepare your body and mind for pregnancy through healthy lifestyle practices, nutritional guidance, emotional readiness and reproductive health awareness.",
          overview: "Prepare your body and mind for pregnancy through healthy lifestyle practices, nutritional guidance, emotional readiness and reproductive health awareness. Within YONIVEDA (Phase 1: Prepare), Preconception Care – Preparing for Life supports women and couples planning to conceive with responsible fertility wellness education.",
          img: "assets/img/services/g5-preconception.jpg",
          sessionInfo: "Phase 1: Prepare · Preconception",
          approach: "Traditional wisdom + evidence-informed education",
          highlights: [
            "Preconception nutritional guidance",
            "Reproductive health awareness",
            "Healthy lifestyle modifications and practices",
            "Emotional readiness and preparation for parenthood",
            "Fertility wellness education"
          ],
          disclaimer: "YONIVEDA Garbha Sanskar is a complementary prenatal wellness programme and does not replace obstetric care or guarantee conception."
        },
        {
          slug: "garbha-aahara-prenatal-nutrition",
          category: "yoniveda-garbha-sanskar",
          subcategory: "garbha-sanskar",
          categoryLabel: "GARBHA SANSKAR",
          pillarName: "Garbha Aahara – Maternal Nutrition",
          parentUrl: "treatments/yoniveda-garbha-sanskar/garbha-sanskar.html",
          name: "Prenatal Nutrition (Garbha Aahara – Maternal Nutrition)",
          shortDesc: "Understand the nutritional requirements of each trimester and adopt healthy eating habits that support maternal health and foetal development.",
          overview: "Understand the nutritional requirements of each trimester and adopt healthy eating habits that support maternal health and foetal development. Through Garbha Aahara – Maternal Nutrition, expectant mothers receive structured trimester-specific nutritional guidance and wholesome meal planning education.",
          img: "assets/img/services/g5-nutrition.jpg",
          sessionInfo: "All Trimesters · Phases 2–4",
          approach: "Trimester-specific maternal nutrition",
          highlights: [
            "Trimester-specific nutritional guidance",
            "Balanced and wholesome meal planning",
            "Essential micronutrient awareness",
            "Healthy weight management during pregnancy",
            "Education on pregnancy-related nutritional requirements"
          ],
          disclaimer: "All pregnancy-related nutritional interventions should be undertaken in consultation with a qualified healthcare professional."
        },
        {
          slug: "garbha-yoga-prenatal-exercises",
          category: "yoniveda-garbha-sanskar",
          subcategory: "garbha-sanskar",
          categoryLabel: "GARBHA SANSKAR",
          pillarName: "Garbha Yoga – Mindful Movement",
          parentUrl: "treatments/yoniveda-garbha-sanskar/garbha-sanskar.html",
          name: "Prenatal Yoga and Gentle Exercises (Garbha Yoga – Mindful Movement)",
          shortDesc: "Pregnancy-appropriate physical activities designed to support flexibility, mobility, posture and relaxation, subject to medical clearance.",
          overview: "Pregnancy-appropriate physical activities designed to support flexibility, mobility, posture and relaxation, subject to medical clearance. Garbha Yoga – Mindful Movement gently guides expectant mothers through safe movement, breathing techniques and physical comfort practices.",
          img: "assets/img/services/g5-yoga.jpg",
          sessionInfo: "Pregnancy (Medically Cleared) · Phases 3–4",
          approach: "Safe, pregnancy-appropriate movement",
          highlights: [
            "Pregnancy-appropriate yoga (subject to medical clearance)",
            "Gentle stretching and mobility exercises",
            "Breathing techniques",
            "Posture and physical comfort support",
            "Relaxation practices"
          ],
          disclaimer: "All pregnancy-related exercises require medical clearance and appropriate guidance from your treating obstetrician."
        },
        {
          slug: "garbha-dhyana-meditation",
          category: "yoniveda-garbha-sanskar",
          subcategory: "garbha-sanskar",
          categoryLabel: "GARBHA SANSKAR",
          pillarName: "Garbha Dhyana – Meditation and Mindfulness",
          parentUrl: "treatments/yoniveda-garbha-sanskar/garbha-sanskar.html",
          name: "Meditation and Mindfulness (Garbha Dhyana)",
          shortDesc: "Guided meditation, breathing exercises and relaxation techniques to promote emotional balance, reduce perceived stress and cultivate inner peace.",
          overview: "Guided meditation, breathing exercises and relaxation techniques to promote emotional balance, reduce perceived stress and cultivate inner peace. Garbha Dhyana – Meditation and Mindfulness nurtures emotional relaxation, stress management and mindful awareness throughout pregnancy.",
          img: "assets/img/services/g5-meditation.jpg",
          sessionInfo: "All Trimesters · Mindful Relaxation",
          approach: "Calm, guided mindfulness & breathwork",
          highlights: [
            "Guided meditation",
            "Breathing exercises and relaxation techniques",
            "Stress management techniques",
            "Emotional relaxation and balance",
            "Positive affirmations and mindful visualisation"
          ],
          disclaimer: "This programme is intended for prenatal wellness and educational purposes and complements regular antenatal care."
        },
        {
          slug: "garbha-samvaad-mother-baby-bonding",
          category: "yoniveda-garbha-sanskar",
          subcategory: "garbha-sanskar",
          categoryLabel: "GARBHA SANSKAR",
          pillarName: "Garbha Samvaad – Mother–Baby Bonding",
          parentUrl: "treatments/yoniveda-garbha-sanskar/garbha-sanskar.html",
          name: "Mother–Baby Bonding (Garbha Samvaad)",
          shortDesc: "Meaningful bonding activities through storytelling, gentle communication, music, positive affirmations and mindful connection with your developing baby.",
          overview: "Meaningful bonding activities through storytelling, gentle communication, music, positive affirmations and mindful connection with your developing baby. Garbha Samvaad encourages warm everyday communication, reading and father–baby connection from early pregnancy onward.",
          img: "assets/img/services/g5-bonding.jpg",
          sessionInfo: "First & Second Trimester · Phase 3: Connect",
          approach: "Mindful bonding & gentle communication",
          highlights: [
            "Talking to the unborn baby and gentle communication",
            "Storytelling and reading",
            "Soothing music and positive affirmations",
            "Mindful bonding activities",
            "Father–baby connection"
          ],
          disclaimer: "Garbha Sanskar supports maternal emotional well-being and bonding; it does not guarantee enhanced foetal intelligence or personality outcomes."
        },
        {
          slug: "garbha-sangeet-music-relaxation",
          category: "yoniveda-garbha-sanskar",
          subcategory: "garbha-sanskar",
          categoryLabel: "GARBHA SANSKAR",
          pillarName: "Garbha Sangeet – Music and Relaxation",
          parentUrl: "treatments/yoniveda-garbha-sanskar/garbha-sanskar.html",
          name: "Music and Sound-Based Relaxation (Garbha Sangeet)",
          shortDesc: "Soothing music, traditional chants and calming sounds to create a peaceful environment and support maternal relaxation.",
          overview: "Soothing music, traditional chants and calming sounds to create a peaceful environment and support maternal relaxation. Garbha Sangeet – Music and Relaxation respects individual cultural preferences while offering calming music sessions and mindful listening practices.",
          img: "assets/img/services/g5-music.jpg",
          sessionInfo: "All Trimesters · Sound Relaxation",
          approach: "Personalised, respectful acoustic calm",
          highlights: [
            "Calming music sessions and soothing music",
            "Traditional chants, according to personal preferences",
            "Sound-based relaxation",
            "Mindful listening practices"
          ],
          disclaimer: "Intended for maternal relaxation and prenatal wellness in accordance with individual beliefs and personal preferences."
        },
        {
          slug: "emotional-psychological-wellness",
          category: "yoniveda-garbha-sanskar",
          subcategory: "garbha-sanskar",
          categoryLabel: "GARBHA SANSKAR",
          pillarName: "Garbha Sanskar Component 7",
          parentUrl: "treatments/yoniveda-garbha-sanskar/garbha-sanskar.html",
          name: "Emotional and Psychological Wellness",
          shortDesc: "Support expectant mothers in managing pregnancy-related anxiety, emotional changes, fears and everyday stress through healthy coping strategies.",
          overview: "Support expectant mothers in managing pregnancy-related anxiety, emotional changes, fears and everyday stress through healthy coping strategies. Across every trimester—from early emotional adjustment to managing childbirth-related fears—this component helps cultivate resilience and calm.",
          img: "assets/img/services/g5-emotional.jpg",
          sessionInfo: "All Trimesters · Emotional Support",
          approach: "Healthy coping & emotional resilience",
          highlights: [
            "Managing pregnancy-related anxiety and everyday stress",
            "Navigating emotional changes across trimesters",
            "Managing childbirth-related fears",
            "Practical, healthy coping strategies"
          ],
          disclaimer: "Complementary emotional wellness support; does not replace professional psychiatric or medical care where clinically required."
        },
        {
          slug: "positive-affirmations-visualisation",
          category: "yoniveda-garbha-sanskar",
          subcategory: "garbha-sanskar",
          categoryLabel: "GARBHA SANSKAR",
          pillarName: "Garbha Sanskar Component 8",
          parentUrl: "treatments/yoniveda-garbha-sanskar/garbha-sanskar.html",
          name: "Positive Affirmations and Visualisation",
          shortDesc: "Encourage positive thinking, self-confidence, emotional resilience and a reassuring approach towards pregnancy and motherhood.",
          overview: "Encourage positive thinking, self-confidence, emotional resilience and a reassuring approach towards pregnancy and motherhood. Practised alongside guided meditation and mindful visualisation, these daily reflections build calm confidence throughout pregnancy.",
          img: "assets/img/services/g5-affirmations.jpg",
          sessionInfo: "Throughout Pregnancy · Mindset Care",
          approach: "Reassuring daily affirmations & visualisation",
          highlights: [
            "Positive thinking and daily affirmations",
            "Mindful visualisation practices",
            "Building self-confidence and emotional resilience",
            "Cultivating a reassuring approach towards motherhood"
          ],
          disclaimer: "Designed for prenatal emotional well-being and mindfulness; complements regular antenatal care."
        },
        {
          slug: "garbha-shiksha-pregnancy-education",
          category: "yoniveda-garbha-sanskar",
          subcategory: "garbha-sanskar",
          categoryLabel: "GARBHA SANSKAR",
          pillarName: "Garbha Shiksha – Pregnancy Education",
          parentUrl: "treatments/yoniveda-garbha-sanskar/garbha-sanskar.html",
          name: "Pregnancy and Childbirth Education (Garbha Shiksha)",
          shortDesc: "Understand trimester-wise changes, childbirth preparation, birth preferences, breastfeeding and essential newborn care.",
          overview: "Understand trimester-wise changes, childbirth preparation, birth preferences, breastfeeding and essential newborn care. Garbha Shiksha – Pregnancy Education equips expectant mothers with clear, evidence-informed knowledge for every stage of pregnancy and delivery preparation.",
          img: "assets/img/services/g5-education.jpg",
          sessionInfo: "All Trimesters · Phase 4: Empower",
          approach: "Evidence-informed maternal education",
          highlights: [
            "Trimester-wise pregnancy awareness and discomfort management education",
            "Understanding foetal development",
            "Childbirth preparation and birth preferences",
            "Breastfeeding education",
            "Essential newborn care"
          ],
          disclaimer: "Educational sessions complement—and do not replace—antenatal screenings, medical consultations or obstetric care."
        },
        {
          slug: "partner-family-involvement",
          category: "yoniveda-garbha-sanskar",
          subcategory: "garbha-sanskar",
          categoryLabel: "GARBHA SANSKAR",
          pillarName: "Garbha Sanskar Component 10",
          parentUrl: "treatments/yoniveda-garbha-sanskar/garbha-sanskar.html",
          name: "Partner and Family Involvement",
          shortDesc: "Encourage fathers and family members to actively participate in the pregnancy journey, creating a supportive and emotionally secure environment for the mother.",
          overview: "Encourage fathers and family members to actively participate in the pregnancy journey, creating a supportive and emotionally secure environment for the mother. Partner participation strengthens emotional support, shared responsibility, father–baby connection and preparation for parenthood.",
          img: "assets/img/services/g5-family.jpg",
          sessionInfo: "Couples & Families · Throughout Pregnancy",
          approach: "Inclusive, family-centred preparation",
          highlights: [
            "Active participation of fathers and family members",
            "Strengthening emotional support and shared responsibility",
            "Father–baby connection activities",
            "Creating a supportive, emotionally secure home environment"
          ],
          disclaimer: "Family-centred prenatal wellness education designed to support expectant mothers and couples preparing for parenthood."
        },
        {
          slug: "matrutva-postpartum-wellness",
          category: "yoniveda-garbha-sanskar",
          subcategory: "garbha-sanskar",
          categoryLabel: "GARBHA SANSKAR",
          pillarName: "Matrutva – Postpartum Wellness",
          parentUrl: "treatments/yoniveda-garbha-sanskar/garbha-sanskar.html",
          name: "Postpartum Wellness (Matrutva – Postpartum Wellness)",
          shortDesc: "Prepare for the transition into motherhood through postpartum nutrition, recovery awareness, lactation awareness, emotional well-being and self-care practices.",
          overview: "Prepare for the transition into motherhood through postpartum nutrition, recovery awareness, emotional well-being and self-care practices. Within YONIVEDA (Phase 5: Restore), Matrutva – Postpartum Wellness also supports lactation awareness and maternal recovery education.",
          img: "assets/img/services/g5-postpartum.jpg",
          sessionInfo: "Third Trimester Prep & Phase 5: Restore",
          approach: "Restorative postpartum recovery & care",
          highlights: [
            "Postpartum nutritional guidance",
            "Maternal recovery awareness and education",
            "Lactation awareness",
            "Emotional well-being and self-care practices",
            "Supportive transition into motherhood and parenthood"
          ],
          disclaimer: "Postpartum wellness guidance is educational and complementary; please follow your obstetrician's postnatal recovery instructions."
        }
      ]
    }
  ]
};
