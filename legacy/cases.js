const CASES = {
  "etp": {
    "title": "Earn the Price",
    "category": "Commercial strategy",
    "lead": "Does the top seller deserve more investment next season?",
    "context": "AI Enhances Brand Value · Project and UX lead · Five-person co-innovation team",
    "sections": [
      [
        "Frame the decision before building the PoC",
        "<p>Consider a Snowflying operating decision: Sales recommends investing more in the best-selling item. A customer representative reminded us to review profitability and sell-through at SKU-store level together. Based on a real customer case, I worked with the five-person team to define PoC scope and bring brand value and operating evidence into one review, producing a sourced, conditional plan for human confirmation.</p>"
      ],
      [
        "Make the evidence usable—and its limits visible",
        "<p>I built a Knowledge Graph evidence package from research cases, excerpts and source documents, recording provenance and applicability limits. This gave the team a basis for reviewing which evidence could support a brand decision and where assumptions still needed to be tested.</p>",
        "strategy"
      ],
      [
        "Use the prototype to clarify the handoff",
        "<p>I connected diagnosis, strategy comparison, scenario review and save in an AI-assisted interaction prototype. It helped clarify engineering requirements and where people retain decision control. Sources and assumptions stay beside the alternatives. Engineering owned the tools, calculations and runtime; the team jointly explored the business and customer framing.</p>"
      ],
      [
        "Refine the proposition with a customer representative",
        "<p>I worked with a customer representative to test assumptions and refine the value proposition, identifying questions for the next validation cycle. The team earned Second Runner-Up at The Great Developer 2026. The next test is whether reviewers can trace a claim, recognize an assumption and explain their choice; customer impact remains to be measured.</p>"
      ]
    ]
  },
  "j4c": {
    "title": "Joule for Consultants",
    "category": "Enterprise AI",
    "lead": "Help consultants find the right capability and keep their work moving.",
    "context": "UX Fellow and primary designer · Six-week New Experience revamp · TechEd 2026 Preview",
    "sections": [
      [
        "Connect the teams around the migration journey",
        "<p>ERP migration crosses analysis, planning, project tasks, code remediation and testing. I participated in the AioAI workshop and facilitated communication among Joule for Consultants, SAP Cloud ALM and Joule for Developers, helping build trust and coordinate collaboration on an agent-led migration toolchain. That wider journey framed discussions about entry points, context and product responsibility.</p>"
      ],
      [
        "Give the consultant experience a coherent home",
        "<p>The existing Joule shell limited the product’s distinct identity and organization. My design focus was the New Experience: a new application shell, clearer information architecture and a harmonized interaction model for priority consultant journeys.</p>",
        "shell"
      ],
      [
        "Choose what can hold together in six weeks",
        "<p>I led the six-week New Experience revamp with PM and Engineering, refining requirements, iterating prototypes and resolving delivery trade-offs for TechEd Preview. Discoverability and continuity guided the design choices. Engineering owned backend forwarding, proxying and environment integration.</p>"
      ],
      [
        "Turn customer feedback into the next questions",
        "<p>I initiated customer discovery and co-hosted a co-innovation session with a customer-facing PM. We explored how consultants discover capabilities, understand the structure and continue priority tasks. I synthesized feedback into product hypotheses and priorities for the next validation cycle. A complete cross-product migration handoff remains to be tested; adoption and usage growth remain product goals.</p>"
      ]
    ]
  },
  "insight": {
    "title": "InsightLoop",
    "category": "Customer co-innovation",
    "lead": "Make an AI explanation easier to check, correct and use.",
    "context": "AIPOM Frontrunner POD · Insights as Commenting · SAP Analytics Cloud",
    "sections": [
      [
        "The work continues after reading a summary",
        "<p>In a planning review, people combine explanations across regions and hierarchy levels into a higher-level comment. Customer discussions, including Roche’s emphasis on source links and review, made the checking work central to the concept.</p><p>I helped shape the adopted discovery agenda, participated in customer discussions and translated the needs into a clickable review concept.</p>"
      ],
      [
        "Keep the data context attached",
        "<p>The measure, period, hierarchy and supporting comments need to remain accessible. Otherwise a shorter summary can create more work as reviewers reconstruct its meaning. I made source inspection part of the path to an approved explanation.</p>",
        "insight"
      ],
      [
        "Separate generation from a business record",
        "<p>Reviewers can edit, reject or approve the explanation, then confirm what will be posted and where. Internal discussions with PM, Engineering, Architecture and UX led to a first scope centered on Conversation retrieval and plain-text summaries. Richer context selection and persistence remain later directions.</p>"
      ],
      [
        "Judge the whole effort",
        "<p>The outcome I would use to guide the roadmap is reduced total effort to reach an accurate, traceable conclusion. The comparison must include reading, navigation, source checking, correction and final preparation. Real-data accuracy, time savings and willingness to pay still need customer evidence.</p>"
      ]
    ]
  },
  "field": {
    "title": "FieldFrame",
    "category": "Physical AI",
    "lead": "When a replenishment plan meets warehouse constraints, who decides the next step, and on what evidence?",
    "context": "Inspired by Earn the Price's apparel business context, FieldFrame independently explores warehouse replenishment and verification.",
    "sections": [
      [
        "Keep the decision and its evidence in one task",
        "<p>FieldFrame brings the business plan, warehouse constraints and site evidence into one Joule Work task. Business owners, warehouse coordinators and frontline operators each make the decisions they are responsible for, and verified progress returns to the original task.</p>"
      ],
      [
        "Review the plan against warehouse capacity",
        "<p>For Bosideng | Snowflying down jackets and shell jackets, replenishment depends on the right SKU, available inventory and preparation cutoff. In the film, the two-hour handling window cannot support the original 240-unit plan. The business owner reviews the replenishment goal alongside warehouse capacity and approves a 180-unit first wave, deferring 60 units before the warehouse proceeds.</p>",
        "film"
      ],
      [
        "Check execution conditions before release",
        "<p>The warehouse coordinator checks the approved task against tote weight, operating area and transport service before release. I chose one AMR with a passive tote trailer for transport between known stations, with people picking individual garments. Third-party Fleet management assigns the vehicle and route; Joule Work keeps the business goal, approval and execution conditions attached to the replenishment task.</p>",
        "technology"
      ],
      [
        "Confirm receipt from site evidence",
        "<p>Selecting T-108 when the task expects T-104 pauses confirmation. The frontline operator independently scans the tote and checks its identity, apparel SKU and count against the task before confirming receipt. Voice expresses intent and pointing identifies the object; neither replaces verification. I bring site images, task requirements and verification status into the same Space so the operator can inspect the evidence before deciding.</p>",
        "field"
      ],
      [
        "Close the business loop with verified progress",
        "<p>A local receipt and a SAP acknowledgment are separate states. One checked tote contributes 10 received units to the film’s 180-unit plan, leaving 170 open. The prototype uses the same 180-unit first wave and 10-unit first tote. It models these handoffs without a connected robot, Fleet or SAP runtime.</p><p>The next evaluation compares correct transfers, total handling and checking effort, human interruptions and recovery against the existing scan-and-task workflow.</p>"
      ]
    ]
  },
  "datareel": {
    "title": "DataReel",
    "category": "Narrative analytics",
    "lead": "Turn a visible business signal into a question worth investigating.",
    "context": "Two-person original concept · Scenario and interaction design, followed by an independent learning-loop exploration",
    "sections": [
      [
        "A story reveals a change, but does not explain it",
        "<p>The original two-person concept makes monthly and regional revenue explorable through editable data stories. I extended the work after an April dip: what should the business owner investigate, and what evidence would change the next decision?</p>",
        "datareel-story"
      ],
      [
        "Let field evidence challenge the agent",
        "<p>Stock, traffic and handoff friction stay open as competing explanations. In an illustrated appliance store, the agent mistakes leaving a display for purchase abandonment. An adviser’s correction withdraws that claim and sends the revised evidence back for review.</p>",
        "datareel"
      ],
      [
        "Approval starts the test",
        "<p>The reviewed plan specifies an owner, measures, safeguards and stop conditions. A test ID ties the result to the approved evidence revision. Changing the brief does not let an old result validate a new experiment.</p>"
      ],
      [
        "Keep the uncomfortable learning",
        "<p>One synthetic result reduces repeated requirements but increases checking effort. That trade-off should change the decision about expansion. The concept retains missing evidence and rejected explanations alongside learning; customer field studies and governed SAC/BTP integration remain future work.</p>"
      ]
    ]
  },
  "hci": {
    "title": "HCI Studio",
    "archive": true,
    "category": "Earlier explorations",
    "lead": "UW CSE · Seattle · 2019",
    "sections": []
  }
};
