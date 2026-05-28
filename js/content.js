/* ================================================================
   KIU-Learners Pace v2 — Course Content
   5 CBC/CBE-Aligned Units | Kampala International University
   Authors: Adewusi, M.A. & Malinga, R.B. (2025)
   ================================================================ */

function unit(id,code,title,icon,color,desc,credits,modules){
  return {id,code,title,icon,color,description:desc,credits,modules,
    practical:{title:title+" Practical",description:"Apply "+title+" concepts in a structured practical assessment."}};
}
function mod(id,title,desc,icon,dur,outcomes,content,quiz){
  return {id,title,description:desc,icon,duration:dur,outcomes,content,quiz};
}
function q(id,question,options,correct,hint,hs,explanation){
  return {id,question,options,correct,hint,hintSection:hs,explanation};
}

const H = s => `<div class="reading-content">${s}</div>`;
const CBE = items => `<div class="cbe-banner"><span class="cbe-label">📋 CBE Competencies</span><ul>${items.map(i=>`<li>${i}</li>`).join('')}</ul></div>`;
const SEC = (id,n,t) => `<h2 id="${id}" class="section-anchor">${n} ${t}</h2>`;
const HL = t => `<div class="highlight-box">${t}</div>`;
const SUM = items => `<div class="module-summary"><h3>📚 Module Summary</h3><ul>${items.map(i=>`<li>${i}</li>`).join('')}</ul></div>`;
const TBL = (headers,rows) => `<table><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

window.UNITS = [

/* ══ UNIT 1: MIS ══ */
unit("MIS2101","MIS 2101","Management Information Systems","🖥️","#1a6b3c",
"Explore the strategic role of information systems in modern organisations.",3,[
mod(1,"Introduction to MIS","Foundations, evolution and strategic significance of MIS.","🏢","~75 mins",
["Define MIS and explain its components","Trace the historical evolution of MIS","Describe six key roles of MIS","Apply ethical principles to MIS"],
H(CBE(["Define and contextualise MIS within business environments","Analyse the historical evolution of information systems","Evaluate ethical implications of MIS practice"])+
SEC("s1-1","1.1","Overview of MIS")+
"<p>Management Information Systems (MIS) integrate people, processes, and technology to collect, process, store and distribute information for effective decision-making. MIS transforms raw data into actionable intelligence that drives competitive advantage.</p>"+
HL("<strong>📌 Working Definition:</strong> MIS encompasses systems designed to collect, process, store, and distribute information to support managerial decision-making — integrating technology, people, and processes.")+
SEC("s1-2","1.2","Historical Evolution")+
TBL(["Era","Development","Significance"],[
["1950s","Electronic Data Processing","Automated routine tasks"],
["1960s","Decision Support Systems (DSS)","Interactive decision support"],
["1970s–80s","Enterprise Resource Planning","Unified business functions"],
["1990s","Web & CRM Systems","Customer management revolution"],
["2000s","Business Intelligence","Advanced analytics"],
["2010s–20s","AI, Cloud, IoT, Big Data","Intelligent automation"]
])+
SEC("s1-3","1.3","Six Roles of MIS in Organisations")+
"<ul><li><strong>Enhanced Decision-Making:</strong> Real-time data enables proactive choices.</li><li><strong>Communication &amp; Collaboration:</strong> Bridges departments via shared platforms.</li><li><strong>Resource Optimisation:</strong> Reduces redundancies and improves efficiency.</li><li><strong>Performance Monitoring:</strong> Tracks KPIs for continuous improvement.</li><li><strong>Customer Relationship Management:</strong> Personalises products and services.</li><li><strong>Security &amp; Control:</strong> Protects sensitive organisational data.</li></ul>"+
SEC("s1-4","1.4","Ethical Considerations")+
"<p>Ethical MIS practice encompasses: data privacy, transparency, accuracy, security, equitable access, and responsible AI deployment.</p>"+
"<blockquote>Continuous ethical awareness is vital for MIS professionals — data stewardship is both a technical and moral responsibility. — Adewusi &amp; Malinga (2025)</blockquote>"+
SUM(["MIS integrates technology, people and processes for decision support","Evolution spans 1950s EDP to modern AI-driven systems","Six key roles: decision support, communication, resource optimisation, monitoring, CRM, security","Ethical practice is foundational to responsible MIS"])),
[q("q1-1","Which decade saw the emergence of Decision Support Systems (DSS)?",["1950s","1960s","1980s","2000s"],1,"Check Section 1.2 evolution table.","s1-2","DSS emerged in the 1960s, providing interactive ad-hoc support to decision-makers."),
q("q1-2","Which of the following is NOT a key role of MIS?",["Resource Optimisation","Performance Monitoring","Product Manufacturing","Security & Control"],2,"Section 1.3 lists six roles of MIS.","s1-3","Product Manufacturing is not an MIS role. The six roles are decision-making, communication, resource optimisation, monitoring, CRM, and security."),
q("q1-3","MIS integrates which three elements?",["Hardware, software, and networks","Technology, people, and processes","Data, information, and knowledge","Input, processing, and output"],1,"Review the highlighted working definition in Section 1.1.","s1-1","MIS integrates technology, people, and processes to support organisational decision-making."),
q("q1-4","What unified business functions in the 1970s–80s?",["Decision Support Systems","Electronic Data Processing","Enterprise Resource Planning","Business Intelligence Tools"],2,"Look at the evolution table in Section 1.2.","s1-2","Enterprise Resource Planning (ERP) unified business functions — from finance to HR — under a single cohesive platform."),
q("q1-5","Which ethical principle requires informing users about data collection practices?",["Data Accuracy","Security","Transparency","Equitable Access"],2,"Section 1.4 discusses transparency.","s1-4","Transparency requires organisations to clearly communicate what data is collected, how it is used, and with whom it is shared.")]),

mod(2,"Types of Information Systems","TPS, MIS, DSS, EIS and their organisational roles.","🔷","~60 mins",
["Classify the main types of information systems","Compare TPS, MIS, DSS and EIS","Match IS types to organisational levels","Evaluate IS selection criteria"],
H(CBE(["Classify and compare the major types of information systems","Match IS types to appropriate organisational contexts"])+
SEC("s2-1","2.1","The IS Hierarchy")+
TBL(["Level","System Type","Users","Purpose"],[["Operational","TPS","Clerks, operators","Record daily transactions"],["Tactical","MIS / DSS","Middle managers","Monitor, control, decide"],["Strategic","EIS / ESS","Senior executives","Strategic planning"]])+
SEC("s2-2","2.2","Transaction Processing Systems (TPS)")+
"<p>TPS handle routine day-to-day transactions — sales orders, payroll, inventory updates. Characteristics: high volume, structured data, reliability, and accuracy.</p>"+
HL("<strong>Key TPS Characteristics:</strong> High volume | Structured data | Real-time or batch | High reliability | Operational level")+
SEC("s2-3","2.3","Decision Support Systems (DSS)")+
"<p>DSS assist managers with semi-structured decisions using data, analytical models, and user interfaces. They support what-if analysis and are more flexible than TPS.</p>"+
SEC("s2-4","2.4","Executive Information Systems (EIS)")+
"<p>EIS serve senior management with summarised, graphical information for strategic decisions. Features: drill-down capabilities, exception reporting, and external data integration.</p>"+
SUM(["IS types form a hierarchy matching organisational levels","TPS handle high-volume routine transactions at operational level","DSS support semi-structured decisions with analytical models","EIS provide strategic executives with summarised intelligence"])),
[q("q2-1","Which information system primarily serves the operational level?",["Executive Information System","Decision Support System","Transaction Processing System","Knowledge Management System"],2,"Section 2.1 shows the IS hierarchy.","s2-1","TPS serves the operational level, handling routine high-volume transactions."),
q("q2-2","What distinguishes a DSS from a TPS?",["DSS handles higher transaction volumes","DSS supports semi-structured decisions with what-if analysis","DSS is used only by senior executives","DSS processes structured data in batch mode"],1,"See Section 2.3 on Decision Support Systems.","s2-3","DSS are flexible and support semi-structured decisions using what-if analysis, unlike TPS which handle structured routine transactions."),
q("q2-3","Which feature is characteristic of EIS?",["High-volume batch processing","Drill-down capabilities and exception reporting","Payroll and inventory management","SQL query interfaces"],correct:1, hint:"Review Section 2.4 on EIS features.",hintSection:"s2-4",explanation:"EIS feature drill-down capabilities and exception reporting for senior strategic decision-makers."},
q("q2-4","A bank ATM is an example of:",["EIS","DSS","KMS","TPS"],3,"Section 2.2 gives TPS examples.","s2-2","Bank ATMs are TPS — they handle routine structured transactions in high volumes."),
q("q2-5","Knowledge Management Systems primarily:",["Process daily sales transactions","Capture, store, and distribute organisational knowledge","Generate executive strategic reports","Support what-if scenario analysis"],1,"KMS definition in Section 2.1.","s2-1","KMS capture, store and distribute organisational knowledge to leverage intellectual capital.")]),

mod(3,"Data, Information and Knowledge","The DIKW hierarchy and information quality.","📊","~55 mins",
["Distinguish data, information, knowledge and wisdom","Apply the DIKW pyramid","Evaluate information quality","Design information flows"],
H(CBE(["Distinguish DIKW levels","Apply DIKW to analyse organisational needs","Evaluate information quality using six dimensions"])+
SEC("s3-1","3.1","The DIKW Hierarchy")+
TBL(["Level","Definition","Example"],[["<strong>Data</strong>","Raw unprocessed facts","45,000 — 25 — KIU/001"],["<strong>Information</strong>","Processed contextualised data","Student KIU/001 scored 45,000 UGX"],["<strong>Knowledge</strong>","Applied information with understanding","Students below threshold need bursary"],["<strong>Wisdom</strong>","Insight-driven judgment","Financial aid policy decision"]])+
HL("<strong>💡 Key Insight:</strong> Data without context is meaningless. Information without application is wasted. Knowledge without wisdom leads to poor decisions.")+
SEC("s3-2","3.2","Six Information Quality Dimensions")+
"<ul><li><strong>Accuracy:</strong> Free from errors; reflects reality.</li><li><strong>Timeliness:</strong> Available when needed.</li><li><strong>Completeness:</strong> Contains all necessary data.</li><li><strong>Relevance:</strong> Applicable to the decision at hand.</li><li><strong>Consistency:</strong> Uniform across systems.</li><li><strong>Accessibility:</strong> Available to authorised users.</li></ul>"+
SEC("s3-3","3.3","Information Flows")+
"<p>Information flows in three directions: <strong>vertical</strong> (hierarchy for reporting/directives), <strong>horizontal</strong> (across departments for coordination), and <strong>external</strong> (organisation and its environment).</p>"+
SUM(["DIKW transforms raw data through four progressive stages to wisdom","Six quality dimensions: accuracy, timeliness, completeness, relevance, consistency, accessibility","Information flows vertically, horizontally, and externally"])),
[q("q3-1","Which DIKW level represents applied information with understanding?",["Data","Information","Knowledge","Wisdom"],2,"Review Section 3.1 DIKW table.","s3-1","Knowledge is information applied with understanding — going beyond facts to insight that can solve problems."),
q("q3-2","Which quality dimension refers to information being available when needed?",["Accuracy","Timeliness","Completeness","Relevance"],1,"Section 3.2 defines six quality dimensions.","s3-2","Timeliness means information is available at the moment needed — outdated information can be as problematic as inaccurate information."),
q("q3-3","Coordination information flowing across departments is called:",["Vertical flow","External flow","Horizontal flow","Structural flow"],2,"Section 3.3 describes three information flow directions.","s3-3","Horizontal flow occurs across departments for coordination — contrasted with vertical and external flows."),
q("q3-4","The highest level in the DIKW hierarchy is:",["Data","Knowledge","Information","Wisdom"],3,"The DIKW table in Section 3.1 shows all four levels.","s3-1","Wisdom is the highest level — insight-driven judgment that guides sound decision-making based on accumulated knowledge."),
q("q3-5","Which quality dimension ensures information is the same across all systems?",["Accuracy","Timeliness","Relevance","Consistency"],3,"Section 3.2 lists the six quality dimensions.","s3-2","Consistency ensures information is uniform across systems and reports — preventing contradictory data in different parts of the organisation.")]),

mod(4,"Systems Analysis and Design","SDLC, prototyping and development approaches.","⚙️","~65 mins",
["Explain SDLC phases","Compare waterfall and agile","Apply requirements analysis","Evaluate prototyping strategies"],
H(CBE(["Apply the System Development Life Cycle","Compare development methodologies","Conduct basic requirements analysis"])+
SEC("s4-1","4.1","The SDLC — Five Phases")+
TBL(["Phase","Key Activities","Output"],[
["1. Planning","Feasibility study, project scope","Project plan"],
["2. Analysis","Requirements gathering, current system review","Requirements specification"],
["3. Design","System architecture, UI, database design","Design documents"],
["4. Implementation","Coding, testing, documentation","Working system"],
["5. Maintenance","Bug fixes, updates, enhancements","Updated system"]
])+
SEC("s4-2","4.2","Waterfall vs Agile")+
HL("<strong>Waterfall:</strong> Sequential phases; suits stable requirements, regulatory environments.<br><strong>Agile:</strong> Iterative sprints; suits evolving requirements, user-centric products.")+
SEC("s4-3","4.3","Requirements Analysis")+
"<p>Identifies what the system must do (<strong>functional</strong>) and how it must perform (<strong>non-functional</strong>). Techniques: interviews, surveys, observation, document analysis, prototyping.</p>"+
SEC("s4-4","4.4","Prototyping Types")+
"<p><strong>Throwaway:</strong> Built to explore, then discarded. <strong>Evolutionary:</strong> Refined into final system. <strong>Rapid:</strong> Quick mock-ups for UI feedback.</p>"+
SUM(["SDLC provides a 5-phase framework: planning, analysis, design, implementation, maintenance","Waterfall suits stable requirements; Agile suits evolving environments","Functional vs non-functional requirements must both be captured","Three prototyping types: throwaway, evolutionary, rapid"])),
[q("q4-1","In which SDLC phase is the feasibility study conducted?",["Analysis","Design","Planning","Implementation"],2,"The SDLC table in Section 4.1 shows activities per phase.","s4-1","The feasibility study occurs in Planning — determining technical, financial, and operational viability."),
q("q4-2","Which methodology delivers working software in short iterative cycles?",["Waterfall","Spiral","Agile","Prototype"],2,"Section 4.2 compares Waterfall and Agile.","s4-2","Agile uses iterative sprints to deliver working software in short cycles, enabling rapid response to changing requirements."),
q("q4-3","A prototype built to explore ideas and then discarded is:",["Evolutionary","Rapid","Throwaway","Structural"],2,"Section 4.4 describes prototyping types.","s4-4","Throwaway prototyping creates models purely for early feedback — the prototype is not refined into the final system."),
q("q4-4","Which SDLC phase produces the requirements specification?",["Planning","Analysis","Design","Maintenance"],1,"Check the SDLC table outputs in Section 4.1.","s4-1","The Analysis phase produces the requirements specification — a detailed document of what the system must do."),
q("q4-5","Non-functional requirements describe:",["What the system must do","Who uses the system","How the system must perform","When the system is deployed"],2,"Section 4.3 distinguishes functional from non-functional.","s4-3","Non-functional requirements describe how the system performs — speed, security, reliability, and scalability.")]),

mod(5,"Emerging Technologies in MIS","AI, cloud computing, IoT and blockchain.","🚀","~70 mins",
["Describe emerging technologies affecting MIS","Analyse AI and ML applications","Evaluate cloud computing models","Assess IoT implications"],
H(CBE(["Analyse AI and ML impact on information systems","Evaluate cloud computing deployment models","Assess IoT data management implications"])+
SEC("s5-1","5.1","AI and Machine Learning in MIS")+
"<p>AI enables pattern recognition, NLP, and intelligent decision-making. ML allows systems to improve through experience. Applications: predictive analytics, intelligent search, automated reporting, chatbots.</p>"+
HL("<strong>AI Applications in MIS:</strong> Predictive forecasting | Fraud detection | Personalised dashboards | Natural language queries | Automated data quality")+
SEC("s5-2","5.2","Cloud Computing Models")+
TBL(["Model","Description","Example"],[
["IaaS","Virtualised computing infrastructure","AWS EC2, Microsoft Azure"],
["PaaS","Development platform environment","Google App Engine, Heroku"],
["SaaS","Ready-to-use software applications","Google Workspace, Salesforce"]
])+
SEC("s5-3","5.3","IoT and Big Data")+
"<p>IoT connects physical devices generating real-time data streams. For MIS: real-time monitoring, predictive maintenance, supply chain visibility. Big Data platforms (Hadoop, Spark) analyse this data.</p>"+
SEC("s5-4","5.4","Blockchain and Data Integrity")+
"<p>Blockchain provides a decentralised, immutable ledger. In MIS: enhances data integrity, supply chain transparency, secure identity management. Distributed nature eliminates single points of failure.</p>"+
SUM(["AI and ML transform MIS through predictive analytics and intelligent automation","Cloud: three service models IaaS, PaaS, SaaS; three deployment: public, private, hybrid","IoT generates real-time streams requiring Big Data platforms","Blockchain: immutable distributed ledger enhances data integrity"])),
[q("q5-1","Which cloud model provides ready-to-use software delivered over the internet?",["IaaS","PaaS","SaaS","DaaS"],2,"Section 5.2 describes the three cloud service models.","s5-2","SaaS delivers ready-to-use applications — Google Workspace and Salesforce are examples."),
q("q5-2","What makes blockchain valuable for MIS data integrity?",["Centralised storage","Immutable distributed ledger","High processing speed","Low storage cost"],1,"Section 5.4 discusses blockchain features.","s5-4","Blockchain's immutable distributed ledger ensures data cannot be altered retroactively."),
q("q5-3","Machine Learning allows systems to:",["Store larger datasets","Improve performance through experience without explicit programming","Connect physical devices to the internet","Virtualise computing resources"],1,"Section 5.1 defines ML in MIS context.","s5-1","ML allows systems to learn and improve from experience — identifying patterns without being explicitly programmed."),
q("q5-4","IoT generates which type of data?",["Structured batch data","Real-time data streams","Historical transaction records","Manual survey data"],1,"Section 5.3 describes IoT data generation.","s5-3","IoT generates vast real-time data streams from sensors — requiring Big Data platforms like Hadoop and Spark."),
q("q5-5","A hybrid cloud combines:",["IaaS and SaaS","Public and private cloud infrastructure","AI and IoT systems","Blockchain and cloud storage"],1,"Section 5.2 describes cloud deployment models.","s5-2","Hybrid cloud combines public (shared) and private (dedicated) infrastructure, giving organisations flexibility and control.")])
]),

/* ══ UNIT 2: Research Methods ══ */
unit("RES2201","RES 2201","Research Methods","🔬","#1a4a8a",
"Master the principles and practices of academic and applied research.",3,[
mod(1,"Introduction to Research","Nature, types and importance of research.","🔍","~60 mins",
["Define research and its purpose","Classify research by type","Apply the scientific method","Evaluate good research characteristics"],
H(CBE(["Define research and differentiate types","Apply the scientific method to computing inquiry","Evaluate rigorous ethical research"])+
SEC("r1-1","1.1","What is Research?")+
"<p>Research is a systematic, disciplined inquiry aimed at discovering new knowledge, validating existing knowledge, or solving practical problems. It is characterised by objectivity, precision, verifiability, and ethical conduct.</p>"+
HL("<strong>📌 Definition:</strong> Research is a systematic process of inquiry that uses validated methods to discover, interpret, and revise facts, events, behaviours, and theories.")+
SEC("r1-2","1.2","Types of Research")+
TBL(["Type","Purpose","Example"],[
["Basic/Pure","Expand theoretical knowledge","Studying algorithm complexity"],
["Applied","Solve practical problems","Developing a hospital MIS"],
["Quantitative","Measure and analyse numerical data","Survey of 500 IT users"],
["Qualitative","Explore meaning and experience","Interviews with system admins"],
["Mixed Methods","Combine quantitative and qualitative","Survey + focus groups"]
])+
SEC("r1-3","1.3","The Scientific Method")+
"<p><strong>Observation → Question → Hypothesis → Experimentation → Analysis → Conclusion → Publication</strong>. Each step builds on the previous for logical, verifiable inquiry.</p>"+
SEC("r1-4","1.4","Characteristics of Good Research")+
"<ul><li><strong>Purposeful:</strong> Addresses a clear, significant problem.</li><li><strong>Rigorous:</strong> Uses validated methods.</li><li><strong>Testable:</strong> Hypotheses can be confirmed or refuted.</li><li><strong>Replicable:</strong> Can be repeated by other researchers.</li><li><strong>Precise:</strong> Uses exact definitions and measurements.</li><li><strong>Ethical:</strong> Respects participants and upholds integrity.</li></ul>"+
SUM(["Research is systematic disciplined inquiry for knowledge generation","Five types: basic, applied, quantitative, qualitative, mixed methods","Scientific method: 7-step framework for inquiry","Good research: purposeful, rigorous, testable, replicable, precise, ethical"])),
[q("rq1-1","Developing a hospital MIS is best classified as:",["Basic research","Applied research","Historical research","Descriptive research"],1,"Section 1.2 defines applied research.","r1-2","Applied research solves practical problems — developing a hospital MIS directly addresses a real-world operational need."),
q("rq1-2","Which step immediately follows hypothesis formulation in the scientific method?",["Observation","Analysis","Experimentation","Publication"],2,"Section 1.3 lists the scientific method steps.","r1-3","After forming a hypothesis, experimentation tests it — providing empirical evidence for analysis and conclusion."),
q("rq1-3","A survey of 500 IT users measuring adoption rates is:",["Qualitative","Mixed methods","Quantitative","Exploratory"],2,"Check the research types table in Section 1.2.","r1-2","Quantitative research measures numerical data — a survey producing adoption rate statistics is a classic example."),
q("rq1-4","Which characteristic requires that other researchers can repeat the study?",["Purposeful","Precise","Ethical","Replicable"],3,"Section 1.4 lists six characteristics of good research.","r1-4","Replicability ensures research can be independently verified — a cornerstone of scientific credibility."),
q("rq1-5","Mixed methods research combines:",["Basic and applied research","Primary and secondary data","Quantitative and qualitative approaches","Surveys and experiments"],2,"Section 1.2 defines mixed methods.","r1-2","Mixed methods combines quantitative (numerical measurement) and qualitative (meaning/experience) approaches for richer insight.")]),

mod(2,"Literature Review","Finding, evaluating and synthesising academic sources.","📖","~65 mins",
["Conduct systematic database searches","Evaluate source credibility","Synthesise literature to identify gaps","Write a structured literature review"],
H(CBE(["Conduct systematic academic database searches","Critically evaluate source credibility","Synthesise literature to identify research gaps"])+
SEC("r2-1","2.1","Purpose of a Literature Review")+
"<p>A literature review surveys existing scholarly work to: establish context, identify gaps, avoid duplication, refine research questions, and justify methodology. It is a critical synthesis — not merely a summary.</p>"+
SEC("r2-2","2.2","Searching Academic Databases")+
"<p>Key databases: <strong>Google Scholar</strong>, <strong>IEEE Xplore</strong>, <strong>ACM Digital Library</strong>, <strong>Scopus</strong>, <strong>Web of Science</strong>. Use Boolean operators (AND, OR, NOT), truncation (*), and phrase searching (\"\").</p>"+
HL('<strong>Search Example:</strong> "management information system*" AND ("decision making" OR "organisational performance") NOT "healthcare"')+
SEC("r2-3","2.3","The CRAAP Test")+
TBL(["Criterion","Question"],[
["<strong>C</strong>urrency","Is the source recent enough?"],
["<strong>R</strong>elevance","Does it address your question?"],
["<strong>A</strong>uthority","Is the author/publisher credible?"],
["<strong>A</strong>ccuracy","Is information supported by evidence?"],
["<strong>P</strong>urpose","Why was this source created?"]
])+
SEC("r2-4","2.4","Structuring a Literature Review")+
"<p>Common structures: <strong>Thematic</strong> (grouped by concept), <strong>Chronological</strong> (historical progression), <strong>Methodological</strong> (by research approach). Each section must synthesise — not just describe — highlighting agreements, contradictions, and gaps.</p>"+
SUM(["Literature reviews establish context, identify gaps, justify methodology","Boolean operators improve database search efficiency","CRAAP test evaluates Currency, Relevance, Authority, Accuracy, Purpose","Reviews can be thematic, chronological, or methodological"])),
[q("rq2-1","The primary purpose of a literature review is to:",["Summarise every article on a topic","Establish context, identify gaps, and justify methodology","List all authors who researched the area","Prove the researcher has read widely"],1,"Section 2.1 explains the purpose of literature reviews.","r2-1","A literature review establishes context, identifies research gaps, avoids duplication, refines questions, and justifies methodology."),
q("rq2-2","In the CRAAP test, Authority assesses:",["Whether information is accurate","Whether the author and publisher are credible","Whether the article is available online","Whether research uses appropriate methods"],1,"Section 2.3 presents the CRAAP test criteria.","r2-3","Authority assesses the credibility of the author and publisher — peer-reviewed journals and established experts carry higher authority."),
q("rq2-3","Which Boolean operator narrows a search by excluding terms?",["AND","OR","NOT","WITH"],2,"Section 2.2 explains Boolean operators.","r2-2","NOT excludes results containing the specified term — useful for eliminating irrelevant subject areas."),
q("rq2-4","A literature review organised by historical progression uses which structure?",["Thematic","Methodological","Chronological","Analytical"],2,"Section 2.4 describes three literature review structures.","r2-4","Chronological structure organises literature by historical progression — tracing how ideas evolved over time."),
q("rq2-5","IEEE Xplore and ACM Digital Library are:",["Reference management software","General search engines","Specialist academic databases","Open-access repositories"],2,"Section 2.2 lists key academic databases.","r2-2","IEEE Xplore and ACM Digital Library are specialist academic databases for computing and technology research.")]),

mod(3,"Research Design and Methodology","Philosophical foundations and research frameworks.","📐","~70 mins",
["Explain research philosophy positions","Design research frameworks","Distinguish research strategies","Select data collection methods"],
H(CBE(["Articulate research philosophy and its implications","Design appropriate research frameworks","Select and justify research strategies"])+
SEC("r3-1","3.1","Research Philosophy")+
"<p><strong>Positivism:</strong> Reality is objective, measurable — favours quantitative. <strong>Interpretivism:</strong> Reality is socially constructed — favours qualitative. <strong>Pragmatism:</strong> Research question determines method — enables mixed methods.</p>"+
SEC("r3-2","3.2","Research Approaches")+
TBL(["Approach","Direction","Basis"],[
["Deductive","Theory → Data → Confirmation","Tests existing theory"],
["Inductive","Data → Patterns → Theory","Generates new theory"],
["Abductive","Data ↔ Theory (iterative)","Seeks best explanation"]
])+
SEC("r3-3","3.3","Research Strategies")+
"<ul><li><strong>Survey:</strong> Standardised data from large samples.</li><li><strong>Case Study:</strong> In-depth investigation of a bounded phenomenon.</li><li><strong>Experiment:</strong> Controls variables to establish causality.</li><li><strong>Action Research:</strong> Researcher participates in change while studying it.</li><li><strong>Grounded Theory:</strong> Generates theory from systematic qualitative data.</li></ul>"+
SUM(["Positivism → quantitative; interpretivism → qualitative; pragmatism → mixed","Deductive tests theory; inductive generates theory; abductive seeks best explanation","Five strategies: survey, case study, experiment, action research, grounded theory","Research design must be internally consistent across all components"])),
[q("rq3-1","A researcher believing reality is objective and measurable adopts:",["Interpretivism","Pragmatism","Positivism","Constructivism"],2,"Section 3.1 describes the three philosophy positions.","r3-1","Positivism holds that reality is objective and measurable — it favours quantitative methods."),
q("rq3-2","Which approach moves from data to patterns to theory?",["Deductive","Abductive","Inductive","Descriptive"],2,"Section 3.2 presents research approaches.","r3-2","Inductive reasoning moves from specific observations → patterns → theory generation."),
q("rq3-3","Which strategy is best for establishing causality?",["Survey","Case Study","Grounded Theory","Experiment"],3,"Section 3.3 describes strategy strengths.","r3-3","Experiments control variables to isolate cause-and-effect relationships, providing strong internal validity."),
q("rq3-4","Action research is valuable because:",["It produces large statistical samples","The researcher participates in change while studying it","It generates theory from qualitative data","It controls all extraneous variables"],1,"Section 3.3 defines action research.","r3-3","Action research involves the researcher participating in organisational change — valuable for studying real interventions."),
q("rq3-5","A study collecting data at one point in time uses which time horizon?",["Longitudinal","Sequential","Cross-sectional","Retrospective"],2,"Section 3.4 mentions time horizon options.","r3-3","Cross-sectional studies collect data at a single point — contrasted with longitudinal studies tracking change over time.")]),

mod(4,"Data Collection Methods","Surveys, interviews, observation and secondary data.","📋","~65 mins",
["Design effective questionnaires","Conduct interviews","Apply observation techniques","Distinguish primary from secondary data"],
H(CBE(["Design effective data collection instruments","Apply appropriate interview techniques","Evaluate primary and secondary data sources"])+
SEC("r4-1","4.1","Primary vs Secondary Data")+
"<p><strong>Primary data:</strong> Collected first-hand by the researcher (surveys, interviews, observations). <strong>Secondary data:</strong> Existing data collected for another purpose (reports, databases). Primary is tailored but costly; secondary is economical but may not perfectly fit the research question.</p>"+
SEC("r4-2","4.2","Questionnaire Design")+
"<p>Principles: clarity, brevity, logical flow, appropriate scales, and pilot testing. Question types: closed (fixed options), open (free response), Likert scale (agree-disagree), ranking.</p>"+
HL("<strong>Likert Example:</strong> 'The MIS improved decision-making.' — Strongly Disagree (1) | Disagree (2) | Neutral (3) | Agree (4) | Strongly Agree (5)")+
SEC("r4-3","4.3","Interview Techniques")+
TBL(["Type","Structure","Best For"],[
["Structured","Fixed questions, fixed order","Comparison across respondents"],
["Semi-structured","Guide with probe questions","In-depth exploration"],
["Unstructured","Open conversation","Exploratory discovery"]
])+
SEC("r4-4","4.4","Observation")+
"<p><strong>Participant observation:</strong> Researcher joins the group being studied. <strong>Non-participant:</strong> Researcher observes without involvement. Recorded through field notes, video, or structured schedules.</p>"+
SUM(["Primary: first-hand; secondary: existing repurposed data","Effective questionnaires are clear, brief, logically ordered, pilot-tested","Interview types: structured, semi-structured, unstructured","Observation: participant vs non-participant approaches"])),
[q("rq4-1","Data collected first-hand for a specific study is:",["Secondary data","Archival data","Primary data","Empirical data"],2,"Section 4.1 defines primary and secondary data.","r4-1","Primary data is collected first-hand by the researcher — surveys, interviews, and experiments are common methods."),
q("rq4-2","A Likert scale measures:",["Numerical frequency","Demographic categories","Agreement-disagreement on a continuum","Ranked preferences"],2,"Section 4.2 defines Likert scale questions.","r4-2","Likert scales measure degree of agreement or disagreement — typically 1 (Strongly Disagree) to 5 (Strongly Agree)."),
q("rq4-3","Which interview type uses a guide with probe questions?",["Structured","Unstructured","Semi-structured","Focused"],2,"Section 4.3 compares interview types.","r4-3","Semi-structured interviews use a guide with room for probe questions — balancing consistency with flexibility."),
q("rq4-4","In participant observation, the researcher:",["Observes without involvement","Joins the group being studied","Conducts only online surveys","Uses fixed observation schedules only"],1,"Section 4.4 distinguishes observation types.","r4-4","In participant observation, the researcher joins the group — gaining insider perspective while recording observations."),
q("rq4-5","Which questionnaire design principle involves testing with a small sample first?",["Clarity","Brevity","Logical flow","Pilot testing"],3,"Section 4.2 lists questionnaire design principles.","r4-2","Pilot testing validates the questionnaire with a small sample — identifying ambiguous questions and flow problems before full deployment.")]),

mod(5,"Data Analysis and Report Writing","Analysing, interpreting and presenting research findings.","📈","~75 mins",
["Apply statistical analysis","Conduct thematic analysis","Interpret findings","Structure a formal research report"],
H(CBE(["Apply quantitative and qualitative analysis techniques","Interpret findings in relation to objectives","Write a formal research report to academic standards"])+
SEC("r5-1","5.1","Quantitative Data Analysis")+
TBL(["Statistic","Purpose","Tool"],[
["Mean/Median/Mode","Central tendency","Excel, SPSS"],
["Standard Deviation","Data spread","Excel, SPSS"],
["Correlation","Relationship strength","SPSS, R"],
["Regression","Prediction","SPSS, R"],
["Chi-square","Categorical association","SPSS, R"]
])+
SEC("r5-2","5.2","Qualitative Data Analysis")+
"<p><strong>Thematic analysis:</strong> Familiarisation → Coding → Theme identification → Review → Definition → Reporting. <strong>Content analysis:</strong> Systematically categorises communication content.</p>"+
SEC("r5-3","5.3","Research Report Structure")+
"<p><strong>Title Page | Abstract | Introduction | Literature Review | Methodology | Findings | Discussion | Conclusion | References | Appendices</strong></p>"+
SEC("r5-4","5.4","Presenting Findings")+
"<p>Bar charts (comparison), line graphs (trends), pie charts (proportions), scatter plots (correlation), tables (precise values). Visuals must be clearly labelled, referenced in text, and relevant to the research question.</p>"+
SUM(["Descriptive statistics summarise; inferential statistics generalise to populations","Thematic analysis: 6-step process familiarisation to reporting","Standard report: 10-section structure from title to appendices","Visualisation: appropriate chart types with clear labelling"])),
[q("rq5-1","Which measure describes how spread out values are around the mean?",["Median","Mode","Standard Deviation","Frequency"],2,"Section 5.1 lists descriptive statistics.","r5-1","Standard deviation measures the spread of data around the mean — higher SD indicates greater variability."),
q("rq5-2","Thematic analysis is primarily used to analyse:",["Numerical survey data","Statistical correlations","Qualitative data patterns","Database query results"],2,"Section 5.2 defines thematic analysis.","r5-2","Thematic analysis identifies patterns (themes) across qualitative data — such as interview transcripts or open-ended responses."),
q("rq5-3","Which report section interprets findings in relation to existing literature?",["Abstract","Methodology","Introduction","Discussion"],3,"Section 5.3 describes report section purposes.","r5-3","The Discussion section interprets findings in relation to the literature review — explaining what results mean and how they advance knowledge."),
q("rq5-4","Which chart type is most appropriate for trends over time?",["Pie chart","Bar chart","Line graph","Scatter plot"],2,"Section 5.4 matches chart types to uses.","r5-4","Line graphs are ideal for showing trends over time — connecting data points chronologically to reveal patterns of change."),
q("rq5-5","Inferential statistics allow researchers to:",["Describe data with tables","Generalise findings from a sample to a population","Code qualitative data into themes","Calculate central tendency"],1,"Section 5.1 contrasts descriptive and inferential.","r5-1","Inferential statistics make generalisations about populations based on sample data — using tests like t-tests, ANOVA, and regression.")])
]),

/* ══ UNIT 3: DBMS ══ */
unit("DBS2301","DBS 2301","Database Management Systems","🗄️","#6b2fa0",
"Design, implement and manage relational databases using SQL.",3,[
mod(1,"Introduction to Databases","Database concepts, DBMS architecture and data models.","💾","~60 mins",
["Define database and DBMS","Compare file systems with databases","Describe DBMS architecture","Classify data models"],
H(CBE(["Define databases and DBMS contrasting with file-based systems","Describe the three-level ANSI/SPARC architecture","Classify and compare major data models"])+
SEC("d1-1","1.1","What is a Database?")+
"<p>A database is an organised, persistent collection of related data for efficient retrieval and manipulation. A DBMS (Database Management System) is the software creating, managing, and controlling database access. Examples: MySQL, PostgreSQL, Oracle, SQL Server.</p>"+
HL("<strong>📌 Key Distinction:</strong> A database is the data store; the DBMS is the software managing it.")+
SEC("d1-2","1.2","File Systems vs DBMS")+
TBL(["Issue","File System","DBMS"],[
["Data redundancy","High — duplicated across files","Controlled — normalised storage"],
["Data inconsistency","Common","Managed via constraints"],
["Data sharing","Difficult","Built-in multi-user access"],
["Security","File-level only","Fine-grained access control"],
["Integrity","Application-enforced","DBMS-enforced constraints"]
])+
SEC("d1-3","1.3","DBMS Architecture (ANSI/SPARC)")+
"<p><strong>External level</strong> (user views) | <strong>Conceptual level</strong> (logical structure) | <strong>Internal level</strong> (physical storage). This separation enables data independence — changes at one level don't affect others.</p>"+
SEC("d1-4","1.4","Data Models")+
"<ul><li><strong>Hierarchical:</strong> Tree structure, parent-child relationships.</li><li><strong>Network:</strong> Graph structure, many-to-many relationships.</li><li><strong>Relational:</strong> Tables with rows and columns — dominant model.</li><li><strong>Object-Oriented:</strong> Data stored as objects with methods.</li><li><strong>NoSQL:</strong> Document, key-value, graph stores for unstructured data.</li></ul>"+
SUM(["DBMS manages databases solving file system problems","ANSI/SPARC: external, conceptual, internal levels","Relational model is dominant; NoSQL handles unstructured data"])),
[q("dq1-1","Which DBMS architecture level represents physical data storage?",["External level","Conceptual level","Internal level","Logical level"],2,"Section 1.3 describes ANSI/SPARC levels.","d1-3","The internal level describes physical data storage — file organisations, indexes, and storage structures."),
q("dq1-2","Which file system problem results from the same data stored in multiple places?",["Data inconsistency","Data redundancy","Data insecurity","Data isolation"],1,"Section 1.2 lists file system vs DBMS issues.","d1-2","Data redundancy occurs when the same data is duplicated across multiple files — wasting storage and risking inconsistency."),
q("dq1-3","MySQL and Oracle are examples of:",["Databases","Database Management Systems","Data warehouses","Data models"],1,"Section 1.1 defines DBMS with examples.","d1-1","MySQL and Oracle are DBMS — software systems that manage, create, and control access to databases."),
q("dq1-4","The relational data model organises data as:",["Trees with parent-child nodes","Graphs with many-to-many links","Tables with rows and columns","Objects with methods"],2,"Section 1.4 describes each data model structure.","d1-4","The relational model organises data in tables with rows (tuples) and columns (attributes) — the dominant database paradigm."),
q("dq1-5","Data independence in ANSI/SPARC means:",["Data is stored independently on each device","Changes at one level don't affect other levels","Data cannot be shared between users","Each user has their own copy"],1,"Section 1.3 explains the benefit of three-level architecture.","d1-3","Data independence means changes at one architectural level don't require changes at higher levels.")]),

mod(2,"Relational Database Model","Relations, keys, integrity and relational algebra.","🔗","~65 mins",
["Define relations, tuples, attributes","Identify and apply key types","Enforce integrity constraints","Apply relational algebra"],
H(CBE(["Define and apply relational model components","Enforce integrity constraints","Apply relational algebra to query data"])+
SEC("d2-1","2.1","Relational Model Components")+
"<p>A <strong>relation</strong> (table) is a set of tuples. Each <strong>tuple</strong> (row) is a unique record. Each <strong>attribute</strong> (column) has a domain. The <strong>schema</strong> defines structure; the <strong>instance</strong> is the actual data.</p>"+
SEC("d2-2","2.2","Key Types")+
TBL(["Key Type","Definition"],[
["Super Key","Any attribute(s) uniquely identifying a tuple"],
["Candidate Key","Minimal super key — no unnecessary attributes"],
["Primary Key","Chosen candidate key — cannot be NULL"],
["Foreign Key","References a primary key in another table"],
["Composite Key","Primary key made of two or more attributes"]
])+
SEC("d2-3","2.3","Integrity Constraints")+
"<p><strong>Entity integrity:</strong> No primary key attribute can be NULL. <strong>Referential integrity:</strong> Every foreign key value must match an existing primary key (or be NULL if optional).</p>"+
SEC("d2-4","2.4","Relational Algebra")+
"<ul><li><strong>SELECT (σ):</strong> Filters rows by condition</li><li><strong>PROJECT (π):</strong> Selects specific columns</li><li><strong>JOIN (⋈):</strong> Combines tables on matching attributes</li><li><strong>UNION (∪):</strong> Combines rows from two tables</li><li><strong>DIFFERENCE (−):</strong> Rows in first not in second</li></ul>"+
SUM(["Relations: tuples (rows) and attributes (columns) with defined domains","Five key types: super, candidate, primary, foreign, composite","Entity integrity: no NULL primary keys; referential: valid foreign key references","Relational algebra: SELECT, PROJECT, JOIN, UNION, DIFFERENCE"])),
[q("dq2-1","A candidate key is:",["Any attributes identifying a tuple","A minimal super key with no unnecessary attributes","The chosen primary key","A foreign key referencing another table"],1,"Section 2.2 defines each key type.","d2-2","A candidate key is a minimal super key — it uniquely identifies each tuple with no redundant attributes."),
q("dq2-2","Entity integrity requires that:",["Foreign keys reference valid primary keys","Primary key attributes cannot be NULL","All attributes have defined domains","Tables cannot have duplicate rows"],1,"Section 2.3 defines entity integrity.","d2-3","Entity integrity requires no primary key attribute can be NULL — ensuring every row is uniquely identifiable."),
q("dq2-3","Which relational algebra operation filters rows by a condition?",["PROJECT","JOIN","SELECT","UNION"],2,"Section 2.4 lists relational algebra operations.","d2-4","SELECT (σ) filters rows satisfying a specified condition — equivalent to WHERE in SQL."),
q("dq2-4","A foreign key in a relational database:",["Must never be NULL","References a primary key in another table","Is always a single attribute","Cannot be part of a composite key"],1,"Section 2.2 defines foreign keys.","d2-2","A foreign key references a primary key in another table — enforcing referential integrity between relations."),
q("dq2-5","Referential integrity is violated when:",["A primary key contains NULL","A foreign key references a non-existent primary key","Two tables have the same structure","A relation contains duplicate tuples"],1,"Section 2.3 explains referential integrity.","d2-3","Referential integrity is violated when a foreign key value doesn't match any existing primary key in the referenced table.")]),

mod(3,"SQL Fundamentals","DDL, DML and querying with SQL.","⌨️","~80 mins",
["Write DDL statements","Use DML for data manipulation","Construct SELECT queries","Apply aggregate functions"],
H(CBE(["Write DDL statements to define structures","Use DML to manipulate data","Construct complex SELECT queries with joins and aggregates"])+
SEC("d3-1","3.1","SQL Categories")+
TBL(["Category","Commands","Purpose"],[
["DDL","CREATE, ALTER, DROP, TRUNCATE","Define/modify structure"],
["DML","INSERT, UPDATE, DELETE","Manipulate data"],
["DQL","SELECT","Query/retrieve data"],
["DCL","GRANT, REVOKE","Control access"],
["TCL","COMMIT, ROLLBACK, SAVEPOINT","Transaction control"]
])+
SEC("d3-2","3.2","Creating Tables")+
"<pre><code>CREATE TABLE Student (\n  StudentID  VARCHAR(20) PRIMARY KEY,\n  FullName   VARCHAR(100) NOT NULL,\n  Programme  VARCHAR(50),\n  EnrolDate  DATE\n);</code></pre>"+
SEC("d3-3","3.3","Querying Data")+
"<pre><code>-- Basic SELECT\nSELECT FullName, Programme FROM Student\nWHERE EnrolDate > '2023-01-01'\nORDER BY FullName ASC;\n\n-- JOIN\nSELECT s.FullName, p.ProgrammeName\nFROM Student s\nJOIN Programme p ON s.Programme = p.ProgrammeCode;\n\n-- Aggregate + GROUP BY\nSELECT Programme, COUNT(*) AS StudentCount\nFROM Student\nGROUP BY Programme\nHAVING COUNT(*) > 10;</code></pre>"+
SUM(["SQL: five categories DDL, DML, DQL, DCL, TCL","CREATE TABLE defines structure with constraints","SELECT supports WHERE, ORDER BY, JOIN, GROUP BY, HAVING","INSERT, UPDATE, DELETE manipulate data at row level"])),
[q("dq3-1","Which SQL category includes CREATE, ALTER, and DROP?",["DML","DQL","DDL","TCL"],2,"Section 3.1 categorises SQL commands.","d3-1","DDL (Data Definition Language) includes CREATE, ALTER, DROP — commands that define or modify database structure."),
q("dq3-2","To retrieve students enrolled after 2023 ordered alphabetically, which clauses are needed?",["SELECT, FROM, GROUP BY","SELECT, FROM, WHERE, ORDER BY","SELECT, FROM, HAVING","SELECT, FROM, JOIN"],1,"Section 3.3 shows SELECT with WHERE and ORDER BY.","d3-3","WHERE filters rows (enrollment condition) and ORDER BY sorts results alphabetically."),
q("dq3-3","HAVING in SQL filters:",["Rows before grouping","Aggregate results after GROUP BY","Columns in SELECT","Foreign key references"],1,"The aggregate example in Section 3.3 shows HAVING.","d3-3","HAVING filters results after GROUP BY aggregation — equivalent to WHERE but for grouped data."),
q("dq3-4","Which DML command modifies existing records?",["INSERT","ALTER","UPDATE","MODIFY"],2,"Section 3.4 shows DML commands.","d3-3","UPDATE modifies existing records — SET specifies new values, WHERE identifies which rows to change."),
q("dq3-5","COMMIT and ROLLBACK belong to which category?",["DDL","DML","DCL","TCL"],3,"Section 3.1 lists TCL commands.","d3-1","TCL (Transaction Control Language) includes COMMIT, ROLLBACK, SAVEPOINT — managing transaction boundaries.")]),

mod(4,"Database Design and Normalization","ER modelling and normalisation forms.","📐","~75 mins",
["Create ER diagrams","Apply normalisation to 3NF","Identify data anomalies","Convert ER diagrams to schemas"],
H(CBE(["Design ER diagrams for realistic scenarios","Apply normalisation to eliminate anomalies","Convert ER models to normalised relational schemas"])+
SEC("d4-1","4.1","Entity-Relationship Modelling")+
"<p>ER diagrams model database structure. Components: <strong>Entities</strong> (objects — Student, Course), <strong>Attributes</strong> (properties — StudentID), <strong>Relationships</strong> (ENROLS IN), <strong>Cardinality</strong> (1:1, 1:N, M:N).</p>"+
SEC("d4-2","4.2","Data Anomalies")+
"<p><strong>Insertion anomaly:</strong> Cannot add data without unrelated data. <strong>Deletion anomaly:</strong> Deleting loses other needed data. <strong>Update anomaly:</strong> Changing one value requires multiple updates.</p>"+
SEC("d4-3","4.3","Normalisation Forms")+
TBL(["Form","Requirement"],[
["1NF","Atomic values; no repeating groups; primary key defined"],
["2NF","1NF + no partial dependencies"],
["3NF","2NF + no transitive dependencies"],
["BCNF","Every determinant is a candidate key"]
])+
HL("<strong>💡 Goal:</strong> Each fact in one place — eliminating redundancy and its anomalies.")+
SUM(["ER diagrams: entities, attributes, relationships, cardinality","Three anomalies: insertion, deletion, update","Normalisation: 1NF → 2NF → 3NF → BCNF","M:N relationships resolve to junction tables"])),
[q("dq4-1","Which anomaly causes unintended data loss when deleting a record?",["Insertion anomaly","Update anomaly","Deletion anomaly","Redundancy anomaly"],2,"Section 4.2 defines all three anomalies.","d4-2","Deletion anomaly occurs when removing a record inadvertently destroys other required information stored in the same row."),
q("dq4-2","A table in 2NF must additionally have no:",["Transitive dependencies","Partial dependencies","Repeating groups","Candidate keys"],1,"Section 4.3 defines 2NF requirement.","d4-3","2NF requires 1NF plus elimination of partial dependencies — all non-key attributes depend on the entire primary key."),
q("dq4-3","An M:N relationship is resolved in a relational schema by:",["Adding a foreign key to one table","Creating a junction table","Combining both entities into one table","Adding composite keys to both tables"],1,"Section 4.4 explains M:N conversion.","d4-3","M:N relationships require a junction table with foreign keys to both related entities."),
q("dq4-4","Which normal form eliminates transitive dependencies?",["1NF","2NF","3NF","BCNF"],2,"The normalisation table in Section 4.3 lists requirements.","d4-3","3NF eliminates transitive dependencies — non-key attributes must depend directly on the primary key."),
q("dq4-5","Cardinality in ER modelling describes:",["Number of attributes in an entity","Data type of each attribute","Numerical relationships between entity instances","Physical storage of entity data"],2,"Section 4.1 defines cardinality.","d4-1","Cardinality defines the numerical nature of relationships — 1:1, 1:N, or M:N.")]),

mod(5,"Database Administration","Transactions, concurrency, backup and security.","🛡️","~70 mins",
["Explain ACID properties","Manage concurrency with locking","Design backup strategies","Implement database security"],
H(CBE(["Apply ACID properties to ensure transaction integrity","Manage concurrency using locking","Design backup, recovery, and security strategies"])+
SEC("d5-1","5.1","ACID Properties")+
TBL(["Property","Meaning","Example"],[
["<strong>A</strong>tomicity","All operations succeed or all fail","Bank transfer: debit AND credit both succeed"],
["<strong>C</strong>onsistency","Database moves between valid states","Balance never goes negative"],
["<strong>I</strong>solation","Concurrent transactions don't interfere","Two users see correct values"],
["<strong>D</strong>urability","Committed transactions survive failures","Transaction persists after power failure"]
])+
SEC("d5-2","5.2","Concurrency Control")+
"<p><strong>Shared locks</strong> (read) and <strong>exclusive locks</strong> (write) prevent conflicts. <strong>Deadlock</strong> occurs when two transactions each hold a lock the other needs. <strong>Optimistic control</strong> checks for conflicts at commit time.</p>"+
SEC("d5-3","5.3","Backup and Recovery")+
"<p><strong>Full backup:</strong> Complete copy. <strong>Incremental:</strong> Changes since last backup. <strong>Differential:</strong> Changes since last full backup. Recovery uses transaction logs to redo/undo transactions.</p>"+
SEC("d5-4","5.4","Database Security")+
"<p>Layers: <strong>Authentication</strong>, <strong>Authorisation</strong> (GRANT/REVOKE), <strong>Encryption</strong>, <strong>Auditing</strong>, <strong>SQL Injection Prevention</strong> (parameterised queries).</p>"+
SUM(["ACID: Atomicity, Consistency, Isolation, Durability","Locking manages concurrency; deadlocks require detection","Three backup types: full, incremental, differential","Security: authentication, authorisation, encryption, auditing"])),
[q("dq5-1","Which ACID property ensures committed transactions survive failures?",["Atomicity","Consistency","Isolation","Durability"],3,"Section 5.1 ACID table.","d5-1","Durability guarantees that committed transactions persist even after system failures."),
q("dq5-2","A deadlock occurs when:",["Two transactions corrupt the same data","Two transactions each hold locks the other needs","A transaction takes too long to commit","A lock is held indefinitely by one transaction"],1,"Section 5.2 defines deadlock.","d5-2","Deadlock occurs when two transactions each hold a lock that the other needs — creating a circular dependency."),
q("dq5-3","Which backup copies changes since the last backup of any type?",["Full backup","Differential backup","Incremental backup","Transaction log backup"],2,"Section 5.3 defines backup types.","d5-3","Incremental backup copies only changes since the last backup (of any type) — faster but requires multiple sets for recovery."),
q("dq5-4","SQL injection attacks are best prevented by:",["Complex passwords","Database encryption","Parameterised queries and input validation","Regular full backups"],2,"Section 5.4 lists security measures.","d5-4","Parameterised queries prevent SQL injection by separating data from commands."),
q("dq5-5","Atomicity ensures that a transaction:",["Survives power failures","Moves between valid states","Either completes fully or not at all","Is isolated from concurrent transactions"],2,"Section 5.1 defines atomicity.","d5-1","Atomicity ensures all operations in a transaction succeed together or all fail — preventing partial updates that corrupt data integrity.")])
]),

/* ══ UNIT 4: Computer Application in Research ══ */
unit("CAR2401","CAR 2401","Computer Application in Research","💻","#b5460a",
"Use digital tools to enhance research productivity and data analysis.",3,[
mod(1,"Introduction to Research Computing","Digital tools ecosystem for researchers.","🖥️","~55 mins",
["Map the research computing ecosystem","Select appropriate tools","Evaluate cloud vs local computing","Apply research computing ethics"],
H(CBE(["Map and evaluate the research computing ecosystem","Select appropriate digital tools","Apply ethical principles to digital research"])+
SEC("c1-1","1.1","The Research Computing Ecosystem")+
TBL(["Research Stage","Tools"],[
["Literature search","Google Scholar, Scopus, PubMed, Semantic Scholar"],
["Reference management","Zotero, Mendeley, EndNote"],
["Data collection","Google Forms, ODK, KoboToolbox, REDCap"],
["Quantitative analysis","SPSS, R, Stata, Excel"],
["Qualitative analysis","NVivo, ATLAS.ti, MAXQDA"],
["Visualisation","Tableau, Power BI, R ggplot2, Python matplotlib"],
["Collaboration","GitHub, Google Drive, Overleaf, Slack"]
])+
SEC("c1-2","1.2","Cloud vs Local Computing")+
"<p>Cloud: scalability, collaboration, anywhere access. Local: data control, privacy, offline capability. Hybrid approaches are increasingly common. Decision factors: data sensitivity, storage needs, collaboration requirements, institutional policy.</p>"+
SEC("c1-3","1.3","Research Computing Ethics")+
"<ul><li><strong>Data sovereignty:</strong> Who owns research data on cloud platforms?</li><li><strong>Participant privacy:</strong> Anonymise before analysis; secure storage.</li><li><strong>Open science:</strong> Sharing data and code promotes reproducibility.</li><li><strong>Software licensing:</strong> Use tools within their licence terms.</li></ul>"+
SUM(["Digital tools support every research stage","Cloud enables scalability; local ensures control; hybrid is common","Ethics: sovereignty, privacy, openness, licensing"])),
[q("cq1-1","Zotero and Mendeley are primarily used for:",["Qualitative analysis","Survey data collection","Reference management","Data visualisation"],2,"Section 1.1 ecosystem table.","c1-1","Zotero and Mendeley are reference management tools — helping researchers collect, organise, and cite references."),
q("cq1-2","NVivo and ATLAS.ti are used for:",["Quantitative analysis","Qualitative data analysis","Literature searching","Data collection"],1,"Section 1.1 lists qualitative tools.","c1-1","NVivo and ATLAS.ti are qualitative analysis software — supporting coding, theme identification, and pattern analysis."),
q("cq1-3","Open science primarily promotes:",["Keeping research data private","Sharing data and code for reproducibility","Using only free software","Publishing in open-access journals only"],1,"Section 1.3 defines open science.","c1-3","Open science promotes sharing research data and code to enable independent verification and reproducibility."),
q("cq1-4","KoboToolbox and ODK are used in which research stage?",["Literature review","Data collection","Statistical analysis","Report writing"],1,"Section 1.1 ecosystem table.","c1-1","KoboToolbox and ODK are mobile data collection tools for field surveys in applied research."),
q("cq1-5","Data sovereignty refers to:",["Using the most powerful servers","Who owns research data on cloud platforms","Encrypting all research data","Backing up data regularly"],1,"Section 1.3 defines data sovereignty.","c1-3","Data sovereignty asks who legally owns and controls research data when stored on third-party cloud platforms.")]),

mod(2,"Statistical Software for Research","SPSS and R for data analysis.","📊","~70 mins",
["Navigate the SPSS environment","Perform descriptive statistics in SPSS","Conduct analysis in R","Interpret statistical output"],
H(CBE(["Navigate SPSS and R for data analysis","Conduct and interpret descriptive and inferential statistics","Select appropriate tests for research questions"])+
SEC("c2-1","2.1","IBM SPSS Statistics")+
"<p>SPSS interface: <strong>Data View</strong> (rows = cases, columns = variables), <strong>Variable View</strong> (variable properties — name, type, label, values, measurement level), <strong>Output Viewer</strong> (results).</p>"+
HL("<strong>SPSS Path:</strong> Analyze → Descriptive Statistics → Frequencies/Descriptives for summaries.<br>Analyze → Compare Means → Independent Samples T-Test for group comparisons.")+
SEC("c2-2","2.2","Choosing the Right Test")+
TBL(["Research Question","Test"],[
["Mean vs known value","One-sample t-test"],
["Means of two groups","Independent samples t-test"],
["Means of three+ groups","One-way ANOVA"],
["Two continuous variables relationship","Pearson correlation"],
["Predicting an outcome","Linear regression"],
["Categorical variable association","Chi-square test"]
])+
SEC("c2-3","2.3","Introduction to R")+
"<p>R is free, open-source for statistical computing. Key functions: <code>read.csv()</code> (import), <code>summary()</code> (descriptives), <code>mean()</code>, <code>sd()</code>, <code>t.test()</code>, <code>cor.test()</code>, <code>ggplot2</code> (visualisation).</p>"+
SUM(["SPSS: Data View, Variable View, Output Viewer","Test selection depends on number of groups and variable types","R provides free reproducible statistical analysis"])),
[q("cq2-1","In SPSS, variable properties are defined in:",["Data View","Output Viewer","Variable View","Syntax Editor"],2,"Section 2.1 describes SPSS components.","c2-1","Variable View defines all properties of each variable — name, type, width, labels, values, and measurement level."),
q("cq2-2","For comparing means of three or more independent groups, use:",["Independent t-test","Pearson correlation","One-way ANOVA","Chi-square test"],2,"Section 2.2 test selection table.","c2-2","One-way ANOVA compares means across three or more independent groups."),
q("cq2-3","To test association between two categorical variables:",["Pearson correlation","Linear regression","Independent t-test","Chi-square test"],3,"Section 2.2 lists chi-square.","c2-2","Chi-square tests association between categorical variables by comparing observed and expected frequencies."),
q("cq2-4","In R, which function provides descriptive statistics?",["read.csv()","summary()","t.test()","plot()"],1,"Section 2.3 lists key R functions.","c2-3","summary() provides descriptive statistics (min, max, mean, median, quartiles) for all variables."),
q("cq2-5","Which test determines if there is a significant relationship between two continuous variables?",["Chi-square","One-sample t-test","Pearson correlation","One-way ANOVA"],2,"Section 2.2 maps Pearson correlation.","c2-2","Pearson correlation measures strength and direction of the linear relationship between two continuous variables.")]),

mod(3,"Data Visualisation in Research","Principles and tools for effective visualisation.","📉","~60 mins",
["Apply Tufte's principles","Select appropriate chart types","Create visualisations in Excel and Tableau","Evaluate research graphics"],
H(CBE(["Apply established visualisation principles","Select and justify chart types","Create clear publication-quality graphics"])+
SEC("c3-1","3.1","Tufte's Visualisation Principles")+
"<p><strong>Data-ink ratio:</strong> Maximise ink devoted to data, minimise chartjunk. <strong>Graphical integrity:</strong> Visual representation must accurately reflect data. <strong>Small multiples:</strong> Repeated structures aid comparison.</p>"+
SEC("c3-2","3.2","Chart Type Selection")+
TBL(["Purpose","Chart Type","Example"],[
["Comparison","Bar / Column chart","Scores by group"],
["Trend over time","Line chart","Adoption rates 2015–2024"],
["Part-to-whole","Pie / Donut chart","Market share"],
["Distribution","Histogram / Box plot","Score distribution"],
["Relationship","Scatter plot","Hours studied vs grade"],
["Geographic","Choropleth map","Internet access by district"]
])+
SEC("c3-3","3.3","Visualisation Tools")+
"<p><strong>Excel:</strong> Accessible, standard charts. <strong>Tableau:</strong> Interactive, large datasets. <strong>R ggplot2:</strong> Publication-quality, reproducible. <strong>Python matplotlib/seaborn:</strong> Programmable, integrated.</p>"+
SUM(["Tufte: maximise data-ink ratio; eliminate chartjunk; ensure graphical integrity","Chart selection: comparison→bar, trend→line, distribution→histogram, relationship→scatter","Tool choice depends on skill level and publication requirements"])),
[q("cq3-1","Tufte's data-ink ratio advocates:",["Using colourful charts","Maximising data ink and minimising chartjunk","Adding decorative elements","Using 3D charts"],1,"Section 3.1 explains Tufte's principles.","c3-1","Tufte's data-ink ratio maximises ink representing actual data while eliminating decorative chartjunk."),
q("cq3-2","Which chart shows score distribution?",["Pie chart","Line chart","Bar chart","Histogram"],3,"Section 3.2 chart selection table.","c3-2","Histograms show frequency distribution of continuous data — ideal for visualising score distributions."),
q("cq3-3","Hours studied vs examination grades: which chart?",["Bar chart","Choropleth map","Scatter plot","Pie chart"],2,"Section 3.2 maps relationship to scatter plots.","c3-2","Scatter plots display the relationship between two continuous variables."),
q("cq3-4","R ggplot2 is advantageous because it is:",["Easy to use with no coding","Publication-quality, customisable, and reproducible","The only free tool","Integrated with SPSS"],1,"Section 3.3 describes visualisation tool strengths.","c3-3","R ggplot2 produces publication-quality graphics that are fully customisable and reproducible."),
q("cq3-5","Graphical integrity means:",["High-resolution images","Accurate visual representation of data","Same colour scheme everywhere","Vector format output"],1,"Section 3.1 defines graphical integrity.","c3-1","Graphical integrity means visual encodings accurately correspond to data values — preventing misleading representations.")]),

mod(4,"Reference Management Software","Zotero, Mendeley and citation management.","📚","~50 mins",
["Set up and use Zotero","Import references from databases","Generate citations in multiple styles","Manage a collaborative library"],
H(CBE(["Configure and use reference management software","Import, organise, and annotate references","Generate accurate citations in required styles"])+
SEC("c4-1","4.1","Why Reference Management?")+
"<p>Eliminates manual citation errors, saves bibliography formatting time, enables literature organisation, and supports collaboration. Manual management is error-prone especially for long documents with dozens of sources.</p>"+
SEC("c4-2","4.2","Zotero Features")+
"<ul><li><strong>Browser plugin:</strong> One-click import from databases.</li><li><strong>Library organisation:</strong> Collections, tags, smart folders.</li><li><strong>PDF annotation:</strong> Read and annotate within Zotero.</li><li><strong>Word processor integration:</strong> Insert citations in Word/LibreOffice.</li><li><strong>Citation styles:</strong> APA, MLA, Chicago, Vancouver, IEEE and thousands more.</li><li><strong>Group libraries:</strong> Collaborate with research teams.</li></ul>"+
SEC("c4-3","4.3","Citation Styles")+
TBL(["Style","Used In","Format"],[
["APA 7th","Social sciences, computing","Author-date"],
["IEEE","Engineering, computing","Numbered [1]"],
["MLA","Humanities, literature","Author-page"],
["Vancouver","Medical, health sciences","Numbered (1)"],
["Chicago","History, arts","Notes or author-date"]
])+
SUM(["Reference managers eliminate citation errors and automate bibliography formatting","Zotero: browser import, PDF annotation, Word integration, group libraries","APA for computing/social sciences; IEEE for engineering"])),
[q("cq4-1","Which Zotero feature enables one-click reference import from databases?",["Group library","PDF annotation","Browser plugin","Citation style manager"],2,"Section 4.2 lists Zotero features.","c4-2","Zotero's browser plugin detects references on database pages and imports them with a single click."),
q("cq4-2","Which citation style uses numbered references in square brackets [1]?",["APA","MLA","Chicago","IEEE"],3,"Section 4.3 citation styles table.","c4-3","IEEE style uses numbered references in square brackets — standard for engineering and computing publications."),
q("cq4-3","APA 7th edition is primarily used in:",["Engineering publications","History and arts","Social sciences, psychology, and computing","Medical and health sciences"],2,"Section 4.3 maps styles to disciplines.","c4-3","APA (American Psychological Association) 7th edition is standard in social sciences, psychology, and increasingly computing research."),
q("cq4-4","Zotero group libraries are designed for:",["Annotating PDFs","Collaborating with research teams","Searching databases","Generating in-text citations"],1,"Section 4.2 describes group library.","c4-2","Group libraries allow research teams to share references and collaborate on literature organisation."),
q("cq4-5","The main advantage of reference management software is:",["Automatically finding new papers","Eliminating citation errors and automating bibliography formatting","Analysing reference quality","Translating references into multiple languages"],1,"Section 4.1 explains the core benefit.","c4-1","Reference managers eliminate manual citation errors and automatically format bibliographies — saving time and ensuring accuracy.")]),

mod(5,"Emerging Technologies in Research","AI tools, Big Data and future research computing.","🤖","~65 mins",
["Evaluate AI tools for literature and writing","Apply Big Data concepts","Assess ethical implications of AI","Identify future research computing trends"],
H(CBE(["Critically evaluate AI tools for academic research","Apply Big Data concepts to research design","Assess ethical implications of AI-assisted research"])+
SEC("c5-1","5.1","AI Tools in Research")+
"<p><strong>Literature discovery:</strong> Semantic Scholar, Elicit, Research Rabbit. <strong>AI writing assistance:</strong> Grammarly, QuillBot. <strong>Research generation:</strong> Large language models — require critical evaluation and disclosure. <strong>Data analysis automation:</strong> AutoML platforms.</p>"+
HL("<strong>⚠ Critical Note:</strong> AI tools can hallucinate — generate plausible but false information. All AI-generated content must be verified against primary sources. Institutions require disclosure of AI tool use.")+
SEC("c5-2","5.2","Big Data in Research — The 5 Vs")+
TBL(["V","Meaning","Research Example"],[
["Volume","Massive scale","Genomics datasets"],
["Velocity","High-speed generation","Social media streams"],
["Variety","Multiple formats","Text, images, sensor data"],
["Veracity","Data quality/trustworthiness","Data cleaning challenges"],
["Value","Meaningful insights","Educational data mining"]
])+
SEC("c5-3","5.3","Ethical Implications of AI in Research")+
"<ul><li><strong>Attribution:</strong> Who is the 'author' of AI-assisted work?</li><li><strong>Bias:</strong> AI models perpetuate training data biases.</li><li><strong>Privacy:</strong> Data fed to AI may be used for training.</li><li><strong>Academic integrity:</strong> Submitting AI work as original is misconduct.</li></ul>"+
SUM(["AI tools support research but require critical evaluation for hallucinations","Big Data: 5 Vs — Volume, Velocity, Variety, Veracity, Value","AI ethics: attribution, bias, privacy, transparency, academic integrity"])),
[q("cq5-1","A critical limitation of AI language models in research is:",["They are too slow","They only process English","They may hallucinate plausible but false information","They require specialised hardware"],2,"Section 5.1 highlights AI hallucination risk.","c5-1","AI language models can hallucinate — generating confident but factually incorrect content that must be verified."),
q("cq5-2","The 5 Vs of Big Data include all EXCEPT:",["Volume","Velocity","Validity","Veracity"],2,"Section 5.2 defines the 5 Vs.","c5-2","The 5 Vs are Volume, Velocity, Variety, Veracity, and Value — Validity is not one of them."),
q("cq5-3","Research Rabbit and Elicit are AI tools for:",["Data analysis automation","Statistical testing","Literature discovery","Grammar correction"],2,"Section 5.1 categorises AI research tools.","c5-1","Research Rabbit and Elicit are AI-powered literature discovery tools."),
q("cq5-4","Submitting AI-generated content as original work constitutes:",["Innovative practice","Acceptable use with disclosure","Academic integrity violation","Open science practice"],2,"Section 5.3 addresses academic integrity.","c5-3","Submitting AI-generated work as original is academic misconduct — disclosure is required by most institutions."),
q("cq5-5","Which Big Data characteristic refers to data trustworthiness?",["Volume","Velocity","Variety","Veracity"],3,"Section 5.2 defines each V.","c5-2","Veracity refers to data quality, accuracy, and trustworthiness — poor veracity leads to flawed research conclusions.")])
]),

/* ══ UNIT 5: Legal and Ethical Issues in Computing ══ */
unit("LEI2501","LEI 2501","Legal and Ethical Issues in Computing","⚖️","#8a1a1a",
"Navigate the legal and ethical landscape of computing practice.",3,[
mod(1,"Introduction to Computing Ethics","Ethical theories, professional responsibility and the ACM Code.","🧭","~60 mins",
["Apply ethical theories to computing dilemmas","Explain professional responsibility","Interpret the ACM Code of Ethics","Resolve ethical dilemmas"],
H(CBE(["Apply major ethical theories to computing scenarios","Interpret and apply the ACM Code of Ethics","Resolve computing dilemmas using systematic frameworks"])+
SEC("l1-1","1.1","Why Ethics in Computing?")+
"<p>Computing professionals wield significant power — they build systems affecting millions of lives. Ethical failures cause data breaches, algorithmic discrimination, and loss of privacy at unprecedented scale. Ethics provides frameworks for responsible decision-making aligning technical capability with social responsibility.</p>"+
SEC("l1-2","1.2","Major Ethical Theories")+
TBL(["Theory","Core Principle","Computing Application"],[
["Consequentialism","Actions judged by outcomes","System benefits most users even if some disadvantaged"],
["Deontology","Actions judged by duties/rules","Never collect data without consent — regardless of benefit"],
["Virtue Ethics","Character and integrity","Act as an honest, responsible professional"],
["Social Contract","Obligations to society","Systems must serve the common good"]
])+
SEC("l1-3","1.3","The ACM Code of Ethics (2018)")+
"<p>Principles: <strong>Contribute to society and human well-being | Avoid harm | Be honest and trustworthy | Be fair and take action against discrimination | Respect privacy | Honour confidentiality</strong></p>"+
SUM(["Computing ethics addresses the scale of societal impact","Four theories: consequentialism, deontology, virtue ethics, social contract","ACM Code (2018): six core professional principles"])),
[q("lq1-1","A professional who never collects data without consent, regardless of benefits, applies:",["Consequentialism","Virtue Ethics","Deontology","Social Contract"],2,"Section 1.2 maps theories to computing.","l1-2","Deontology judges actions by duties and rules — 'never collect data without consent' is a deontological rule."),
q("lq1-2","Which organisation published the Computing Code of Ethics referenced here?",["IEEE","ACM","ISO","W3C"],1,"Section 1.3 identifies the organisation.","l1-3","The ACM (Association for Computing Machinery) published its Code of Ethics in 2018."),
q("lq1-3","Consequentialism evaluates actions based on:",["The character of the person","The rules and duties that apply","The outcomes and effects produced","The agreement of all parties"],2,"Section 1.2 defines consequentialism.","l1-2","Consequentialism judges actions by outcomes — an action is ethical if it produces the best overall consequences."),
q("lq1-4","'Avoid harm' in the ACM Code means:",["Develop systems with zero risk","Minimise unintended negative effects on users and society","Report all errors to government","Never build dual-use systems"],1,"Section 1.3 explains ACM Code principles.","l1-3","'Avoid harm' means minimising negative consequences for users and society — risk should be actively managed."),
q("lq1-5","Virtue ethics in computing focuses on:",["Following rules regardless of outcomes","Achieving best outcomes for most users","The character and integrity of the professional","Society's collective computing norms"],2,"Section 1.2 defines virtue ethics.","l1-2","Virtue ethics focuses on the moral character of the professional — acting with honesty, integrity, and responsibility.")]),

mod(2,"Intellectual Property and Copyright","IP law, software licensing and open source.","©️","~65 mins",
["Explain IP rights in computing","Apply copyright law to software","Distinguish licensing models","Evaluate open source licences"],
H(CBE(["Apply IP law principles to computing products","Distinguish and select software licensing models","Evaluate open source licensing implications"])+
SEC("l2-1","2.1","Intellectual Property in Computing")+
"<p><strong>Copyright:</strong> Source code, documentation, interfaces. <strong>Patents:</strong> Novel technical inventions. <strong>Trademarks:</strong> Brand names, logos. <strong>Trade Secrets:</strong> Confidential algorithms, processes.</p>"+
SEC("l2-2","2.2","Copyright in Software")+
"<p>Software is automatically protected upon creation — no registration required. Copyright protects the expression (code) not the idea (algorithm concept). Owner has exclusive rights to: reproduce, distribute, create derivatives, display.</p>"+
HL("<strong>Important:</strong> Copying code without permission is infringement — even if modified. Proper licensing is essential.")+
SEC("l2-3","2.3","Software Licensing Models")+
TBL(["Model","Description","Example"],[
["Proprietary","Source closed; governed by EULA","Microsoft Windows, Adobe Photoshop"],
["Freeware","Free to use; source remains closed","Adobe Acrobat Reader"],
["Shareware","Trial free; full version paid","WinZip"],
["Open Source","Source available; redistribution allowed","Linux, Python, Firefox"],
["SaaS","Subscription-based cloud service","Google Workspace, Salesforce"]
])+
SEC("l2-4","2.4","Open Source Licences")+
"<p><strong>MIT:</strong> Very permissive — use, modify, distribute freely. <strong>GPL:</strong> Copyleft — derivatives must also be open source. <strong>Apache 2.0:</strong> Permissive with patent protection. <strong>Creative Commons:</strong> For non-software creative works.</p>"+
SUM(["IP in computing: copyright, patents, trademarks, trade secrets","Software copyright is automatic; protects expression not ideas","Five licensing models: proprietary, freeware, shareware, open source, SaaS","GPL is copyleft; MIT is highly permissive"])),
[q("lq2-1","Copyright in software protects:",["The underlying algorithm concept","The source code as creative expression","The hardware it runs on","The business model"],1,"Section 2.2 clarifies what copyright protects.","l2-2","Copyright protects the expression (source code, UI) — not the underlying idea or algorithm concept."),
q("lq2-2","GPL is 'copyleft' because:",["It allows completely free use","Derivatives must also be released as open source","It protects patents as well","It permits commercial use without disclosure"],1,"Section 2.4 defines GPL copyleft.","l2-4","GPL's copyleft requires any derivative work to also be released under GPL — ensuring the open source ecosystem remains open."),
q("lq2-3","Software that is free to use but keeps source code closed is:",["Open source","Shareware","Freeware","Proprietary"],2,"Section 2.3 licensing models table.","l2-3","Freeware is free to use but source code remains closed and proprietary."),
q("lq2-4","Which IP protection covers confidential business algorithms?",["Copyright","Patent","Trademark","Trade secret"],3,"Section 2.1 defines four IP types.","l2-1","Trade secrets protect confidential business information including proprietary algorithms and processes."),
q("lq2-5","The MIT licence is characterised as:",["Copyleft — derivatives must remain open","Requiring patent grants","Highly permissive — use, modify, distribute freely","Restricting commercial use"],2,"Section 2.4 describes MIT licence.","l2-4","MIT is among the most permissive licences — allowing use, modification, and distribution with minimal restrictions.")]),

mod(3,"Data Protection and Privacy Laws","GDPR, Uganda's Data Protection Act and privacy principles.","🔒","~70 mins",
["Explain data protection principles","Apply GDPR provisions","Analyse Uganda's Data Protection Act","Implement privacy-by-design"],
H(CBE(["Apply international and local data protection law","Implement privacy-by-design principles","Advise on data subject rights and obligations"])+
SEC("l3-1","3.1","Core Data Protection Principles")+
"<ul><li><strong>Lawfulness:</strong> Legal basis for processing.</li><li><strong>Purpose limitation:</strong> Data used only for stated purposes.</li><li><strong>Data minimisation:</strong> Collect only what's necessary.</li><li><strong>Accuracy:</strong> Keep data correct.</li><li><strong>Storage limitation:</strong> Retain only as long as needed.</li><li><strong>Security:</strong> Appropriate technical/organisational measures.</li><li><strong>Accountability:</strong> Demonstrate compliance.</li></ul>"+
SEC("l3-2","3.2","GDPR Key Provisions")+
TBL(["Data Subject Right","Meaning"],[
["Right to Access","Request a copy of their data"],
["Right to Erasure","'Right to be forgotten'"],
["Right to Portability","Receive data in machine-readable format"],
["Right to Object","Stop processing for marketing"]
])+
SEC("l3-3","3.3","Uganda's Data Protection and Privacy Act (2019)")+
"<p>Uganda's Act establishes: lawful basis requirements, data subject rights, obligations for data collectors and processors, data protection officers in certain organisations, cross-border transfer rules. Enforced by the PDPO under NITA-U.</p>"+
SEC("l3-4","3.4","Privacy by Design")+
"<p>Seven principles (Ann Cavoukian): proactive not reactive, privacy as the default, privacy embedded in design, full functionality, end-to-end security, visibility and transparency, respect for user privacy.</p>"+
SUM(["Seven core data protection principles apply internationally","GDPR grants eight data subject rights; requires lawful basis for processing","Uganda's Act (2019) mirrors GDPR principles, enforced by PDPO/NITA-U","Privacy by Design: embed privacy proactively in system architecture"])),
[q("lq3-1","Data minimisation means:",["Encrypting all data","Collecting only data necessary for the stated purpose","Storing data for the minimum legal period","Limiting access to one user"],1,"Section 3.1 defines the seven principles.","l3-1","Data minimisation requires collecting only the personal data strictly necessary for the specific purpose."),
q("lq3-2","The GDPR 'Right to Erasure' is commonly known as:",["Right to portability","Right to access","Right to be forgotten","Right to object"],2,"Section 3.2 presents data subject rights.","l3-2","The Right to Erasure — 'right to be forgotten' — allows individuals to request deletion of their personal data."),
q("lq3-3","Uganda's Data Protection Act (2019) is enforced by:",["Uganda Police Force","NITA-U through the PDPO","Uganda Communications Commission","Ministry of Justice"],1,"Section 3.3 identifies the enforcement body.","l3-3","Uganda's Act is enforced by the Personal Data Protection Office (PDPO) under NITA-U."),
q("lq3-4","Privacy by Design requires privacy protections to be:",["Added after system deployment","Embedded in system architecture from the outset","Requested by users before activation","Implemented only for sensitive data"],1,"Section 3.4 defines Privacy by Design.","l3-4","Privacy by Design embeds privacy proactively into system design from the beginning — not as an afterthought."),
q("lq3-5","Purpose limitation restricts:",["How long data is retained","Data use to stated purposes at collection","Data collection volume","Who can access data"],1,"Section 3.1 lists the seven principles.","l3-1","Purpose limitation restricts data use to the specific purposes declared at collection — repurposing requires new consent.")]),

mod(4,"Cybercrime and Computer Misuse","Cybercrime laws, attack types and legal responses.","🚨","~65 mins",
["Classify cybercrime types","Analyse Uganda's Computer Misuse Act","Apply legal frameworks to scenarios","Recommend countermeasures"],
H(CBE(["Classify and analyse cybercrime types","Apply Uganda's Computer Misuse Act to scenarios","Recommend technical and legal countermeasures"])+
SEC("l4-1","4.1","Cybercrime Classification")+
TBL(["Category","Examples","Legal Response"],[
["Crimes against computers","Hacking, malware, DoS attacks","Computer misuse laws"],
["Crimes using computers","Online fraud, phishing, cyberstalking","Fraud + cyber provisions"],
["Content crimes","CSAM, illegal content distribution","Content regulation laws"],
["IP crimes","Software piracy, copyright infringement","IP laws + cyber enforcement"]
])+
SEC("l4-2","4.2","Uganda's Computer Misuse Act (2011)")+
"<p>Criminalises: <strong>Unauthorised access</strong>, <strong>Unauthorised modification</strong> of data, <strong>Interception</strong> of communications, <strong>Offensive communication</strong> (cyberbullying, hate speech), <strong>Electronic fraud</strong>, <strong>Child pornography</strong> via computer. Penalties: fines to 15 years imprisonment.</p>"+
SEC("l4-3","4.3","Common Attack Types")+
"<ul><li><strong>Phishing:</strong> Deceptive communications to steal credentials.</li><li><strong>Ransomware:</strong> Encrypts data and demands payment.</li><li><strong>SQL Injection:</strong> Malicious SQL inserted into input fields.</li><li><strong>Social Engineering:</strong> Psychological manipulation to gain access.</li><li><strong>Man-in-the-Middle:</strong> Intercepting communications.</li></ul>"+
SUM(["Four cybercrime categories: against computers, using computers, content, IP crimes","Uganda Computer Misuse Act (2011): covers access, modification, fraud, offensive communication","Five common attacks: phishing, ransomware, SQL injection, social engineering, MITM"])),
[q("lq4-1","A DoS attack is classified as:",["Crimes using computers","Content crimes","Crimes against computers","IP crimes"],2,"Section 4.1 cybercrime classification table.","l4-1","DoS attacks target computer systems directly — classified as crimes against computers."),
q("lq4-2","Uganda's Computer Misuse Act was enacted in:",["2008","2011","2015","2019"],1,"Section 4.2 identifies the Act and year.","l4-2","Uganda's Computer Misuse Act was enacted in 2011."),
q("lq4-3","Ransomware attacks work by:",["Stealing credentials through fake websites","Intercepting network communications","Encrypting victim's data and demanding payment","Inserting malicious SQL into databases"],2,"Section 4.3 defines ransomware.","l4-3","Ransomware encrypts the victim's files and demands a ransom payment for the decryption key."),
q("lq4-4","Which attack uses psychological manipulation rather than technical exploits?",["SQL Injection","Phishing","Social Engineering","Man-in-the-Middle"],2,"Section 4.3 defines social engineering.","l4-3","Social engineering exploits human psychology — deception, authority, urgency — to manipulate people into granting access."),
q("lq4-5","Online software piracy falls under which cybercrime category?",["Crimes against computers","Content crimes","Crimes using computers","IP crimes"],3,"Section 4.1 maps software piracy.","l4-1","Software piracy falls under IP crimes — violating copyright law through digital means.")]),

mod(5,"Professional Ethics and Standards","Codes of conduct, professional bodies and ICT governance.","🎓","~60 mins",
["Apply professional codes of conduct","Explain professional computing bodies","Analyse ICT governance frameworks","Resolve professional ethics dilemmas"],
H(CBE(["Apply professional codes to workplace scenarios","Explain the role of professional computing bodies in Uganda and globally","Analyse ICT governance frameworks for compliance"])+
SEC("l5-1","5.1","Professional Computing Bodies")+
TBL(["Body","Scope","Role"],[
["ACM","Global","Code of Ethics, publications, professional development"],
["IEEE Computer Society","Global","Standards, certifications, technical community"],
["ISOC Uganda","Uganda","Internet governance and policy advocacy"],
["ICTAU","Uganda","ICT professional body — advocacy and standards"],
["NITA-U","Uganda","Regulates ICT; enforces data protection"]
])+
SEC("l5-2","5.2","Professional Codes of Conduct")+
"<ul><li><strong>Competence:</strong> Work within expertise; maintain skills.</li><li><strong>Integrity:</strong> Honest, transparent conduct.</li><li><strong>Confidentiality:</strong> Protect client and employer information.</li><li><strong>Public interest:</strong> Prioritise societal well-being.</li><li><strong>Conflicts of interest:</strong> Disclose and manage competing interests.</li></ul>"+
SEC("l5-3","5.3","ICT Governance Frameworks")+
"<p><strong>COBIT:</strong> Enterprise framework for IT governance and management. <strong>ISO/IEC 27001:</strong> Information security management standard. <strong>ITIL:</strong> IT service management best practices.</p>"+
SEC("l5-4","5.4","Ethical Dilemmas and Whistleblowing")+
"<p>Decision-making process: identify the dilemma → identify stakeholders → apply ethical frameworks → consider consequences → act and document. Whistleblowing — reporting illegal practices — is protected in many jurisdictions.</p>"+
SUM(["Key bodies: ACM, IEEE (global); ICTAU, NITA-U (Uganda)","Professional codes: competence, integrity, confidentiality, public interest, conflict management","ICT governance: COBIT, ISO/IEC 27001, ITIL","Ethical dilemma resolution: systematic identification and evaluation process"])),
[q("lq5-1","Which Ugandan body regulates the ICT sector and enforces data protection?",["ICTAU","ISOC Uganda","NITA-U","ACM Uganda"],2,"Section 5.1 lists Ugandan ICT bodies.","l5-1","NITA-U regulates Uganda's ICT sector and houses the Personal Data Protection Office."),
q("lq5-2","COBIT is primarily used for:",["Information security management","IT service management","Enterprise IT governance and management","Software development"],2,"Section 5.3 defines COBIT.","l5-3","COBIT is an enterprise framework for IT governance and management — aligning IT with business objectives."),
q("lq5-3","Professional confidentiality requires:",["Publishing all project details openly","Sharing client information with authorities always","Protecting client and employer information from unauthorised disclosure","Maintaining personal records of all communications"],2,"Section 5.2 defines confidentiality.","l5-2","Confidentiality obligates computing professionals to protect client and employer information."),
q("lq5-4","ISO/IEC 27001 is an international standard for:",["Software development lifecycle","IT service management","Information security management","ICT enterprise governance"],2,"Section 5.3 describes each framework.","l5-3","ISO/IEC 27001 is the international standard for information security management systems (ISMS)."),
q("lq5-5","When discovering illegal employer practices, the ethical process begins with:",["Contacting media immediately","Resigning from the organisation","Identifying the dilemma and stakeholders","Consulting only personal legal counsel"],2,"Section 5.4 outlines the decision-making process.","l5-4","The ethical decision-making process begins with identifying the dilemma and all affected stakeholders.")])
])

]; // end window.UNITS
