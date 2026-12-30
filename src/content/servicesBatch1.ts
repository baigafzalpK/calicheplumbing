import type { Service } from "./types";

// Batch 1 core services (2026-12-30): the everyday jobs the site had no page for.
// Referral-accurate wording throughout: independent contractors quote and do the work.

const U = "2026-12-30";

export const servicesBatch1: Service[] = [
  {
    slug: "leak-detection",
    name: "Leak Detection",
    shortName: "Leak detection",
    category: "hidden-leaks",
    status: "PUBLISHED",
    seoTitle: "Leak Detection: Meter Tests, Acoustic & Thermal Locating",
    metaDescription:
      "Leak detection explained: meter tests, pressure isolation, acoustic listening and thermal imaging to find hidden leaks before anything is opened. Signs and cost factors.",
    h1: "Leak detection",
    answer:
      "Leak detection finds where water is escaping from a supply line, drain or fixture without tearing the house apart to look. A plumber confirms the leak at the meter, isolates which part of the system is losing water, then pinpoints the spot with pressure testing, acoustic listening, thermal imaging or a drain camera, so the repair opens one small area instead of several.",
    intro: [
      "Not every leak announces itself with a puddle. A high water bill, a warm spot on the floor, the sound of running water with every fixture off, a soggy patch in the yard or a musty smell in one room are all leak symptoms, and each one points at a different part of the system. Guessing wrong is how homeowners end up with holes in walls and the leak still running.",
      "This page covers leak detection generally. Two specialised cases have their own pages: leaks under a concrete slab, and copper pinhole leaks in walls and ceilings. The method is the same family of tests, applied to different pipe runs.",
    ],
    signs: [
      "A water bill noticeably higher than the same month last year",
      "The meter's leak indicator moving with every fixture and irrigation off",
      "Sound of running or hissing water when nothing is in use",
      "Warm spot on tile or concrete, or damp flooring with no visible source",
      "Soggy, sunken or unusually green patch between the meter and the house",
      "Musty smell, bubbling paint or swollen baseboards in one area",
    ],
    process: [
      { title: "Confirm at the meter", body: "With every fixture, appliance and irrigation zone off, the plumber watches the meter's leak indicator. If it moves, water is going somewhere it should not, and the rate of movement hints at the size of the leak." },
      { title: "Isolate the system", body: "Shutoffs split the house into sections: house versus yard line, hot versus cold at the water heater, irrigation versus domestic supply, and fixture by fixture. The section that stops the meter is the section with the leak." },
      { title: "Pinpoint", body: "Depending on the pipe and where it runs, the plumber uses acoustic listening equipment, thermal imaging on hot lines, pressure testing with the line capped, line tracing, or a camera inside a drain. The goal is a location precise enough that one small opening, or none, is needed for the repair." },
      { title: "Recommend the repair", body: "Detection ends with options, not a single take-it-or-leave-it repair: a spot repair at the leak, a reroute that abandons the failing run, or a repipe or line replacement if the pipe is failing in several places. You get the reasoning and a written quote before work starts." },
    ],
    costFactors: [
      "How many sections have to be isolated to narrow the leak down",
      "Whether the leak is in a supply line, a drain, or a fixture or appliance connection",
      "Floor covering and finishes over the suspected area",
      "Access to the meter, manifold, water heater and shutoff valves",
      "Whether more than one leak is present",
      "Whether detection is combined with the repair in the same visit",
    ],
    diy: {
      safe: [
        "Turn off every fixture and the irrigation controller, then watch the meter's leak indicator for a few minutes",
        "Put food colouring in each toilet tank; colour in the bowl after 15 minutes means a leaking flapper",
        "Close the cold inlet on the water heater and see whether the meter stops, which points to a hot-side leak",
        "Photograph stains, warm spots and water bills; insurers often ask for them",
      ],
      stop: [
        "Opening walls, tile or concrete to hunt for the leak before it is pinpointed",
        "Ignoring a confirmed leak: escaping water saturates soil and framing and grows the repair",
        "Chemical or epoxy 'stop leak' products in supply lines, which rarely hold and can foul fixtures",
      ],
    },
    faqs: [
      { q: "How accurate is leak detection?", a: "A skilled plumber usually narrows a supply leak to a small area, often within a foot or two, before anything is opened. Accuracy drops when several leaks run at once, when the pipe is deep or under thick concrete, or when background noise interferes with acoustic listening." },
      { q: "Is leak detection worth it, or should the plumber just start digging?", a: "Detection is what makes the repair small. Without it, the first opening is a guess, and each wrong guess is another patch to pay for. On slab and yard lines especially, an hour of testing routinely saves several openings." },
      { q: "What is the difference between leak detection and slab leak detection?", a: "Slab leak detection is the specialised version for water lines running under or through a concrete slab, common in Florida, Texas, the Southwest and much of the South. General leak detection also covers yard service lines, irrigation mains, wall and ceiling pipes, and drain leaks." },
      { q: "Can a small leak really raise my water bill that much?", a: "Yes. A constantly running toilet or a pinhole leak running day and night wastes thousands of gallons a month, often more than a dramatic-looking drip. That is why the meter test comes first: it confirms the leak and roughly sizes it." },
      { q: "Does homeowners insurance cover leak detection?", a: "Policies vary. Many cover the cost of accessing a leak and repairing resulting damage, but not replacing the pipe itself. Check your policy, and document bills, meter readings and photos before repairs begin." },
    ],
    related: ["slab-leak-detection", "slab-leak-repair", "pinhole-leak-repair", "main-water-line-repair"],
    isEmergencyCapable: true,
    glance: [
      { term: "First step", detail: "Meter test with every fixture off" },
      { term: "Methods", detail: "Pressure isolation, acoustic listening, thermal imaging, drain camera" },
      { term: "Outcome", detail: "Leak location plus repair options, from spot repair to reroute" },
      { term: "Urgency", detail: "A confirmed leak wastes water every hour; shut the section off if you can" },
    ],
    updated: U,
  },
  {
    slug: "hydro-jetting",
    name: "Hydro-Jetting",
    shortName: "Hydro-jetting",
    category: "drains-sewer",
    status: "PUBLISHED",
    seoTitle: "Hydro-Jetting: When High-Pressure Drain Cleaning Helps",
    metaDescription:
      "Hydro-jetting explained: how high-pressure water clears grease, scale and roots, when a camera inspection should come first, and the factors that affect the quote.",
    h1: "Hydro-jetting",
    answer:
      "Hydro-jetting cleans a drain or sewer line with a high-pressure water jet fed through the pipe on a hose. Rear-facing jets pull the nozzle forward and scour grease, scale, soap and root hairs off the pipe wall, which a cable (snake) mostly punches a hole through. It suits recurring clogs and greasy or scaled lines, and a camera inspection first is the safe way to confirm the pipe can take it.",
    intro: [
      "A drain cable restores flow by boring through a clog. That is often enough for a single blockage, but it leaves most of the buildup on the pipe wall, which is why some drains clog again within months. Hydro-jetting is the step up: it cleans the full diameter of the pipe rather than opening a channel through the middle.",
      "Kitchen lines coated in grease, cast iron drains narrowed by scale and rust, and sewer lines with root hairs at the joints are the usual candidates. Jetting is not a repair, though: a collapsed, badly cracked or bellied pipe needs repair or replacement, and jetting a pipe in that condition wastes money and can make things worse.",
    ],
    signs: [
      "The same drain or main line clogs again within a few months of cabling",
      "Slow drains in several fixtures, especially after the washer or dishwasher runs",
      "Gurgling from toilets or floor drains when other fixtures drain",
      "Sewage smell from drains, or a cleanout that weeps when water runs",
      "A camera inspection showing grease coating, scale or root hairs narrowing the pipe",
    ],
    process: [
      { title: "Diagnose first", body: "The plumber checks which fixtures are affected to tell a branch clog from a main-line problem, and asks about the clog history. Recurring main-line clogs earn a camera inspection so the cause is known before jetting." },
      { title: "Camera the line", body: "A camera run shows grease, scale, roots, cracks, offsets and bellies. If the pipe is sound enough, jetting proceeds; if it is collapsed or badly broken, the conversation turns to repair options instead." },
      { title: "Jet the line", body: "The jetter hose goes in through a cleanout, roof vent or pulled toilet. Nozzle and pressure are matched to pipe size and material, and the operator works the hose back and forth so debris flushes toward the street or septic tank." },
      { title: "Verify flow", body: "Fixtures are run together to confirm the line carries full flow, and a follow-up camera pass is common on main lines to show the cleaned pipe and any defects the buildup was hiding." },
    ],
    costFactors: [
      "Branch line versus main sewer line, and the pipe diameter",
      "Length of line to be jetted and how many passes it needs",
      "Cleanout access: an accessible yard cleanout versus a roof vent or toilet pull",
      "Whether a camera inspection is included before or after",
      "Severity of grease, scale or root intrusion",
      "Whether the work is scheduled or an after-hours emergency with sewage backing up",
    ],
    diy: {
      safe: [
        "Use a plunger or hand auger on a single slow fixture",
        "Fit sink strainers and keep cooking grease out of the kitchen drain",
        "Note which fixtures are slow and when; that pattern helps the plumber diagnose branch versus main line",
      ],
      stop: [
        "Rental pressure-washer jetter attachments on old or unknown pipe; the wrong pressure or nozzle can damage joints and push sewage back into the house",
        "Chemical drain openers in a fully blocked line, which sit in the pipe and endanger whoever opens it next",
        "Jetting or cabling through a cleanout that is surcharging with sewage",
      ],
    },
    faqs: [
      { q: "Is hydro-jetting safe for old pipes?", a: "It depends on the pipe's condition, which is why a camera inspection comes first on older cast iron and clay lines. Sound pipe handles jetting well; badly deteriorated, cracked or collapsed pipe needs repair instead, and jetting it first only adds cost." },
      { q: "Hydro-jetting or cabling: which do I need?", a: "Cabling suits a one-off clog in a single fixture or branch. Jetting suits recurring clogs, grease-coated kitchen lines, scaled cast iron and root hairs, because it cleans the pipe wall instead of punching through the blockage. Many plumbers cable first to restore flow, then jet to clean." },
      { q: "Will hydro-jetting remove tree roots?", a: "Jetting cuts root hairs and fine roots at joints and flushes them out, which restores flow. It does not stop roots regrowing through an open joint, so a line that needs jetting every year or two is a candidate for lining or replacement, and the camera footage shows which." },
      { q: "How long does hydro-jetting take?", a: "A single branch line is usually quick once access is open. A main sewer line with camera work before and after takes longer, and heavy grease or scale can need several passes. Ask what is included when you get the written quote." },
      { q: "Does hydro-jetting replace a sewer line repair?", a: "No. Jetting cleans; it does not fix cracks, offsets, bellies or collapsed sections. Its value is restoring full flow in a sound pipe and revealing, on camera, whether repair is needed at all." },
    ],
    related: ["drain-cleaning", "sewer-camera-inspection", "sewer-line-repair", "toilet-repair"],
    isEmergencyCapable: true,
    glance: [
      { term: "Best for", detail: "Recurring clogs, grease, scale and root hairs" },
      { term: "First step", detail: "Camera inspection on older or main lines" },
      { term: "Not a fix for", detail: "Collapsed, cracked or bellied pipe" },
      { term: "Access", detail: "Cleanout, roof vent or pulled toilet" },
    ],
    updated: U,
  },
  {
    slug: "toilet-repair",
    name: "Toilet Repair",
    shortName: "Toilet repair",
    category: "fixtures",
    status: "PUBLISHED",
    seoTitle: "Toilet Repair: Running, Leaking & Weak-Flush Fixes",
    metaDescription:
      "Toilet repair explained: running toilets, leaks at the base, weak flushes and clogs, what a plumber checks first, and the factors that affect the quote.",
    h1: "Toilet repair",
    answer:
      "Most toilet problems come from a short list of parts: the flapper and fill valve inside the tank, the wax ring or flange seal under the base, the supply line and shutoff, or a clog in the trap or drain beyond it. A plumber identifies which one is failing before replacing anything, because a running toilet, a leaking base and a weak flush each have different causes and different fixes.",
    intro: [
      "A toilet that runs on and off by itself, a puddle at the base, a flush that needs two tries, or a bowl that fills but barely empties are everyday problems, and they waste more water than most homeowners expect. A constantly running toilet can waste thousands of gallons a month, which is why it is one of the first things checked when a water bill jumps.",
      "Some of these fixes are genuinely DIY-friendly, and the page says which. The ones involving the seal under the toilet, a cracked flange, a rocking bowl or a clog beyond the trap are where a plumber earns the call, because a slow leak under a toilet rots the subfloor quietly for months.",
    ],
    signs: [
      "Toilet runs briefly on its own, day and night (ghost flushing)",
      "Water pooling at the base, or a sewer smell near the toilet",
      "The bowl rocks or shifts when you sit down",
      "Weak or incomplete flush, or the bowl fills high then drains slowly",
      "Water level in the tank keeps rising, or water trickles into the overflow tube",
      "The same toilet clogs repeatedly while other fixtures drain fine",
    ],
    process: [
      { title: "Diagnose the symptom", body: "The plumber separates tank problems (flapper, fill valve, flush valve seat), seal problems (wax ring, flange, bolts), supply problems (shutoff, supply line) and drain problems (trap clog versus main-line clog) with a few quick tests, including dye in the tank and checking whether other fixtures are affected." },
      { title: "Repair the tank internals", body: "Worn flappers, fill valves and flush valve seals are replaced with parts matched to the toilet model, then the water level and flush are set and tested. Hard water shortens the life of these rubber parts, so both are often done together." },
      { title: "Reset the toilet if the seal has failed", body: "For a base leak or a rocking bowl, the toilet is pulled, the flange and subfloor are inspected, and the toilet is reset on a new wax or wax-free seal with new bolts. A cracked or low flange is repaired or built up first, or the leak returns." },
      { title: "Clear or escalate clogs", body: "A trap clog is cleared with a closet auger. If several fixtures are slow or the lowest drain backs up, the problem is the main line, and the next step is drain cleaning or a camera inspection rather than more plunging." },
    ],
    costFactors: [
      "Which part has failed: tank internals versus the seal and flange under the base",
      "Toilet model and parts availability, including older or one-piece designs",
      "Flange and subfloor condition if the toilet has to be pulled",
      "Whether the clog is in the toilet trap or the main drain line",
      "Whether repair still makes sense versus replacing an old, cracked or inefficient toilet",
      "Whether the work is scheduled or urgent, for example the only toilet in the house",
    ],
    diy: {
      safe: [
        "Replace a standard flapper or adjust the chain and tank water level",
        "Dye-test the tank to confirm a flapper leak before buying parts",
        "Plunge a single clogged toilet with a flange plunger, or use a closet auger gently",
        "Close the shutoff valve behind the toilet if it is overflowing or leaking from the supply line",
      ],
      stop: [
        "Ignoring water at the base: it is usually the wax seal, and it rots the subfloor",
        "Tightening base bolts harder to stop a rock or leak, which can crack the porcelain",
        "Chemical drain openers in a toilet, which can damage the seal and splash back",
        "Repeated plunging when other fixtures also drain slowly; that points to the main line",
      ],
    },
    faqs: [
      { q: "Why does my toilet run on and off by itself?", a: "Usually the flapper no longer seals, so tank water leaks into the bowl until the fill valve tops the tank up again. A worn flush valve seat or a fill valve set too high, spilling into the overflow tube, does the same thing. The dye test tells you which." },
      { q: "Is water at the base of the toilet serious?", a: "Yes, treat it as urgent. It usually means the wax ring seal has failed, and every flush sends a little water into the floor structure. The fix is pulling and resetting the toilet on a new seal, after checking the flange and subfloor." },
      { q: "Should I repair or replace an old toilet?", a: "Tank parts are cheap to repair and worth it on a sound bowl. Replacement makes more sense when the porcelain is cracked, the toilet is an old high-volume model that flushes poorly, or parts for the model are obsolete. The plumber should explain both options in the quote." },
      { q: "Why does only one toilet clog while everything else drains fine?", a: "That pattern points at the toilet itself: a partial trap clog, something lodged in the trapway, low tank water level, or mineral buildup in the rim jets weakening the flush. If several fixtures are slow, suspect the main line instead." },
      { q: "Can a running toilet really raise my water bill?", a: "Yes, often by more than a hidden pipe leak, because it wastes water continuously. If your bill jumped and the meter moves with everything off, check toilet flappers first; it is the most common culprit." },
    ],
    related: ["drain-cleaning", "hydro-jetting", "leak-detection", "sewer-camera-inspection"],
    isEmergencyCapable: true,
    glance: [
      { term: "Common causes", detail: "Flapper, fill valve, wax ring seal, flange, trap clog" },
      { term: "Urgent sign", detail: "Water at the base or a rocking bowl" },
      { term: "Water waste", detail: "A running toilet can waste thousands of gallons a month" },
      { term: "First check", detail: "Dye test in the tank; are other fixtures affected?" },
    ],
    updated: U,
  },
];
