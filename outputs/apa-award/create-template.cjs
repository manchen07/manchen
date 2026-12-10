const fs = require('fs');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,PageBreak,Footer,PageNumber}=require('C:/Users/mc62889/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/docx');
const p=(text,opts={})=>new Paragraph({...opts,children:[new TextRun(text)]});
const h=(text)=>p(text,{heading:HeadingLevel.HEADING_2});
const body=[
p('Dissertation Award Abstract',{heading:HeadingLevel.TITLE}),
p('Anne Anastasi Dissertation Award | APA Division 5'),
p('Adjusting for Selective Reporting Bias in Meta-Analysis with Dependent Effect Sizes',{bold:true}),
p('Man Chen | University of Wisconsin–Madison | Dissertation completed in 2024'),
p('WORKING TEMPLATE — Replace bracketed prompts with prose. Suggested total: 1,600 words; required range: 1,000–2,000 words. Word allocations and formatting are editorial suggestions, not award requirements. Remove these instructions before submission.',{spacing:{after:200}}),
p('Summary',{heading:HeadingLevel.HEADING_1}),
h('1. Problem and methodological gap — 180 words'),
p('[Explain why trustworthy meta-analytic conclusions matter for psychological science and evidence-based practice. Describe selective reporting and dependence among effect sizes in accessible terms. Explain why addressing only one of these problems is insufficient. Close with the specific gap your dissertation addresses.]'),
p('Possible opening: “Meta-analysis informs psychological theory and practice, but its conclusions can be distorted when primary studies selectively report results and contribute multiple, statistically dependent effect sizes.”'),
h('2. Overall objective and integrated approach — 100 words'),
p('[State the dissertation’s overarching objective. Introduce the three connected studies: adapting adjustment methods, evaluating alternative selection mechanisms, and translating findings into usable guidance. Explain the logic connecting them rather than listing chapter titles.]'),
h('3. Study 1: Methodological development and evaluation — 300 words'),
p('[Identify your original contribution: the CHE-ISCW weighting scheme and adaptations of regression-based adjustment methods within a robust variance estimation framework. Briefly explain what the weighting achieves. Describe the simulation design and comparison criteria: bias, root mean squared error, and confidence interval coverage. Present the principal findings, including trade-offs between bias reduction and uncertainty estimation. Specify the conditions supporting each claim.]'),
p('Drafting check: Distinguish existing robust variance estimation methods from your new weighting and adaptations. Avoid implying that every adaptation outperformed every comparator under all conditions.'),
new Paragraph({children:[new PageBreak()]}),
p('Dissertation Award Abstract | Working Template',{heading:HeadingLevel.HEADING_2}),
h('4. Study 2: Selection mechanisms and limits of robustness — 250 words'),
p('[Explain why selection based only on statistical significance does not cover every plausible reporting process. Distinguish outcome-level suppression from study-level suppression. Describe the alternative mechanisms and simulation goals. Highlight how method performance depends on the selection process and the criterion evaluated. Explain what the absence of a universally adequate method teaches researchers.]'),
p('Drafting check: Selection severity was not formally equated across mechanisms. Avoid claiming a definitive ranking across equally severe selection processes.'),
h('5. Study 3: Translation into research practice — 170 words'),
p('[Describe the R tutorial and its two applied examples: gaming disorder interventions and the association between spatial skills and mathematics performance. Explain how the tutorial helps researchers implement methods, compare estimates and uncertainty, and interpret disagreement. Highlight the importance of sensitivity to influential studies and the assumptions underlying each approach.]'),
p('Broader Theoretical and Applied Relevance',{heading:HeadingLevel.HEADING_1}),
h('6. Contributions to quantitative methods and psychological science — 400 words'),
p('[Develop two or three paragraphs explaining why the dissertation matters beyond its particular simulations. Methodological contribution: jointly addressing dependence and selective reporting. Conceptual contribution: showing why the assumed reporting process and evaluation criterion matter. Applied contribution: making these issues accessible through code and worked examples. Connect each contribution to a concrete implication for psychological evidence synthesis, theory evaluation, or intervention research.]'),
p('[Explain the future research enabled by the work, such as dependence-aware selection models and calibration of selection mechanisms. If mentioning publications, software use, or uptake, include only verified evidence and distinguish subsequent dissemination from the dissertation’s original findings.]'),
h('7. Closing contribution statement — 200 words'),
p('[Synthesize the contribution across the three studies. State what researchers can now do or understand better, while acknowledging limits under strong selection and uncertainty about the reporting process. End with the dissertation’s importance for more credible cumulative psychological science. Avoid repeating the chapter summaries or making unsupported claims about impact.]'),
p('Before submitting: Replace all prompts; check the final word count; verify citations and publication details; retain clear distinctions between findings and future directions. The award asks for a summary and broader relevance; these subheadings are optional.'),
p('Requirements source: https://www.apadivisions.org/division-5/awards/anastasi-dissertation (checked November 24, 2026).')
];
const doc=new Document({styles:{default:{document:{run:{font:'Calibri',size:22},paragraph:{spacing:{after:100,line:260}}}}},sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:900,bottom:900,left:1080,right:1080}}},footers:{default:new Footer({children:[new Paragraph({children:[new TextRun('Man Chen | Working template | '),new TextRun({children:[PageNumber.CURRENT]})]})]})},children:body}]});
Packer.toBuffer(doc).then(b=>fs.writeFileSync('outputs/apa-award/Dissertation-summary-Chen-template.docx',b));

