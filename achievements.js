/* Additive achievement content. Existing project data and media remain unchanged. */
(function(root){
  'use strict';
  const entries = [
  {
    "name": "Studio Stitch",
    "aliases": [
      "studio-stitch"
    ],
    "metrics": [
      {
        "value": "388,636",
        "label": "Instagram views",
        "qualifier": "93.6% from ads"
      },
      {
        "value": "+46.1%",
        "label": "Reach growth",
        "qualifier": "vs previous period"
      },
      {
        "value": "+227",
        "label": "Net followers",
        "qualifier": ""
      }
    ],
    "outcome": "Developed transformation-led interior storytelling, shifting the editorial focus from installation showcases to the design choices and experiences behind each space. The account recorded substantial paid-supported visibility and positive net follower growth.",
    "note": "Instagram account-level insights, 2 Apr–1 May (year unspecified). Not independently attributable to a single campaign or individual."
  },
  {
    "name": "Texture & Tone",
    "aliases": [
      "texture-tone"
    ],
    "metrics": [
      {
        "value": "356,580",
        "label": "Instagram views",
        "qualifier": "92.9% from ads"
      },
      {
        "value": "218,898",
        "label": "Accounts reached",
        "qualifier": ""
      },
      {
        "value": "+40.3%",
        "label": "Reach growth",
        "qualifier": "vs previous period"
      }
    ],
    "outcome": "Developed a context-led storytelling framework linking architectural finishes to cultural references, lifestyle aspirations and spatial experiences. The account recorded broad paid-supported exposure and higher reach than the previous period.",
    "note": "Instagram account-level insights, 2 Apr–1 May (year unspecified). Not independently attributable to a single campaign or individual."
  },
  {
    "name": "Kalpavruksh",
    "aliases": [
      "kalpavruksh"
    ],
    "metrics": [
      {
        "value": "255,072",
        "label": "Instagram views",
        "qualifier": "95.2% from ads"
      },
      {
        "value": "62,762",
        "label": "Accounts reached",
        "qualifier": ""
      },
      {
        "value": "+32.0%",
        "label": "Reach growth",
        "qualifier": "vs previous period"
      }
    ],
    "outcome": "Conceptualised a recurring father–daughter edutainment format combining founder expertise, humour and specialist product education. The account recorded substantial paid-supported visibility alongside an increase in reach.",
    "note": "Instagram account-level insights, 2 Apr–1 May (year unspecified). Not independently attributable to a single campaign or individual."
  },
  {
    "name": "Hanuman Enterprises",
    "aliases": [
      "hanuman",
      "hanuman-enterprises"
    ],
    "metrics": [
      {
        "value": "25,979",
        "label": "Organic views",
        "qualifier": "0% from ads"
      },
      {
        "value": "+69.9%",
        "label": "Reach growth",
        "qualifier": "vs previous period"
      }
    ],
    "outcome": "Developed a heritage-led communication framework translating three decades of industry experience into stories about business legacy, product expertise and architectural applications. The account recorded entirely organic views and higher reach.",
    "note": "Instagram account-level insights, 2 Apr–1 May (year unspecified). Not independently attributable to a single campaign or individual."
  },
  {
    "name": "Inch by Inch",
    "aliases": [
      "inch",
      "inch-by-inch"
    ],
    "metrics": [
      {
        "value": "23,964",
        "label": "Organic views",
        "qualifier": "0% from ads"
      },
      {
        "value": "7,642",
        "label": "Accounts reached",
        "qualifier": ""
      },
      {
        "value": "+26",
        "label": "Net followers",
        "qualifier": ""
      }
    ],
    "outcome": "Developed two complementary founder-led content directions combining Hindi poetry with residential design education to address different premium-material audiences. The account recorded organic visibility and positive net follower growth, despite a decline in reach.",
    "note": "Instagram account-level insights, 2 Apr–1 May (year unspecified). Not independently attributable to a single campaign or individual."
  },
  {
    "name": "Verve Kitchens",
    "aliases": [
      "verve",
      "verve-kitchens"
    ],
    "metrics": [
      {
        "value": "29,160",
        "label": "Organic views",
        "qualifier": "0% from ads"
      },
      {
        "value": "+73.8%",
        "label": "Reach growth",
        "qualifier": "vs previous period"
      }
    ],
    "outcome": "Developed a bilingual, founder-led content strategy translating technical kitchen-design decisions into relatable homeowner narratives. The account recorded entirely organic views and substantial period-on-period reach growth.",
    "note": "Instagram account-level insights, 2 Apr–1 May (year unspecified). Not independently attributable to a single campaign or individual."
  },
  {
    "name": "Nimmi Hardware",
    "aliases": [
      "nimmi",
      "nimmi-hardware"
    ],
    "metrics": [
      {
        "value": "16,481",
        "label": "Organic views",
        "qualifier": "0% from ads"
      },
      {
        "value": "417",
        "label": "Interactions",
        "qualifier": "Professional dashboard"
      },
      {
        "value": "88",
        "label": "New follows",
        "qualifier": "Not net follower growth"
      }
    ],
    "outcome": "Structured a serialised, application-led product education format for technical hardware, helping communicate practical use cases to professional and residential audiences. The account recorded measurable organic visibility, interactions and new follows.",
    "note": "Instagram account-level insights, 2 Apr–1 May (year unspecified). Not independently attributable to a single campaign or individual."
  },
  {
    "name": "ROCKRAFT",
    "aliases": [
      "rockraft"
    ],
    "metrics": [
      {
        "value": "9,816",
        "label": "Instagram views",
        "qualifier": ""
      },
      {
        "value": "2,976",
        "label": "Accounts reached",
        "qualifier": "−49.0% vs previous period"
      }
    ],
    "outcome": "Developed experimental material-provenance storytelling and AI-assisted visual transitions as an alternative to conventional stone showcases. The account recorded measurable visibility, although reach declined against the previous period.",
    "note": "Instagram account-level insights, 2 Apr–1 May (year unspecified). Not independently attributable to a single campaign or individual. Paid/organic split not established."
  },
  {
    "name": "Malpani Recrafting Ideas",
    "aliases": [
      "malpani",
      "malpani-recrafting-ideas"
    ],
    "metrics": [
      {
        "value": "16.8K+",
        "label": "Existing followers",
        "qualifier": "Audience context, not acquired followers"
      }
    ],
    "outcome": "Conceptualised a repeatable intergenerational edutainment format connecting Gen Z curiosity with established industry expertise, creating a structured approach to specialist product education and material discovery.",
    "note": "Instagram account-level insights, 2 Apr–1 May (year unspecified). Not independently attributable to a single campaign or individual. Existing audience size is not a growth result; net follower change was −32."
  },
  {
    "name": "Habit",
    "aliases": [
      "habit"
    ],
    "metrics": [
      {
        "value": "2–4 km",
        "label": "Target catchment",
        "qualifier": "Geographic targeting, not a growth KPI"
      }
    ],
    "outcome": "Contributed to hyperlocal go-to-market execution for a 10-minute food-delivery startup through residential and workplace outreach, referral promotions and frontline operational feedback. The work supported a catchment-focused customer acquisition approach.",
    "note": "Execution scope; app installs, orders and conversion results not supplied."
  },
  {
    "name": "Inderson Bright Industry",
    "aliases": [
      "inderson",
      "inderson-bright-industry"
    ],
    "metrics": [
      {
        "value": "7",
        "label": "Documented campaign films",
        "qualifier": "Creative output"
      },
      {
        "value": "Long-term",
        "label": "B2B engagement",
        "qualifier": "Agency relationship"
      }
    ],
    "outcome": "Secured a long-term industrial marketing engagement through Bigshot Digital Solutions and developed a B2B storytelling direction that translated manufacturing capabilities, craftsmanship and operational expertise into cinematic brand communication.",
    "note": "Agency engagement and documented creative output; lead, revenue and conversion data not supplied."
  },
  {
    "name": "Enza Furnitures",
    "aliases": [
      "enza",
      "ensa",
      "enza-furnitures",
      "ensa-furnitures",
      "enza-furniture",
      "ensa-furniture"
    ],
    "metrics": [
      {
        "value": "12",
        "label": "Documented campaign videos",
        "qualifier": "Creative output"
      }
    ],
    "outcome": "Developed a buying-trigger-led positioning strategy linking premium office furniture with startup funding milestones, business expansion and workplace establishment. The resulting content direction aligned furniture communication with organisational growth and commercial buying intent.",
    "note": "Documented creative output; sales and enquiry outcomes not supplied."
  },
  {
    "name": "V-Pack India",
    "aliases": [
      "v-pack",
      "vpack",
      "v-pack-india",
      "vpack-india"
    ],
    "metrics": [],
    "outcome": "Developed a wholesale-focused communication direction distinguishing volume-based procurement audiences from retail consumers through buyer-specific product messaging, commercial suitability and business-oriented content.",
    "note": "Strategic deliverable; no verified wholesale enquiry or sales metrics supplied."
  },
  {
    "name": "V-Luxe",
    "aliases": [
      "v-luxe",
      "vluxe"
    ],
    "metrics": [],
    "outcome": "Developed a retail-focused communication framework centred on product discovery, visual merchandising and consumer buying decisions, establishing a distinct B2C narrative within a shared product ecosystem.",
    "note": "Strategic deliverable; no verified retail conversion or sales metrics supplied."
  },
  {
    "name": "Possiblix",
    "aliases": [
      "possiblix"
    ],
    "metrics": [],
    "outcome": "Contributed to the strategic restructuring of a pre-launch US-market SaaS concept through investor-oriented product communication, value proposition refinement and information architecture. The work defined a clearer direction for the proposed digital experience.",
    "note": "Pre-launch strategy and UX contribution; no live-product, investment or usability outcomes claimed."
  },
  {
    "name": "Events & Wedding Films",
    "aliases": [
      "events",
      "events-weddings",
      "event-films",
      "films",
      "weddings",
      "events-wedding-films",
      "events-and-weddings"
    ],
    "metrics": [
      {
        "value": "5",
        "label": "Curated films",
        "qualifier": "Portfolio output"
      }
    ],
    "outcome": "Curated a portfolio of event and wedding films demonstrating narrative sequencing, emotional storytelling and visual communication through considered pacing and cinematic presentation.",
    "note": "Portfolio output; individual production or editing credits should be confirmed before making stronger ownership claims."
  },
  {
    "name": "Bigshot Digital Solutions / Bigshot Creative Group",
    "aliases": [
      "bigshot",
      "bigshot-digital-solutions",
      "bigshot-creative-group"
    ],
    "metrics": [
      {
        "value": "Multi-sector",
        "label": "Client portfolio",
        "qualifier": "Manufacturing, real estate, healthcare, construction, technology, SaaS and consumer brands"
      }
    ],
    "outcome": "Founded and developed a multidisciplinary creative and digital marketing agency, building a diversified client portfolio and securing long-term B2B engagements. Expanded service capabilities across brand development, digital marketing, creative direction, website solutions and campaign execution.",
    "note": "Founder and agency-level achievements; no unsupported revenue or retention figures claimed."
  }
];
  const normal = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const founder = entries[entries.length-1];
  const vp = entries.find(x=>x.aliases.includes('v-pack'));
  const vl = entries.find(x=>x.aliases.includes('v-luxe'));
  const combined = {name:'V-Pack India & V-Luxe',metrics:[],outcome:vp.outcome+' '+vl.outcome,note:'Distinct B2B and B2C strategic deliverables; no verified enquiry, conversion or sales metrics supplied.'};
  function find(project){
    const id = normal(project?.id), name = normal(project?.name || project?.company);
    if ((id.includes('vpack') && id.includes('vluxe')) || (name.includes('vpack') && name.includes('vluxe'))) return combined;
    const exact = entries.find(x=>[normal(x.name),...x.aliases.map(normal)].some(a=>a && (a===id || a===name)));
    if(exact) return exact;
    if(name.includes('bigshot')) return founder;
    if(name.includes('enza') || name.includes('ensa')) return entries[11];
    if(name.includes('event') && (name.includes('wedding') || name.includes('film'))) return entries[15];
    if(name.includes('vpack')) return vp;
    if(name.includes('vluxe')) return vl;
    return null;
  }
  function block(entry, career=false){
    if(!entry) return '';
    const metrics = entry.metrics.map(m=>`<div class="mr-ach-metric"><strong>${esc(m.value)}</strong><span>${esc(m.label)}</span>${m.qualifier?`<small>${esc(m.qualifier)}</small>`:''}</div>`).join('');
    return `<section class="mr-achievements${career?' mr-ach-career':''}" ${career?'':'id="cs-achievements"'} aria-label="Key achievements and strategic outcomes"><p class="mr-ach-kicker">${career?'FOUNDER / AGENCY IMPACT':'PERFORMANCE / STRATEGIC VALUE'}</p><h3>Key achievements &amp; strategic outcomes.</h3>${metrics?`<div class="mr-ach-grid">${metrics}</div>`:''}<p class="mr-ach-outcome">${esc(entry.outcome)}</p><p class="mr-ach-note">${esc(entry.note)}</p></section>`;
  }
  root.MR_Achievements = Object.freeze({find, render: p=>block(find(p)), renderFounder: role=>normal(role?.company).includes('bigshot')?block(founder,true):'', entries});
})(typeof window !== 'undefined' ? window : globalThis);
