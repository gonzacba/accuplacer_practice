/* Lessons for the ACCUPLACER Practice Room. Each lesson: id, test, title, mins (study time incl. quick check), topics (drill), html. */
window.LESSONS = [

/* ============================ STRATEGY ============================ */
{id:"strategy", test:"all", title:"How to take the ACCUPLACER", mins:6, topics:[], html:`
<p class="lead">You can get several points on test day just from how you take the test, without learning anything new. Read this lesson first, then again the day before the test.</p>
<h3>How the test decides your score</h3>
<p>Each ACCUPLACER test is <b>adaptive</b>. When you answer correctly, the next question gets harder, and harder questions are worth more. The first 5–7 questions set the level for the rest of the test, so they deserve your most careful work.</p>
<h3>Three rules that shape your strategy</h3>
<ul>
<li><b>There is no time limit.</b> Use it. Your first attempt took under 2 hours for all three tests. This time, plan for 40–50 minutes per test.</li>
<li><b>You can't skip a question or go back.</b> Check every answer before you click Next.</li>
<li><b>Every question counts.</b> Never guess fast just to finish.</li>
</ul>
<h3>A routine for every question</h3>
<ol>
<li>Read the whole question. In Writing, also read the sentence before and after.</li>
<li>Predict the answer in your own words before you look at the choices.</li>
<li>Cross out choices you know are wrong, and name the reason for each one.</li>
<li>Choose from what's left, then reread the sentence with your answer in it.</li>
</ol>
<h3>When you're stuck</h3>
<p>Eliminate what you can. A careful guess between two choices has a 50% chance. A rushed guess among four has 25%.</p>
<h3>Body and mind</h3>
<ul><li>Sleep at least 8 hours the night before, and eat breakfast.</li><li>Take a break between tests if the testing center allows it.</li><li>If you feel rushed, stop and take three slow breaths. There is no clock.</li></ul>
<div class="qc"><h4>Quick check</h4>
<details><summary>Why do the first few questions matter most?</summary><p>The test is adaptive. Early correct answers move you to harder questions, which are worth more points.</p></details>
<details><summary>About how long should you plan to spend on each test this time?</summary><p>40–50 minutes. There's no time limit, and slowing down prevents careless mistakes.</p></details></div>`},

/* ============================ WRITING ============================ */
{id:"boundaries", test:"writing", title:"Sentence boundaries: run-ons, comma splices, fragments", mins:15, topics:["boundaries"], html:`
<p class="lead">This is the most-tested grammar skill on ACCUPLACER Writing. Once you can spot a complete sentence, you can fix almost every one of these questions.</p>
<h3>1. What makes a complete sentence</h3>
<p>A complete sentence (also called an <b>independent clause</b>) has three things: a <b>subject</b> (who or what), a <b>verb</b> (the action or state), and a <b>complete thought</b>.</p>
<div class="ex"><span class="yes">✓</span> The bus was late.<br><span class="yes">✓</span> We missed the movie.</div>
<p><b>The stand-alone test:</b> say the words out loud by themselves. If they sound finished, it's a complete sentence. If you're left waiting for more, it isn't.</p>
<h3>2. Dependent words make a thought incomplete</h3>
<p>Put one of these words in front of a sentence and it can no longer stand alone:</p>
<p class="chips">because · although · though · when · while · if · since · after · before · unless · until · whereas · which · who · that</p>
<div class="ex"><span class="no">✗</span> Because the bus was late. <span class="note">(Because what happened?)</span><br><span class="yes">✓</span> Because the bus was late, we missed the movie.</div>
<h3>3. The three errors</h3>
<table class="lt"><tr><th>Error</th><th>What it looks like</th><th>Example</th></tr>
<tr><td>Run-on</td><td>Two sentences with nothing between them</td><td>She studied hard she passed.</td></tr>
<tr><td>Comma splice</td><td>Two sentences joined by only a comma</td><td>She studied hard, she passed.</td></tr>
<tr><td>Fragment</td><td>An incomplete thought posing as a sentence</td><td>Because she studied hard.</td></tr></table>
<h3>4. Four correct ways to join two sentences</h3>
<ol>
<li><b>Period:</b> She studied hard. She passed.</li>
<li><b>Semicolon:</b> She studied hard; she passed.</li>
<li><b>Comma + FANBOYS</b> (<b>F</b>or, <b>A</b>nd, <b>N</b>or, <b>B</b>ut, <b>O</b>r, <b>Y</b>et, <b>S</b>o): She studied hard, so she passed.</li>
<li><b>Dependent word:</b> Because she studied hard, she passed. / She passed because she studied hard.</li>
</ol>
<p class="tip"><b>Comma rule with dependent words:</b> if the dependent part comes <i>first</i>, put a comma after it. If it comes <i>second</i>, usually no comma.</p>
<h3>5. The biggest trap: however, therefore, and friends</h3>
<p>These words <b>sound</b> like joining words but are not FANBOYS: <i>however, therefore, moreover, furthermore, consequently, nevertheless, thus, instead, for example, as a result, in addition</i>.</p>
<p>When they connect two complete sentences, use a semicolon (or period) before and a comma after.</p>
<div class="ex"><span class="no">✗</span> The plan was risky, however it worked.<br><span class="yes">✓</span> The plan was risky; however, it worked.<br><span class="yes">✓</span> The plan was risky. However, it worked.</div>
<h3>6. Semicolon trap</h3>
<p>A semicolon works like a period: there must be a complete sentence on <b>both</b> sides.</p>
<div class="ex"><span class="no">✗</span> Because it rained; we stayed inside.<br><span class="yes">✓</span> Because it rained, we stayed inside.</div>
<h3>How to attack a boundary question</h3>
<ol><li>Find the place where the two ideas meet.</li><li>Ask: is the part before it a complete sentence? Is the part after it?</li><li>Both complete → you need a period, semicolon, or comma + FANBOYS. One incomplete → a comma or no punctuation.</li></ol>
<div class="qc"><h4>Quick check: correct or incorrect?</h4>
<details><summary>1. The store was closed, we went home.</summary><p>Incorrect: comma splice. Fix: <i>The store was closed, so we went home.</i> or <i>The store was closed; we went home.</i></p></details>
<details><summary>2. Although the test was hard. She finished early.</summary><p>Incorrect: fragment. Fix: <i>Although the test was hard, she finished early.</i></p></details>
<details><summary>3. The team lost; however, the fans cheered.</summary><p>Correct: semicolon before <i>however</i>, comma after, complete sentences on both sides.</p></details>
<details><summary>4. My phone died I couldn't call you.</summary><p>Incorrect: run-on. Fix: <i>My phone died, so I couldn't call you.</i></p></details></div>`},

{id:"punctuation", test:"writing", title:"Punctuation: commas, semicolons, colons, dashes, apostrophes", mins:18, topics:["punctuation"], html:`
<p class="lead">Punctuation questions test a small set of rules. Learn the five comma rules and the three "never" rules and you'll handle most of them.</p>
<h3>1. The five times you need a comma</h3>
<ol>
<li><b>After an introduction:</b> <i>After the game, we left.</i> / <i>However, the plan failed.</i></li>
<li><b>Around extra information</b> (a pair of commas): <i>Dr. Lee, who has taught for twenty years, will retire.</i></li>
<li><b>Before FANBOYS joining two sentences:</b> <i>I called, but nobody answered.</i></li>
<li><b>Between items in a list of three or more:</b> <i>eggs, milk, and bread</i></li>
<li><b>Between two describing words you could swap:</b> <i>a long, boring meeting</i> (= a boring, long meeting)</li>
</ol>
<h3>2. Extra vs. essential information (the removal test)</h3>
<p>Cross out the phrase. If the sentence still makes sense and you still know <i>who</i> or <i>which</i>, the phrase is extra: put commas around it. If removing it changes which person or thing you mean, it's essential: no commas.</p>
<div class="ex"><span class="yes">✓</span> My mother, who is a nurse, works nights. <span class="note">(You have one mother; the nurse part is extra.)</span><br>
<span class="yes">✓</span> Students who study daily score higher. <span class="note">(Which students? Only those who study daily: essential, no commas.)</span></div>
<p class="tip"><b>Match your pairs:</b> if extra information opens with a comma, it must close with a comma, unless it ends the sentence.</p>
<h3>3. The three "never" rules</h3>
<ul>
<li><b>Never</b> put a comma between a subject and its verb. <span class="no">✗</span> <i>The students in the back row, were talking.</i></li>
<li><b>Never</b> put a comma between a verb and its object. <span class="no">✗</span> <i>She bought, a new laptop.</i></li>
<li><b>Never</b> put a comma before <i>that</i> when it introduces essential information. <span class="no">✗</span> <i>The book, that I borrowed is overdue.</i></li>
</ul>
<h3>4. Semicolons</h3>
<p>Only two uses: between two complete sentences, or between list items that already contain commas.</p>
<div class="ex"><span class="yes">✓</span> We visited Austin, Texas; Denver, Colorado; and Boise, Idaho.</div>
<h3>5. Colons</h3>
<p>A colon must come after a <b>complete sentence</b>. What follows explains or lists.</p>
<div class="ex"><span class="yes">✓</span> She needed three things: time, money, and patience.<br>
<span class="no">✗</span> She needed: time, money, and patience. <span class="note">("She needed" isn't complete.)</span></div>
<h3>6. Dashes</h3>
<p>A <b>pair</b> of dashes works like a pair of commas around extra information. A <b>single</b> dash works like a colon. Don't mix: if extra information opens with a dash, close it with a dash.</p>
<div class="ex"><span class="no">✗</span> My cousin — a chef, cooked dinner.<br><span class="yes">✓</span> My cousin — a chef — cooked dinner.</div>
<h3>7. Apostrophes</h3>
<table class="lt"><tr><th>Meaning</th><th>Form</th><th>Example</th></tr>
<tr><td>One owner</td><td>'s</td><td>the student's book</td></tr>
<tr><td>More than one owner (plural ending in s)</td><td>s'</td><td>the students' books</td></tr>
<tr><td>Plural not ending in s</td><td>'s</td><td>the children's toys</td></tr>
<tr><td>Just a plural, nobody owns anything</td><td>no apostrophe</td><td>three apples (<span class="no">✗</span> apple's)</td></tr></table>
<p><b>Sound-alikes the test loves.</b> Test each by expanding it:</p>
<ul>
<li><b>it's</b> = it is · <b>its</b> = belongs to it</li>
<li><b>they're</b> = they are · <b>their</b> = belongs to them · <b>there</b> = a place</li>
<li><b>who's</b> = who is · <b>whose</b> = belongs to whom</li>
<li><b>you're</b> = you are · <b>your</b> = belongs to you</li>
</ul>
<div class="qc"><h4>Quick check</h4>
<details><summary>1. The dog wagged it's tail.</summary><p>Incorrect. "It is tail" makes no sense, so use <i>its</i>.</p></details>
<details><summary>2. The players' uniforms were washed. (many players)</summary><p>Correct: plural owner ending in s takes s'.</p></details>
<details><summary>3. The reason is simple: we ran out of time.</summary><p>Correct: complete sentence before the colon, explanation after.</p></details>
<details><summary>4. The man who lives next door, is a firefighter.</summary><p>Incorrect: comma between the subject (the man who lives next door) and the verb (is). Remove it.</p></details>
<details><summary>5. Ms. Ortiz who coaches soccer, teaches math.</summary><p>Incorrect: the extra information needs a comma on both sides: <i>Ms. Ortiz, who coaches soccer, teaches math.</i></p></details></div>`},

{id:"agreement", test:"writing", title:"Agreement and pronouns", mins:12, topics:["agreement"], html:`
<p class="lead">Agreement questions hide the subject or the pronoun's noun so the wrong answer sounds right. The fix is always the same: find the real subject first.</p>
<h3>1. Subject–verb agreement: cross out the middle</h3>
<p>Words between the subject and verb try to trick your ear. Cross out phrases starting with <i>of, in, on, with, along with, as well as, together with</i>.</p>
<div class="ex">The box <s>of old photographs</s> <b>is</b> in the attic.<br>The teacher, <s>along with her students,</s> <b>was</b> late.</div>
<h3>2. Words that are always singular</h3>
<p class="chips">each · every · everyone · everybody · anyone · someone · somebody · no one · nobody · either · neither · one</p>
<div class="ex"><span class="yes">✓</span> Each of the players <b>has</b> a locker.<br><span class="yes">✓</span> Neither of the answers <b>is</b> correct.</div>
<h3>3. Group nouns are usually singular</h3>
<p><i>team, company, family, committee, class, audience, government</i> → treat as one thing.</p>
<div class="ex"><span class="yes">✓</span> The committee <b>has</b> made <b>its</b> decision.</div>
<h3>4. Compound subjects</h3>
<ul><li><b>A and B</b> → plural: <i>Maya and Leo <b>are</b> here.</i></li>
<li><b>A or B / neither A nor B</b> → match the closer one: <i>Neither the coach nor the players <b>were</b> ready.</i></li></ul>
<h3>5. Flipped sentences</h3>
<p>When the subject comes after the verb, flip it back in your head.</p>
<div class="ex">There <b>are</b> many reasons. → Many reasons are there.<br>On the shelf <b>sit</b> three trophies. → Three trophies sit on the shelf.</div>
<h3>6. Pronoun agreement and clarity</h3>
<p>A pronoun must match the noun it replaces (one → it/he/she, many → they), and it must be clear which noun that is.</p>
<div class="ex"><span class="no">✗</span> The company raised their prices. → <span class="yes">✓</span> its prices<br>
<span class="no">✗</span> When Kim called Ana, she was upset. <span class="note">(Who was upset?)</span> → <span class="yes">✓</span> Kim was upset when she called Ana.</div>
<h3>7. Pronoun case: I or me?</h3>
<table class="lt"><tr><th>Doing the action (subject)</th><th>Receiving the action (object)</th></tr>
<tr><td>I, he, she, we, they, who</td><td>me, him, her, us, them, whom</td></tr></table>
<p><b>Drop-the-other-person trick:</b> cover the other name and see what sounds right.</p>
<div class="ex">The coach gave time to Jordan and <s>I</s> <b>me</b>. → "gave time to me" ✓<br>
<s>Me</s> and him went. → "Him went"? No → <b>He and I</b> went.<br>
Between you and <b>me</b> (always <i>me</i> after between, to, for, with).</div>
<p class="tip"><b>Who or whom:</b> answer the question with he or him. "He" → <i>who</i>. "Him" → <i>whom</i>. (Both end in m.)</p>
<div class="qc"><h4>Quick check</h4>
<details><summary>1. The list of supplies (is / are) on the board.</summary><p><b>is</b>: cross out "of supplies"; the subject is list.</p></details>
<details><summary>2. Everybody in the two classes (want / wants) a break.</summary><p><b>wants</b>: everybody is singular.</p></details>
<details><summary>3. My sister and (I / me) built the shelf.</summary><p><b>I</b>: "I built the shelf."</p></details>
<details><summary>4. The team celebrated (its / their) victory.</summary><p><b>its</b>: a team is one group.</p></details></div>`},

{id:"tense_mod", test:"writing", title:"Verb tense, modifiers, and parallel structure", mins:12, topics:["tense_mod"], html:`
<p class="lead">These questions test whether a sentence is logically consistent: the same time frame, the right thing doing the action, and matching items in a list.</p>
<h3>1. Keep tense consistent</h3>
<p>Look at the other verbs in the sentence and the paragraph. Stay in that time frame unless the meaning shows a real change in time.</p>
<div class="ex"><span class="no">✗</span> Last summer she worked at a bakery and bakes bread daily.<br><span class="yes">✓</span> Last summer she worked at a bakery and baked bread daily.</div>
<h3>2. Use "had" for the earlier of two past events</h3>
<div class="ex"><span class="yes">✓</span> By the time we arrived, the movie <b>had started</b>.</div>
<h3>3. Irregular verbs after has / have / had</h3>
<p>Use the third form: <i>has gone</i> (not has went), <i>had seen</i> (not had saw), <i>have written</i>, <i>had begun</i>, <i>has done</i>, <i>had eaten</i>.</p>
<h3>4. Dangling modifiers</h3>
<p>An opening phrase describes the <b>first noun after the comma</b>. If that noun can't do the action, the sentence is wrong.</p>
<div class="ex"><span class="no">✗</span> Walking to class, the rain soaked her. <span class="note">(The rain was walking?)</span><br>
<span class="yes">✓</span> Walking to class, she got soaked by the rain.</div>
<p class="tip">On the test: ask "who is doing the -ing action?" and pick the answer that puts that person right after the comma.</p>
<h3>5. Misplaced modifiers</h3>
<p>Put describing words next to what they describe.</p>
<div class="ex"><span class="no">✗</span> She served sandwiches to the kids on paper plates.<br><span class="yes">✓</span> She served the kids sandwiches on paper plates.</div>
<h3>6. Parallel structure</h3>
<p>Items in a list or comparison must have the same grammatical form.</p>
<div class="ex"><span class="no">✗</span> She likes hiking, swimming, and to bike.<br><span class="yes">✓</span> She likes hiking, swimming, and biking.<br>
<span class="no">✗</span> He is not only smart but also has kindness.<br><span class="yes">✓</span> He is not only smart but also kind.</div>
<p>Watch these pairs: <i>both … and</i>, <i>either … or</i>, <i>neither … nor</i>, <i>not only … but also</i>, <i>more … than</i>.</p>
<div class="qc"><h4>Quick check</h4>
<details><summary>1. After she had ate dinner, she studied.</summary><p>Incorrect: <i>had eaten</i>.</p></details>
<details><summary>2. Covered in mud, I washed the dog.</summary><p>Incorrect: it sounds like I'm covered in mud. Fix: <i>I washed the dog, which was covered in mud.</i></p></details>
<details><summary>3. The job requires typing, filing, and answering phones.</summary><p>Correct: all three items end in -ing.</p></details></div>`},

{id:"transitions", test:"writing", title:"Transitions", mins:8, topics:["transitions"], html:`
<p class="lead">Transition questions are logic questions, not vocabulary questions. Decide how the two ideas relate, then pick the word.</p>
<h3>The method</h3>
<ol><li>Cover the transition word.</li><li>Read the sentence before and the sentence after.</li><li>Name the relationship: <i>same direction, opposite direction, cause → effect, example, or time order</i>.</li><li>Pick the word from that group.</li></ol>
<table class="lt"><tr><th>Relationship</th><th>Words</th></tr>
<tr><td>Adds more, same direction</td><td>also, furthermore, in addition, moreover, similarly, likewise</td></tr>
<tr><td>Contrast, opposite direction</td><td>however, but, although, yet, nevertheless, on the other hand, instead, in contrast</td></tr>
<tr><td>Cause → effect</td><td>therefore, so, as a result, consequently, thus, for this reason</td></tr>
<tr><td>Example</td><td>for example, for instance, such as, specifically</td></tr>
<tr><td>Time order</td><td>first, then, next, later, finally, meanwhile, afterward</td></tr>
<tr><td>Restating or summing up</td><td>in other words, in short, overall, in conclusion</td></tr></table>
<h3>Worked example</h3>
<div class="ex">The bridge was closed for repairs. ______, drivers had to take a 20-minute detour.<br>
Relationship: the closing <b>caused</b> the detour → cause/effect → <b>As a result</b>.</div>
<p class="tip"><b>Twin trap:</b> if two answer choices mean the same thing (for example <i>therefore</i> and <i>thus</i>), and only one answer can be right, both are probably wrong.</p>
<div class="qc"><h4>Quick check</h4>
<details><summary>1. Maria studied for weeks. ______, she failed the exam.</summary><p>Contrast (expected success, got failure): <b>However</b> / <b>Nevertheless</b>.</p></details>
<details><summary>2. Many fruits are high in vitamin C. ______, one orange gives you a full day's supply.</summary><p>Example: <b>For example</b>.</p></details></div>`},

{id:"concision", test:"writing", title:"Concision and word choice", mins:8, topics:["concision"], html:`
<p class="lead">When every choice is grammatically correct, the test wants the clearest and shortest one that keeps the meaning.</p>
<h3>1. Cut repetition</h3>
<table class="lt"><tr><th>Wordy</th><th>Concise</th></tr>
<tr><td>the reason is because</td><td>the reason is that / because</td></tr>
<tr><td>return back, repeat again</td><td>return, repeat</td></tr>
<tr><td>3 p.m. in the afternoon</td><td>3 p.m.</td></tr>
<tr><td>each and every</td><td>each</td></tr>
<tr><td>due to the fact that</td><td>because</td></tr>
<tr><td>at this point in time</td><td>now</td></tr>
<tr><td>past history, free gift, end result</td><td>history, gift, result</td></tr></table>
<p class="tip">Strategy: after checking grammar, choose the shortest answer that keeps all the meaning. It's right most of the time when the choices are close.</p>
<h3>2. Prefer active voice</h3>
<div class="ex">Wordy: The ball was thrown by Sam.<br>Better: Sam threw the ball.</div>
<h3>3. Match the tone</h3>
<p>Essays and articles use formal language. Cut slang: <i>super, a ton of, kinda, totally, stuff, awesome</i>.</p>
<h3>4. Words that get confused</h3>
<ul>
<li><b>affect</b> (verb: to influence) · <b>effect</b> (noun: a result)</li>
<li><b>than</b> (comparing) · <b>then</b> (time)</li>
<li><b>accept</b> (receive) · <b>except</b> (excluding)</li>
<li><b>fewer</b> (things you count: fewer cars) · <b>less</b> (amounts: less traffic)</li>
<li><b>could have</b>, never "could of"</li>
</ul>
<div class="qc"><h4>Quick check</h4>
<details><summary>1. "Due to the fact that it rained, the game was postponed until a later date."</summary><p>Better: <i>Because it rained, the game was postponed.</i></p></details>
<details><summary>2. The new rule will (affect / effect) every student.</summary><p><b>affect</b>: here it's a verb.</p></details></div>`},

{id:"organization", test:"writing", title:"Organization: adding, deleting, and placing sentences", mins:8, topics:["organization"], html:`
<p class="lead">These questions ask whether a sentence belongs in a paragraph and where. The answer depends on the paragraph's main point.</p>
<h3>1. Add or delete a sentence?</h3>
<ol><li>State the paragraph's main point in a few words.</li><li>Ask: does this sentence directly support that point?</li><li>Yes → keep or add it. No (off-topic, even if interesting or true) → delete or don't add it.</li><li>Then check the <b>reason</b> in your chosen answer. The reason must be accurate too.</li></ol>
<div class="ex">Paragraph about the benefits of community gardens + a sentence about gardens in ancient Mesopotamia → <b>delete</b>: it shifts from benefits to history.</div>
<h3>2. Where does this sentence go?</h3>
<p>Look for clues that point backward or forward:</p>
<ul><li><b>This, these, that, such</b>: the sentence before must name what "this" refers to.</li><li><b>Also, another, too</b>: something similar must come before.</li><li><b>Then, next, finally</b>: follow time order.</li><li><b>However</b>: must follow an opposite idea.</li></ul>
<h3>3. Introduction and conclusion sentences</h3>
<p>The best first sentence introduces the paragraph's main topic. The best last sentence sums up or connects to the main point, without adding a new topic.</p>
<h3>4. Combining sentences</h3>
<p>Pick the choice that joins ideas clearly with no repeated words:</p>
<div class="ex">Sam is a nurse. Sam works nights. → <b>Sam, a nurse, works nights.</b></div>
<div class="qc"><h4>Quick check</h4>
<details><summary>A paragraph explains how to save money on groceries. Should the writer add: "Grocery stores first appeared in the 1900s."?</summary><p>No: it's history, not a money-saving tip.</p></details></div>`},

/* ============================ READING ============================ */
{id:"reading_method", test:"reading", title:"The reading method and wrong-answer traps", mins:10, topics:["main_idea","detail","inference","purpose","vocab","structure","paired"], html:`
<p class="lead">ACCUPLACER Reading is an open-book test: every answer is in the passage. Wrong answers usually sound reasonable but aren't supported by the text.</p>
<h3>The 4-step method</h3>
<ol>
<li><b>Read the question first</b> so you know what to look for.</li>
<li><b>Read the passage actively.</b> After each paragraph, sum it up in 3–5 words in your head ("trees cool streets", "trees uneven, poor areas hotter").</li>
<li><b>Predict the answer</b> in your own words before looking at the choices.</li>
<li><b>Prove it.</b> Point to the sentence that supports your answer. No sentence, no answer.</li>
</ol>
<h3>The four wrong-answer traps</h3>
<table class="lt"><tr><th>Trap</th><th>How to spot it</th></tr>
<tr><td>Too extreme</td><td>Words like <i>always, never, all, only, completely, proves</i>. Passages rarely go that far.</td></tr>
<tr><td>Too narrow</td><td>True, but only about one sentence or paragraph (common on main idea questions).</td></tr>
<tr><td>Outside knowledge</td><td>True in real life but never stated in the passage.</td></tr>
<tr><td>Twisted</td><td>Uses words from the passage but changes their meaning or reverses the relationship.</td></tr></table>
<p class="tip">If two answers both seem right, return to the passage and find the exact words. The one with proof wins.</p>
<div class="qc"><h4>Quick check</h4>
<details><summary>A passage says "some cities have started planting trees in shaded-poor areas." An answer says "all cities now plant trees in poor areas." Which trap?</summary><p>Too extreme: "some" became "all".</p></details></div>`},

{id:"main_detail", test:"reading", title:"Main idea and supporting details", mins:8, topics:["main_idea","detail"], html:`
<p class="lead">The main idea is the one point the whole passage supports. Details are the evidence.</p>
<h3>Finding the main idea</h3>
<ul><li>Check the first and last sentences of the passage. The main idea often lives there.</li><li>Combine your paragraph summaries into one sentence.</li><li>The right answer covers <b>every</b> paragraph. If it only fits one, it's a detail.</li><li>Watch for a turn word (<i>however, but, despite</i>): the author's real point often comes after it.</li></ul>
<div class="ex">Paragraph 1: trees cool streets. Paragraph 2 (starts with <i>Despite</i>): trees uneven, poor areas hotter, some cities responding.<br>
Main idea = <b>trees cool cities, but uneven tree cover leaves some residents hotter, and cities are starting to respond.</b></div>
<h3>Detail questions ("According to the passage…")</h3>
<ol><li>Find the key word from the question in the passage.</li><li>Read the sentence before, the sentence itself, and the sentence after.</li><li>Choose the answer that restates it. It will use different words with the same meaning.</li></ol>
<div class="qc"><h4>Quick check</h4>
<details><summary>Why is "Trees release water vapor through their leaves" a weak main idea answer for the trees passage?</summary><p>It's true but too narrow: it describes one sentence, not the whole passage.</p></details></div>`},

{id:"inference", test:"reading", title:"Inference: what the passage suggests", mins:8, topics:["inference"], html:`
<p class="lead">An inference is a small, safe step from what the passage says. The right answer must be true based on the text, not just possibly true.</p>
<h3>Keep the step small</h3>
<div class="ex">Text: "Each morning, before the house was awake, I heard him pick out scales, stopping and starting whenever he missed."<br>
<span class="yes">✓</span> He was determined. <span class="note">(Practices daily, keeps restarting: well supported.)</span><br>
<span class="no">✗</span> He became a professional pianist. <span class="note">(Too big a leap.)</span></div>
<h3>Character and tone inferences</h3>
<p>Judge people by their <b>actions</b> and other people's <b>reactions</b>. A mother silently squeezing someone's hand suggests she's moved, not annoyed.</p>
<h3>"The author would most likely agree…"</h3>
<p>Find the author's main claim, then choose the answer that is consistent with it and no stronger. A careful author who says "may work for some businesses" won't agree with "should never be tried."</p>
<p class="tip">Test each choice by asking: "Which sentence proves this?" If you need outside knowledge or guessing, eliminate it.</p>
<div class="qc"><h4>Quick check</h4>
<details><summary>Text: "Maria checked her watch for the third time and tapped her foot." Best inference?</summary><p>She is impatient or waiting for something. "She is late for a job interview" is a bigger leap than the text supports.</p></details></div>`},

{id:"purpose_structure", test:"reading", title:"Author's purpose, tone, and structure", mins:8, topics:["purpose","structure"], html:`
<p class="lead">These questions ask <i>why</i> the author wrote something and <i>how</i> the passage is built.</p>
<h3>Purpose verbs</h3>
<p>Correct answers usually start with one of these: <b>explain, describe, argue, persuade, compare, contrast, criticize, illustrate, introduce, narrate</b>.</p>
<ul><li>Facts and how something works → <i>explain / describe</i></li><li>Takes a side, uses "should" → <i>argue / persuade</i></li><li>A story with characters → <i>narrate / describe an experience</i></li></ul>
<h3>Why did the author include this part?</h3>
<p>Ask what the part <b>does</b> for the paragraph: gives an example, compares to something familiar, introduces a contrast, or supports a claim.</p>
<div class="ex">"…much as sweat cools the skin" → compares an unfamiliar process to a familiar one, to <b>explain</b> it.</div>
<h3>Structure patterns</h3>
<table class="lt"><tr><th>Pattern</th><th>Signal words</th></tr>
<tr><td>Time order</td><td>first, then, later, by the end</td></tr>
<tr><td>Cause and effect</td><td>because, as a result, led to</td></tr>
<tr><td>Problem and solution</td><td>problem, challenge, respond, solve</td></tr>
<tr><td>Compare and contrast</td><td>similarly, however, unlike, both</td></tr>
<tr><td>Claim and evidence</td><td>argue, studies show, for example</td></tr></table>
<h3>Fact vs. opinion</h3>
<p>Facts can be checked. Opinions include judgment words (<i>best, should, unfortunately, clearly, beautiful</i>) or are marked as someone's view (<i>supporters say, critics argue</i>).</p>
<div class="qc"><h4>Quick check</h4>
<details><summary>A passage begins with a problem and ends with what cities are doing about it. What structure is it?</summary><p>Problem and solution.</p></details></div>`},

{id:"vocab", test:"reading", title:"Vocabulary in context", mins:6, topics:["vocab"], html:`
<p class="lead">These questions ask what a word means <i>in this sentence</i>. The most common meaning is often the trap.</p>
<h3>The substitution method</h3>
<ol><li>Cover the word.</li><li>Reread the sentence and put in your own simple word.</li><li>Choose the answer closest to your word.</li><li>Plug your choice back into the sentence to check it.</li></ol>
<div class="ex">"New trees cost money to plant and <b>maintain</b>." Your word: <i>take care of</i> → answer: <b>care for</b>, not <i>claim</i> (another meaning of maintain).</div>
<p class="tip">Use the surrounding sentences too: contrast words (<i>but, however</i>) signal an opposite meaning; <i>and</i> signals a similar one.</p>
<div class="qc"><h4>Quick check</h4>
<details><summary>"The senator's speech was <b>sharp</b>; several listeners felt insulted." Sharp most nearly means…</summary><p><b>Harsh</b> or critical, not "pointed" or "intelligent". The clue is "insulted".</p></details></div>`},

{id:"paired", test:"reading", title:"Two-passage questions", mins:6, topics:["paired"], html:`
<p class="lead">Two short passages on the same topic. The questions ask how the authors' views relate.</p>
<h3>The method</h3>
<ol><li>After Passage A, write a one-line summary of the author's view.</li><li>After Passage B, do the same.</li><li>Decide the relationship before reading the questions.</li></ol>
<h3>Common relationships</h3>
<ul><li><b>Agree</b>: both make the same point, maybe with different evidence.</li><li><b>Disagree</b>: B rejects A's claim.</li><li><b>Qualify</b>: B accepts some of A but limits it ("may work for some, not all"). This is the most common answer.</li><li><b>Extend</b>: B adds a new example or consequence.</li></ul>
<p class="tip">Be careful with "B proves A wrong". Usually B only questions or limits A.</p>
<div class="qc"><h4>Quick check</h4>
<details><summary>A says four-day weeks boost productivity. B says it works for offices but not hospitals or factories. Relationship?</summary><p>B <b>qualifies</b> A: it accepts the idea for some jobs but questions whether it applies to all.</p></details></div>`},

/* ============================ MATH ============================ */
{id:"percents", test:"math", title:"Ratios, rates, and percents", mins:12, topics:["percents"], html:`
<p class="lead">Percent and ratio problems are the most common real-world questions on QAS. Learn these four tools.</p>
<h3>1. Percent of a number</h3>
<p>Change the percent to a decimal (move the point two places left), then multiply.</p>
<div class="ex">35% of 60 → 0.35 × 60 = <b>21</b></div>
<h3>2. Discounts and increases: use one multiplier</h3>
<ul><li>Increase by 20% → × 1.20</li><li>Decrease by 25% → × 0.75 (you pay 100% − 25%)</li></ul>
<div class="ex">$80 jacket, 25% off → 80 × 0.75 = <b>$60</b>. <span class="note">(Trap: $20 is the discount, not the price.)</span></div>
<h3>3. Percent change</h3>
<div class="formula">percent change = (new − old) ÷ old × 100</div>
<div class="ex">$40 → $50: (50 − 40) ÷ 40 = 0.25 = <b>25% increase</b>. <span class="note">Always divide by the ORIGINAL value.</span></div>
<h3>4. Proportions and rates</h3>
<p>Set two fractions equal with the same units in the same places, then cross-multiply.</p>
<div class="ex">3 cups for 4 servings; how many for 10?<br>3/4 = x/10 → 4x = 30 → x = <b>7.5 cups</b></div>
<p><b>Unit rate</b>: divide to get "per one". 180 miles in 3 hours = 60 miles per hour. In 5 hours: 60 × 5 = 300 miles.</p>
<h3>5. Finding the whole</h3>
<div class="ex">12 is 30% of what number? → 12 = 0.30 × n → n = 12 ÷ 0.30 = <b>40</b></div>
<div class="qc"><h4>Quick check</h4>
<details><summary>1. What is 15% of 200?</summary><p>0.15 × 200 = 30</p></details>
<details><summary>2. A $50 item rises 10%. New price?</summary><p>50 × 1.10 = $55</p></details>
<details><summary>3. Price drops from $80 to $60. Percent decrease?</summary><p>(80 − 60) ÷ 80 = 0.25 = 25%</p></details>
<details><summary>4. 2 teachers for every 30 students. How many teachers for 225 students?</summary><p>2/30 = x/225 → 30x = 450 → x = 15</p></details></div>`},

{id:"equations", test:"math", title:"Equations, inequalities, and systems", mins:15, topics:["equations"], html:`
<p class="lead">Solving for x is a balance: whatever you do to one side, do to the other. Most mistakes are sign errors, so write every step.</p>
<h3>1. Two-step equations</h3>
<p>Undo addition or subtraction first, then multiplication or division.</p>
<div class="ex">3x − 7 = 11<br>+7 both sides: 3x = 18<br>÷3 both sides: x = <b>6</b><br>Check: 3(6) − 7 = 11 ✓</div>
<h3>2. Variables on both sides</h3>
<div class="ex">5x + 2 = 2x + 14<br>−2x: 3x + 2 = 14 → 3x = 12 → x = <b>4</b></div>
<h3>3. Distribute first</h3>
<div class="ex">2(x + 3) = 16 → 2x + 6 = 16 → 2x = 10 → x = <b>5</b></div>
<h3>4. Inequalities: the one extra rule</h3>
<p>When you multiply or divide both sides by a <b>negative</b> number, <b>flip</b> the inequality sign.</p>
<div class="ex">−2x + 5 > 13 → −2x > 8 → divide by −2 and flip → x <b>&lt;</b> −4</div>
<h3>5. Writing equations from words</h3>
<table class="lt"><tr><th>Words</th><th>Math</th></tr>
<tr><td>per, each, every (a rate)</td><td>multiply by the variable</td></tr>
<tr><td>one-time fee, starting amount</td><td>added once (the constant)</td></tr>
<tr><td>is, equals, total</td><td>=</td></tr>
<tr><td>at least / no less than</td><td>≥</td></tr>
<tr><td>at most / no more than</td><td>≤</td></tr></table>
<div class="ex">$25 per month plus $40 activation → C = <b>25m + 40</b></div>
<h3>6. Systems of two equations: elimination</h3>
<p>Add or subtract the equations so one variable disappears.</p>
<div class="ex">x + y = 10<br>x − y = 4<br>Add: 2x = 14 → x = 7 → 7 + y = 10 → y = <b>3</b></div>
<p class="tip"><b>Plug in the answers:</b> if the choices are numbers, try each one in the equation. It's slower but almost never wrong.</p>
<div class="qc"><h4>Quick check</h4>
<details><summary>1. 4x + 9 = 33</summary><p>4x = 24 → x = 6</p></details>
<details><summary>2. −3x ≤ 12</summary><p>Divide by −3 and flip: x ≥ −4</p></details>
<details><summary>3. A gym charges $30 to join and $15 per month. Total cost after m months?</summary><p>C = 15m + 30</p></details>
<details><summary>4. 2x + y = 11 and x − y = 1. Find x.</summary><p>Add: 3x = 12 → x = 4</p></details></div>`},

{id:"functions", test:"math", title:"Functions, slope, and lines", mins:12, topics:["functions"], html:`
<p class="lead">Lines and functions describe how one quantity changes with another. QAS tests reading them from equations, tables, graphs, and word problems.</p>
<h3>1. Slope</h3>
<div class="formula">slope m = (y₂ − y₁) ÷ (x₂ − x₁) = rise ÷ run</div>
<div class="ex">Through (2, 3) and (6, 11): (11 − 3) ÷ (6 − 2) = 8 ÷ 4 = <b>2</b></div>
<ul><li>Positive slope: line goes up left to right. Negative: goes down.</li><li>Horizontal line: slope 0. Vertical line: undefined.</li><li>Parallel lines have equal slopes.</li></ul>
<h3>2. Slope-intercept form: y = mx + b</h3>
<p><b>m</b> is the slope; <b>b</b> is the y-intercept, where the line crosses the y-axis, at the point (0, b).</p>
<div class="ex">y = −3x + 5 → slope −3, crosses the y-axis at (0, 5)</div>
<h3>3. Lines in word problems</h3>
<p>Slope = the rate (per month, per mile). y-intercept = the starting value or fixed fee.</p>
<div class="ex">A taxi charges $3 plus $2 per mile: y = 2x + 3. The 2 is the cost per mile; the 3 is the starting fee.</div>
<h3>4. Function notation</h3>
<p>f(4) means "put 4 in for x and calculate". Use parentheses for negatives.</p>
<div class="ex">f(x) = x² − 3x → f(4) = 16 − 12 = <b>4</b><br>f(−2) = (−2)² − 3(−2) = 4 + 6 = <b>10</b></div>
<h3>5. Tables</h3>
<p>To check if a table is linear, see whether y changes by the same amount each time x goes up by 1. That change is the slope.</p>
<div class="qc"><h4>Quick check</h4>
<details><summary>1. Slope through (1, 2) and (3, 8)?</summary><p>(8 − 2) ÷ (3 − 1) = 6 ÷ 2 = 3</p></details>
<details><summary>2. If g(x) = 2x² + 1, find g(3).</summary><p>2(9) + 1 = 19</p></details>
<details><summary>3. y = 4x − 7. Slope and y-intercept?</summary><p>Slope 4; y-intercept (0, −7)</p></details></div>`},

{id:"exponents", test:"math", title:"Exponents and polynomials", mins:12, topics:["exponents"], html:`
<p class="lead">A handful of rules cover nearly every exponent and polynomial question.</p>
<h3>1. Exponent rules</h3>
<table class="lt"><tr><th>Rule</th><th>Example</th></tr>
<tr><td>Multiply same base → add exponents</td><td>x³ · x⁴ = x⁷</td></tr>
<tr><td>Divide same base → subtract</td><td>x⁶ ÷ x² = x⁴</td></tr>
<tr><td>Power of a power → multiply</td><td>(x²)³ = x⁶</td></tr>
<tr><td>Power of a product → apply to each</td><td>(2x³)² = 4x⁶</td></tr>
<tr><td>Zero exponent</td><td>x⁰ = 1</td></tr>
<tr><td>Negative exponent → flip</td><td>x⁻² = 1/x²</td></tr></table>
<p class="tip">Trap: (2x³)² is <b>4</b>x⁶, not 2x⁶. The number gets squared too.</p>
<h3>2. Combining like terms</h3>
<p>Only terms with the same variable and exponent combine: 3x² + 5x² = 8x², but 3x² + 5x stays as it is.</p>
<h3>3. Multiplying: FOIL</h3>
<p>First, Outer, Inner, Last.</p>
<div class="ex">(x + 4)(x − 3) = x² − 3x + 4x − 12 = <b>x² + x − 12</b></div>
<h3>4. Factoring x² + bx + c</h3>
<p>Find two numbers that <b>multiply to c</b> and <b>add to b</b>.</p>
<div class="ex">x² − 9x + 20 → multiply to 20, add to −9 → −4 and −5 → <b>(x − 4)(x − 5)</b></div>
<p><b>Difference of squares:</b> x² − 25 = (x − 5)(x + 5)</p>
<h3>5. Solving by factoring</h3>
<div class="ex">x² − 9x + 20 = 0 → (x − 4)(x − 5) = 0 → x = 4 or x = 5</div>
<div class="qc"><h4>Quick check</h4>
<details><summary>1. Simplify (3x²)³</summary><p>27x⁶</p></details>
<details><summary>2. Expand (x − 2)(x − 5)</summary><p>x² − 7x + 10</p></details>
<details><summary>3. Factor x² + 6x + 8</summary><p>(x + 2)(x + 4)</p></details>
<details><summary>4. Simplify x⁸ ÷ x³</summary><p>x⁵</p></details></div>`},

{id:"stats", test:"math", title:"Statistics and probability", mins:10, topics:["stats"], html:`
<p class="lead">QAS statistics questions are about describing data and reading charts carefully.</p>
<h3>1. The four measures</h3>
<table class="lt"><tr><th>Measure</th><th>How to find it</th><th>Example: 3, 4, 7, 9, 12, 15</th></tr>
<tr><td>Mean (average)</td><td>sum ÷ how many</td><td>50 ÷ 6 ≈ 8.33</td></tr>
<tr><td>Median</td><td>middle value after sorting; with two middles, average them</td><td>(7 + 9) ÷ 2 = 8</td></tr>
<tr><td>Mode</td><td>most frequent value</td><td>none</td></tr>
<tr><td>Range</td><td>highest − lowest</td><td>15 − 3 = 12</td></tr></table>
<p class="tip">Always <b>sort</b> the numbers before finding the median.</p>
<h3>2. Outliers</h3>
<p>An extreme value pulls the <b>mean</b> strongly toward it but barely moves the <b>median</b>.</p>
<div class="ex">30, 70, 72, 75, 78: mean 65, median 72. Remove 30: mean 73.75, median 73.5. The mean moved much more.</div>
<h3>3. Finding a missing value from the mean</h3>
<div class="ex">The mean of 4 scores is 80, so their total is 4 × 80 = 320. If three scores are 75, 82, 90 (sum 247), the fourth is 320 − 247 = <b>73</b>.</div>
<h3>4. Probability</h3>
<div class="formula">P(event) = favorable outcomes ÷ total outcomes</div>
<div class="ex">5 red, 3 blue, 2 green: P(blue) = 3/10</div>
<p>Two independent events both happening: <b>multiply</b>. P(heads, then heads) = 1/2 × 1/2 = 1/4.</p>
<h3>5. Reading charts</h3>
<p>Before answering, read the title, both axis labels, the units, and the scale (does each gridline count by 1, 5, or 10?).</p>
<div class="qc"><h4>Quick check</h4>
<details><summary>1. Median of 8, 2, 5, 10, 6?</summary><p>Sorted 2, 5, 6, 8, 10 → 6</p></details>
<details><summary>2. Mean of 3 tests is 85. Total points?</summary><p>255</p></details>
<details><summary>3. A die is rolled. P(number greater than 4)?</summary><p>5 or 6 → 2/6 = 1/3</p></details></div>`},

{id:"geometry", test:"math", title:"Geometry basics", mins:8, topics:["geometry"], html:`
<p class="lead">QAS geometry is mostly about using the right formula. Draw a quick sketch for every geometry problem.</p>
<h3>Formulas to know</h3>
<table class="lt"><tr><th>Shape</th><th>Perimeter / circumference</th><th>Area</th></tr>
<tr><td>Rectangle</td><td>2(l + w)</td><td>l × w</td></tr>
<tr><td>Triangle</td><td>add the sides</td><td>½ × base × height</td></tr>
<tr><td>Circle</td><td>2πr</td><td>πr²</td></tr></table>
<p><b>Volume of a box:</b> l × w × h. <b>Cylinder:</b> πr²h.</p>
<h3>Pythagorean theorem (right triangles only)</h3>
<div class="formula">a² + b² = c²   (c is the side across from the right angle)</div>
<div class="ex">Legs 6 and 8: 36 + 64 = 100 → c = <b>10</b>. Common sets to recognize: 3-4-5, 6-8-10, 5-12-13.</div>
<h3>Angles</h3>
<ul><li>Angles in a triangle add to 180°.</li><li>Angles on a straight line add to 180°.</li><li>Angles around a point add to 360°.</li></ul>
<h3>Two-step problems</h3>
<div class="ex">Area 48, length 8 → width = 48 ÷ 8 = 6 → perimeter = 2(8 + 6) = <b>28</b></div>
<p class="tip">Trap: radius vs. diameter. If you're given the diameter, halve it before using πr².</p>
<div class="qc"><h4>Quick check</h4>
<details><summary>1. Circle with diameter 10: area?</summary><p>r = 5 → 25π</p></details>
<details><summary>2. Triangle angles are 50° and 60°. Third angle?</summary><p>180 − 110 = 70°</p></details>
<details><summary>3. Right triangle, hypotenuse 13, one leg 5. Other leg?</summary><p>169 − 25 = 144 → 12</p></details></div>`}
];

/* ------------- 14-day plan, timed (minutes) ------------- */
window.DAYS = [
 {title:"Learn the test, then find your Writing starting point", steps:[
   {k:"lesson",id:"strategy",m:6},
   {k:"official",m:40,label:"Official ACCUPLACER Writing practice test (College Board)"},
   {k:"review",m:14,label:"Start your error log: for every miss, write the skill, your answer, the right answer, and why you missed it"}]},
 {title:"Find your Reading and Math starting points", steps:[
   {k:"official",m:25,label:"Official ACCUPLACER Reading practice test"},
   {k:"official",m:30,label:"Official ACCUPLACER Math (QAS) practice test"},
   {k:"review",m:5,label:"Log your misses and circle the 3 skills you missed most"}]},
 {title:"Writing: sentence boundaries", steps:[
   {k:"warm",m:5,label:"Warm-up: redo 2 missed questions from your error log"},
   {k:"lesson",id:"boundaries",m:15},
   {k:"drill",test:"writing",topics:["boundaries"],m:8},
   {k:"extra",m:20,label:"Extra practice: Khan Academy grammar, run-ons and fragments",url:"https://www.khanacademy.org/humanities/grammar"},
   {k:"review",m:12,label:"Log misses; rewrite each wrong sentence correctly"}]},
 {title:"Writing: punctuation", steps:[
   {k:"warm",m:5,label:"Warm-up: redo 2 missed questions from your error log"},
   {k:"lesson",id:"punctuation",m:18},
   {k:"drill",test:"writing",topics:["punctuation"],m:10},
   {k:"extra",m:15,label:"Extra practice: Khan Academy grammar, punctuation",url:"https://www.khanacademy.org/humanities/grammar"},
   {k:"review",m:12,label:"Log misses; write the comma rule each one broke"}]},
 {title:"Reading: method, main idea, inference", steps:[
   {k:"warm",m:5,label:"Warm-up: redo 2 missed questions from your error log"},
   {k:"lesson",id:"reading_method",m:10},
   {k:"lesson",id:"main_detail",m:8},
   {k:"lesson",id:"inference",m:8},
   {k:"drill",test:"reading",topics:["main_idea","detail","inference"],m:18},
   {k:"review",m:11,label:"For each miss, find the sentence that proves the right answer"}]},
 {title:"Writing: agreement, tense, modifiers", steps:[
   {k:"warm",m:5,label:"Warm-up: redo 2 missed questions from your error log"},
   {k:"lesson",id:"agreement",m:12},
   {k:"lesson",id:"tense_mod",m:12},
   {k:"drill",test:"writing",topics:["agreement","tense_mod"],m:10},
   {k:"extra",m:10,label:"Extra practice: Khan Academy grammar, agreement and pronouns",url:"https://www.khanacademy.org/humanities/grammar"},
   {k:"review",m:11,label:"Log misses"}]},
 {title:"Math: percents and equations", steps:[
   {k:"warm",m:5,label:"Warm-up: redo 2 missed questions from your error log"},
   {k:"lesson",id:"percents",m:12},
   {k:"lesson",id:"equations",m:15},
   {k:"drill",test:"math",topics:["percents","equations"],m:15},
   {k:"review",m:13,label:"Rework every miss on paper, step by step"}]},
 {title:"Reading: purpose, vocabulary, two passages + full Reading test", steps:[
   {k:"warm",m:5,label:"Warm-up: redo 2 missed questions from your error log"},
   {k:"lesson",id:"purpose_structure",m:8},
   {k:"lesson",id:"vocab",m:6},
   {k:"lesson",id:"paired",m:6},
   {k:"test",test:"reading",m:22},
   {k:"review",m:13,label:"Review every miss; name the trap you fell for"}]},
 {title:"Writing: transitions, concision, organization", steps:[
   {k:"warm",m:5,label:"Warm-up: redo 2 missed questions from your error log"},
   {k:"lesson",id:"transitions",m:8},
   {k:"lesson",id:"concision",m:8},
   {k:"lesson",id:"organization",m:8},
   {k:"drill",test:"writing",topics:["transitions","concision","organization"],m:10},
   {k:"extra",m:10,label:"Extra practice: Khan Academy grammar",url:"https://www.khanacademy.org/humanities/grammar"},
   {k:"review",m:11,label:"Log misses"}]},
 {title:"Math: functions and exponents", steps:[
   {k:"warm",m:5,label:"Warm-up: redo 2 missed questions from your error log"},
   {k:"lesson",id:"functions",m:12},
   {k:"lesson",id:"exponents",m:12},
   {k:"drill",test:"math",topics:["functions","exponents"],m:18},
   {k:"review",m:13,label:"Rework every miss on paper"}]},
 {title:"Math: statistics and geometry + full Math test", steps:[
   {k:"warm",m:5,label:"Warm-up: redo 2 missed questions from your error log"},
   {k:"lesson",id:"stats",m:10},
   {k:"lesson",id:"geometry",m:8},
   {k:"test",test:"math",m:25},
   {k:"review",m:12,label:"Rework every miss on paper"}]},
 {title:"Writing: full test + fix weak spots", steps:[
   {k:"test",test:"writing",m:25},
   {k:"weak",test:"writing",m:25,label:"Reread the lessons for your 2 weakest Writing skills and redo their quick checks (see My progress)"},
   {k:"review",m:10,label:"Log misses"}]},
 {title:"Official Writing test under real conditions", steps:[
   {k:"lesson",id:"strategy",m:5,label:"Reread: How to take the ACCUPLACER"},
   {k:"official",m:40,label:"Official ACCUPLACER Writing practice test, no notes, no phone"},
   {k:"review",m:15,label:"Review every miss and compare with Day 1"}]},
 {title:"Light review and rest (about 35 minutes)", steps:[
   {k:"lesson",id:"strategy",m:6,label:"Reread: How to take the ACCUPLACER"},
   {k:"weak",test:"all",m:15,label:"Reread the lesson for your single weakest skill"},
   {k:"review",m:10,label:"Read through your whole error log one last time"},
   {k:"review",m:4,label:"Pack your ID and directions; sleep 8+ hours"}]}
];
