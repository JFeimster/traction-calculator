'use strict';
const stages=[
  [
    "target-territory",
    "Target your territory",
    "Choose one manageable territory and industry.",
    "/tools/territory-planner/",
    [
      "No target market",
      "Choose markets ad hoc",
      "Defined market, inconsistent selection",
      "Consistently use market criteria",
      "Document and review selection criteria",
      "Tested criteria another operator can apply"
    ]
  ],
  [
    "research-businesses",
    "Research real businesses",
    "Verify three businesses and record legitimate source URLs.",
    "/resources/#prompts",
    [
      "No verification",
      "Occasional informal checks",
      "Record sources inconsistently",
      "Routinely verify identity and sources",
      "Document verification and review accuracy",
      "Tested verification workflow another operator can use"
    ]
  ],
  [
    "assemble-pipeline",
    "Assemble your prospect pipeline",
    "Organize three verified records with next actions.",
    "/resources/downloads/prospect-registry-template.csv",
    [
      "No registry",
      "Scattered notes",
      "Structured but inconsistently maintained records",
      "Maintain unique records and next actions routinely",
      "Document deduplication and status review",
      "Tested registry process another operator can maintain"
    ]
  ],
  [
    "craft-conversations",
    "Craft relevant conversations",
    "Prepare three truthful introductions for human review.",
    "/resources/#prompts",
    [
      "No defined drafting process",
      "Generic or improvised introductions",
      "Contextual drafts reviewed inconsistently",
      "Routinely review truthful contextual drafts",
      "Document review criteria and examples",
      "Tested drafting and review process another operator can apply"
    ]
  ],
  [
    "take-offline",
    "Take the conversation offline",
    "Plan one appropriate human conversation.",
    "/resources/#framework",
    [
      "No human handoff",
      "Improvised handoff",
      "Defined channels used inconsistently",
      "Routinely plan appropriate human conversations",
      "Document and practice the handoff",
      "Tested handoff another operator can demonstrate"
    ]
  ],
  [
    "implement-followup",
    "Implement disciplined follow-up",
    "Review next actions, preferences and suppression; reserve time for relationship work.",
    "/tools/activity-planner/",
    [
      "No follow-up controls",
      "Ad hoc reminders",
      "Next actions and preferences inconsistently tracked",
      "Routinely track next actions and respect opt-outs",
      "Document ownership, suppression and review",
      "Tested follow-up process another operator can apply"
    ]
  ],
  [
    "observe-results",
    "Observe the results",
    "Model a scenario and separately review actual cohort results.",
    "/",
    [
      "No consistent measurement",
      "Informal counts",
      "Defined metrics measured inconsistently",
      "Routinely measure activity and outcomes with denominators",
      "Document cohort review and experiments",
      "Tested measurement process another operator can reproduce"
    ]
  ],
  [
    "normalize-process",
    "Normalize and duplicate the process",
    "Document and test one repeatable procedure.",
    "/resources/academy/",
    [
      "No repeatable procedure",
      "Workflow exists in memory",
      "Basic procedures inconsistently applied",
      "Routinely follow defined procedures",
      "Document and review the workflow",
      "Tested transferable workflow another operator can teach"
    ]
  ]
];
const disclaimer="Illustrative, unvalidated operational self-assessment (v0.1). Not a credit score, readiness certification, earnings prediction or funding eligibility assessment.";
function assess(ratings){
 if(!Array.isArray(ratings)||ratings.length!==8||Array.from(ratings).some(x=>!Number.isInteger(x)||x<0||x>5))return null;
 const score=ratings.reduce((a,b)=>a+b,0)*2.5;
 return {score,weakest:score===100?[]:stages.filter((s,i)=>ratings[i]===Math.min(...ratings))};
}
function summary(ratings){const r=assess(ratings);if(!r)return '';return ['TRACTION Score: '+r.score+'/100',disclaimer,...stages.map((s,i)=>s[1]+': '+ratings[i]+'/5'),r.weakest.length?'Next action: '+r.weakest[0][2]+'\nEqually lowest: '+r.weakest.map(s=>s[1]).join('; '):'Maintain and independently review your process.'].join('\n');}
if(typeof module!=='undefined')module.exports={stages,assess,summary,disclaimer};
