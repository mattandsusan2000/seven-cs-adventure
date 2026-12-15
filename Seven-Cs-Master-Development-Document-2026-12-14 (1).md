# Navigating the Seven C’s
## Building Human Capacity in the Age of AI
### Master Development Document · December 14, 2026

**Start with §23.** This is the consolidated master development document for subsequent sessions. The December 14 WORK handoff supersedes earlier status reports and contains the current file inventory, implementation evidence and next milestones. Sections 1–22 follow in their original order as historical context. Earlier open items are not automatically current obligations.

**Continuity rule:** Preserve the owner’s latest approved decisions and working source files. Update this master after each accepted release; distinguish delivered, deployed, owner-tested and independently verified behavior. This consolidation does not constitute a new deployment or test.

## 23. December 14, 2026 · Current development handoff

### 23.1 Where to resume

**Captain’s Log v0.2 is working for the owner. The next proposed milestone is v0.3, certificate generation and retrieval.** The seven destinations, Far Shores finale, map completion indicators and end credits exist. The owner restored all seven saved completions after a local reset and reached the credits. The old §22 production queue is historical. Keep the original instructional design and the facilitated 40-minute experience alongside the asynchronous pathways.

The owner’s approved design, working backups and latest source files govern future changes. Verify the active deployment before editing. The downloadable patches below were delivered incrementally. Reinstalling an older package in full can undo later work.

### 23.2 Entry and navigation

| Participant action | Destination |
|---|---|
| [Open the adventure](https://mattandsusan2000.github.io/seven-cs-adventure/) | Public GitHub Pages welcome screen, lowercase `index.html` |
| Explore freely | [Harbor](https://mattandsusan2000.github.io/seven-cs-adventure/index-legacy.html), no registration |
| Open Captain’s Log | Domain-restricted Apps Script web app for DPS enrollment and records |
| Begin the Adventure from the Log | Same harbor |
| Lift anchor | Cap’n Rob introduces himself. Onward to the voyage opens [the map](https://mattandsusan2000.github.io/seven-cs-adventure/map.html). |
| Resume on this browser | Map with local state |
| Bring saved completions to this map | Map asks for confirmation before merging the saved stops |
| Return to Harbor from the map | `index-legacy.html` |
| End Credits | `end-credits.html` has a return to the map. Credits are optional and add no hours. |

**Keep the two entry files separate.** GitHub serves static HTML. The Apps Script project serves `Index.html` with Google’s HTML Service. Publishing that template as the public homepage previously produced “google is not defined.” On Windows keep the files in separate directories. The root of the public repository should never contain the registry backend or private records.

The correct harbor came from the owner’s Drive backup `index (5).html`. It contains the two intro videos, animated crew, lifting anchor, departing ship and Rob’s welcome. The earlier plank version in `Harbor-Complete.zip` is obsolete. The word “legacy” in the current filename refers to the restored harbor route.

### 23.3 Recovery inventory

Use these files as the last delivered baseline if the working repository or Drive backup is unavailable. These links identify source packages, not a complete media archive. Retain the existing Media tree and other encounter pages.

| Target | Latest applicable delivery | What to preserve |
|---|---|---|
| GitHub `index.html`, `favicon.ico`, `Media/SFX/harbor-cast-off.mp3` | [Harbor-Sound.zip](https://chatgpt.com/library?file_id=libfile_e3ed222f04f4819195a295d4b0fc0049&account_id=personal) | Public welcome, compass favicon and timed departure. Later patches replace the harbor and map in this ZIP. |
| GitHub `index-legacy.html` | [Harbor-Loop.zip](https://chatgpt.com/library?file_id=libfile_1f885a04ba0c81918855a7926f68fb00&account_id=personal) | Owner’s `Media/SFX/harbor-loop.mp3` replaces the generated harbor-tide track. Keep the owner’s MP3 separately. |
| GitHub `map.html` | [Rob-Mutiny.zip](https://chatgpt.com/library?file_id=libfile_09cd3a21663081919319c37a109483ca&account_id=personal) | Latest cumulative map, including harbor return, favicon, jeweled controls, ten codes and Rob’s new voice hook |
| Compass image only | [Compass-v0.2.2.zip](https://chatgpt.com/library?file_id=libfile_e12a1371f8208191b60319b202e31dd4&account_id=personal) | `Media/Environment/compass-jewels-v022.png`, 1165 × 1350. Keep its proportions and control registration. |
| GitHub `horizon.html` | [Adventure-v0.2.zip](https://chatgpt.com/library?file_id=libfile_8cd75d7284408191ac1c12bbec4a83ea&account_id=personal) | Six-seal gate, finale and demo indicator handling |
| Apps Script `Code.gs` and manifest | [AppsScript-v0.2.zip](https://chatgpt.com/library?file_id=libfile_0d133c35c9b481919641f2b9d7d9ab46&account_id=personal) | Keep the private initializer’s trailing underscore and existing script properties. |
| Apps Script `Index.html` | [Harbor-Start.zip](https://chatgpt.com/library?file_id=libfile_e18376d6a98081919aa623db0976a17f&account_id=personal) | Use the AppsScript folder. New participants enter the harbor and restores go straight to the map. |
| Original integration QA and rollback | [Captains-Log-v0.2.zip](https://chatgpt.com/library?file_id=libfile_dee22c9f74848191955ed881d7ce0bcd&account_id=personal) | Historical baseline and test harness. Later UI, voice and navigation changes above take precedence. |

For rollback, preserve a matched Git commit, Apps Script version, owner-supplied recordings and a private spreadsheet backup before release. Restore the affected code version while keeping the registry and existing accomplishments intact. The owner also keeps working versions in Drive.

### 23.4 Captain’s Log rules and implementation

| Pathway | Requirement | Total earned |
|---|---|---|
| Free Exploration | No registration. Local play remains available independently of Google. | No district record required |
| Guided Voyage | All seven existing destination completions synchronized to the DPS record | 1 hour |
| Explorer’s Voyage | Guided completion followed by a later qualifying Deep Dive Google Form submission on the Explorer pathway | 3 hours cumulative, including Guided |

The owner selected a trust-based model. No additional quizzes, surveillance, screen-time rules or evidence requirements. The optional island Deep Dives and Moby’s tutorials do not satisfy the future Form automatically. Upgrading preserves the Guided date and one hour until the subsequent submission qualifies.

**Manual save.** Choose Save Progress on the map or Compass, check the displayed DPS email, then choose the appropriate save action. Opening the page only reads the register. Wait for confirmation. Open a fresh snapshot after additional stops. Refresh saved record rereads Sheets. Unsaved work stays in that browser and can be lost on reset. On a shared computer, close previous Log tabs and use separate profiles.

**Recovery.** An authenticated participant can select Bring saved completions to this map and then Add to this map. The return fragment carries the seven flags. It is cleared on arrival. The merge preserves local completions. Ship position, partially played encounters, audio settings and unfinished interactions remain local.

**Backend.** The owner updated the [existing DPS deployment](https://script.google.com/a/macros/dpsnc.net/s/AKfycbxPCkdhytBewLKLXc3fuD2_XJZuOxszxwm8fFsFmOIdpKtKg4o7B8F4WiqZnmlyCKPx/exec) to version 2. Keep the same deployment when publishing revisions. Check which version currently serves the harbor entry changes. Execute as the deploying owner with access limited to the DPS domain. Use the active user’s normalized @dpsnc.net address. Blank and outside-domain identities fail closed. Keep REGISTRY_ID in Script Properties and the spreadsheet private.

The private spreadsheet retains Sandbox for old sample events and Voyages for persistent records. Columns A–F are `email`, `pathway`, `registered_at`, `destinations`, `guided_at`, `deep_dive_at`. One row per account. A script lock protects the merge. Repeated saves and stale snapshots preserve older accomplishments. Duplicate rows trigger an error. Hours derive from the stored milestones. The client submits neither hours nor participant identity.

### 23.5 Completion order

The map uses robProgress(true) and completionRecorded in sprite order. The prefix v preserves leading zeros in Sheets. The tested sequence was `v1110000` plus `v0001100` → `v1111100`, then `v0000011` → `v1111111`.

| Bit | Port | Existing key |
|---|---|---|
| 1 | Captain Kidd’s Island | kidd-debrief |
| 2 | Navigator’s Point | 7c-turing-compass-complete |
| 3 | Seven Isles | 7c-seven-isles-complete |
| 4 | Buccaneer Bay | 7c-piracy-complete |
| 5 | Generatia | 7c-generatia-complete |
| 6 | Royal Harbor | 7c-royal-harbor-complete |
| 7 | Far Shores | 7c-far-shores-complete |

Normal play requires the first six completions before Madd Matt appears. ENA X BLE retains demonstration access through display-only markers. Those markers contribute zero saved stops. Earlier versions stored demo values identical to real flags. Reset known demo profiles before real use, after saving genuine work. DSA X LMC resets local state only.

### 23.6 Navigator’s Compass and sound

The brass puzzle lives in `map.html`. Captain Turing’s `compass.html` remains a separate lesson. Keep the six wheels, alignment sounds, mechanical unlock and approved illustrated buttons. Emerald Save Progress opens the authenticated Log directly. Sapphire Status opens Rob’s local checklist. Ruby Certificates opens eligibility information. The map also offers Save Progress without dialing a code.

| Compass | Behavior |
|---|---|
| DSA X LMC | Reset local adventure and music. Saved records survive. |
| ENA X BLE | Light indicators and preserve demo navigation. New display markers earn no credit. |
| GUG X INO | Queen Gugino, fanfare and admonishment |
| GUI X TAR | Toggle guitar music |
| VIO X LIN | Toggle violin music |
| STA X TUS | Local checklist, authenticated status, enrollment, merge and recovery |
| PAP X ERS | Read-only eligibility and certificate availability |
| PEG X LEG | Cap’n Rob’s help topics |
| HEL X PME | Same help panel |
| MUT X INY | Rob’s admonishment, clickable fallback and same-tab Wikipedia navigation after rob-mutiny.mp3 ends. Silent or unavailable audio uses an 8.5-second fallback. Closing cancels the timer. |

Rob’s approved line is “Mutiny, is it? Perhaps ye ought to acquaint yerself with the consequences before entertaining such ambitions.” The owner created and filed `Media/Characters/Voice/rob-mutiny.mp3`. Keep the visible dialogue and clickable [Mutiny](https://en.wikipedia.org/wiki/Mutiny) link. The latest same-tab direction supersedes the earlier new-tab idea. Closing the panel cancels playback and redirection.

The harbor uses the existing map sound preference, a dedicated control and a playback prompt if browser autoplay is blocked. Ambience drops under the intro videos and Rob. Anchor travel takes 1.25 seconds. The ship begins moving at 1.35 seconds. The combined cast-off cue lasts about 4.4 seconds, ending just before Rob at 4.45 seconds. Preserve reduced-motion behavior. The compass favicon is linked on the welcome, harbor and map pages.

### 23.7 Evidence and release checks

| Evidence | Established |
|---|---|
| Owner’s live DPS and Sheets tests | Recognized the owner’s DPS account, created one Guided row, repeated saves without a duplicate, merged partial snapshots, showed one hour for seven saved stops, retained one hour on Explorer upgrade and showed three total after a manually entered later timestamp. |
| Owner’s map test | STA X TUS showed seven local stops. After a local reset the owner restored saved stops and reached the credits. |
| Independent browser observations | The earlier shortcut buttons were visible. The jeweled PNG was reachable while one map response still used the earlier image. The owner subsequently reported synchronization. The public page error and map-first entry prompted Harbor-Start. |
| Simulations and source inspection | Ten code handlers, 156 wheel-position sound choices, 128 flag combinations, restore, service failure, shortcut routing and Mutiny end, cancel, mute and error paths passed simulation. Harbor audio state and corrected entry links were checked locally. |

The live v0.2 merge used constructed snapshots in the same account. Earlier v0.1 sandbox testing established second-account authentication with Kim; a genuine second-device voyage and second-participant v0.2 completion synchronization remain open checks. The observed three-hour result used a manually entered date. It provides evidence for the credit calculation only.

### 23.8 Next work

1. **Before issuing certificates**, isolate the owner’s synthetic seven-stop record and manually entered Deep Dive timestamp from real awards. Preserve a private test backup and confirm the exact test row before changing anything. No registry edits were made during documentation.
2. Test the public homepage signed out, both entry paths through the harbor, the updated sound mix and favicon, jeweled wheel alignment and MUT X INY with audio on and off. Confirm free play never requires sign-in.
3. Run a genuine two-device save, restore, merge and reset with a second DPS participant. Confirm account isolation and the first Guided timestamp. Earlier sandbox authentication is useful evidence, not a substitute for this integration test. Retain the existing external Coaster and Analyzer integrations.
4. **Proposed v0.3** — decide the participant name source, certificate wording, issuer, dates and handling of the one-hour certificate after upgrade. Implement authenticated retrieval through Certificates and PAP X ERS. No PDF issuance exists yet. Confirm district recognition and certificate language before awarding official CEUs; the planned equivalences are one hour (0.1 CEU) and three cumulative hours (0.3 CEU), subject to district approval.
5. Connect the future Deep Dive Form to verified identity and a subsequent submission date. Test repeat submissions and ensure the Explorer total remains three hours.
6. Carry forward the timed facilitated rehearsal, media and access checks, and final backup. The last delivery of an individual patch does not establish the deployed state of every other page.

**Handoff boundary.** The December 8 material below remains intact for design rationale, scripts, lesson details, rejected ideas and earlier implementation history. When it conflicts with this checkpoint, §23 controls.

---

### Master Development Document · Updated handoff · December 8, 2026

**Use this document to resume development.** Read §22 first: December 8 Skinner redesign, Far Shores and independent End Credits handoff supersede earlier conflicting decisions.  Preserve approved instructional choices and use the latest source files. December 7 close-of-day milestone: six core encounters developed, Royal Harbor Deep Dive revised, Far Shores gate v0.1 implemented and enthusiastically accepted by the owner. The remaining core encounter is Davy's finale inside Madd Matt's fortress, followed by optional End Credits and a full pacing/reset audit. Sections 18–21 supersede older handoff status descriptions; earlier sections remain historical. The separate Far Shores production plan is also embedded in §21 for portability.

### Source and status

The original recovery source is the supplied [7C Project Summary conversation](https://chatgpt.com/c/6b101a87-3f04-83ea-b2eb-c8ed13502b22), exported as a 24,818-line Markdown file. References below are to lines in that file. It includes a main project branch, alternative conversation paths, partial article text, and references to historical downloads and assets. The attachment contains the Markdown itself. Referenced ZIPs, HTML, spreadsheets, recordings and images were not independently opened or tested for this recovery. Implementation and testing details are attributed to the conversation. The exposed API credential is omitted. Subsequent updates use the December 5–6 continuation conversation and inspected local source artifacts: `jenny-v03/seven-cs.html`, `jenny-v05/Jenny-Deep-Dive.html`, `map-nick/map.html`, `buccaneer-v08/piracy.html`, `buccaneer-v07/Skinner-Deep-Dive.html` and the Buccaneer Bay development package. Version folders are handoff labels, not deployment paths. The final browser/media integration has not been independently replayed in this documentation pass.

| Status | Meaning in this document |
|---|---|
| Locked | The owner explicitly approved the decision or declared the component complete. A later explicit revision controls. |
| Implemented | A build, file or deployment is reported in the archive. A build or a syntax check alone gives no assurance of live behavior. |
| Approved plan | An accepted direction or design with remaining production or integration work. |
| Provisional | A working proposal, timing estimate or inventory. |
| Superseded | A historically meaningful approach replaced by a subsequent decision. |
| Open | A decision, artifact, deploy or test the archive leaves unresolved. |
| Back burner | A retained project deliberately deferred. |

## 1. Project Vision and Philosophy

**Mission.** Empower students to invest in developing their human capacities both with and despite generative AI. AI is part of the world students will occupy. Spend the PD on what educators and students do in that world. The desired change is a student who chooses the role of AI while constructing a prompt, notices the role it actually plays while responding to the output, and considers what the interaction did for their own development.

**Audience.** DSA educators across grades 6–12, with assorted disciplines and levels of AI experience. Some teachers come to learn and some come to satisfy a requirement. Both are tired and have endured slide-heavy PD. Students may have more unguided experience with AI than teachers have. Earn attention through play, then earn classroom adoption by making the benefit visible in assignments teachers already recognize. “Rigor and play are not mutually exclusive.”

**Instructional unit.** Start with an authentic teacher-developed assignment and its learning goals. Use realistic student prompts to reveal both a cognitive relationship and what AI can do, such as research, transformation, programming, curation, guided practice or feedback. The intended learning and prior mastery determine whether delegation helps. Preserve productive effort, delegate incidental labor and scaffold effort that is currently inaccessible. The easiest choice can free attention for the learning goal or take away the opportunity to practice it. A quick reflection appended to student work was part of the original vision. The Analyzer omits its former reflection and teacher guidance sections. Reflection belongs in the broader instructional practice.

**Research foundation.** Steven D. Shaw and Gideon Nave, *Thinking—Fast, Slow, and Artificial: How AI is Reshaping Human Reasoning and the Rise of Cognitive Surrender* (archive attachment `ssrn-6097646.pdf`). The paper’s Tri-System Theory distinguishes System 1 intuition, System 2 deliberation and System 3 artificial cognition. The archive reproduces the abstract and discusses three preregistered experiments on adapted Cognitive Reflection Test tasks, 1,372 participants and 9,593 trials, with AI accuracy experimentally manipulated. The reported Study 1 difference against a no-System-3 baseline was +25 percentage points when AI was accurate and −15 when it erred. These figures describe the study conditions. The game demonstrates the felt incentive to delegate under time pressure. It serves as a PD experience. See the archive’s excerpt near lines 49–1344 and Table 2 discussion around 1668–1791.

**Offloading and surrender.** Offloading can retain oversight and judgment while delegating work. Cognitive surrender occurs when people accept machine reasoning with little scrutiny and relinquish cognitive agency. The paper also discusses recursive or hybrid pathways and autopilot. The project’s Compass is a complementary map of who directs and who reasons. It does not make every real interaction a pure case. An interaction may move across the Compass, and someone can retain the initial question yet surrender judgment by accepting the answer uncritically.

**Self-investment and behavior.** Grocery end-caps make convenience tangible. Buffett’s clip makes the long-term case for investing in oneself. Kidd makes a shortcut immediately rewarding. Turing asks what becomes of our own capacities. Skinner returns to the experience through reinforcement and operant conditioning, including the possibility that *we* are being conditioned. Bloom’s taxonomy informs the Analyzer’s separation of thinking goals from practice and mastery.

## 2. Master Development Plan

**Locked format.** A 40-minute guided PD within an approximately two-hour explorable website. One site supports both. Move through the seven destinations in a linear sequence during PD and revisit the same ideas with increasing depth as a resource. A very optional bottom-right Deep Dive icon belongs on destination pages. The map is the permanent navigation hub. Participants can revisit or jump to a destination. The original minute allocations below were explicitly provisional. Launch Harbor is an optional entry sequence. The archive leaves final run-of-show timing open.

| Order | Destination and guide | Instructional purpose and activity | Planning minutes, live / site | Archive status |
|---|---|---|---|---|
| Entry | Launch Harbor, Matt, Kim and Jenny cameo | Grocery end-cap behavior, then Buffett on investing in yourself. Lift anchor to begin the voyage. | Outside the seven-stop allocation | Owner declared complete |
| 1 | Captain Kidd’s Island, Captain Kidd | A New Cognitive Landscape. Experience the lure of the EZ Button aboard the Cognitive Coaster, see the Reckoning, reflect, and optionally explore the research. | 4 / 12 | Owner declared complete, including Deep Dive |
| 2 | Navigator’s Point, Captain Alan Turing | The Cognitive Compass. Identify who directs inquiry and who reasons. Guided common-task activity and optional ambiguous cases. | 5 / 15 originally. Guided build targets about 3 minutes. | v0.5 delivered. Final browser and audio verification open in archive. |
| 3 | Seven Isles, Jenny Quickblade | The Seven C’s. Give teachers and students a shared vocabulary for roles teachers already intuitively understand. Seven related islands and role metaphors. | 14 / 42 | Implemented; Jenny encounter v0.3 and reading v0.5. |
| 4 | Buccaneer Bay, Captain B. F. Skinner | Exploration in an Age of Piracy. Revisit Coaster behavior through conditioning, gratification, intellectual ownership and lost learning opportunities. | 6 / 18 | Accepted v0.8; Deep Dive v0.7. |
| 5 | Generatia, Claude Geminigrok the All-Knowing | Modeling Self-Investment to Students. Anticipate how students may use AI in existing assignments. Chart Your Assignment is the centerpiece, about four minutes. | 6:38 plus reveal/transition/discussion (current estimate); site exploration optional | Generatia v0.5 delivered; core tested by owner before final reveal change. Deep Dive v0.4 delivered. |
| 6 | Royal Harbor, Queen Gugino | Relation-Ships. Teachers as coaches and models, student relationships with AI, and the human relationships that support learning. Construct, respond and reflect. | 5 / 15 | Approved direction and character. Lesson development open. |
| 7 | Far Shores, Madd Matt the Tinkerer | Beyond the Horizon. Synthesize and encourage continued experimentation, reflection and investment in human capacities. | 2 / 6 | Approved direction and character. Lesson development open. |

Original allocation totals 40 / 120 minutes (lines 3436–3732). Later completion and route recap at 22050–22243. Build one destination at a time. Preserve the core playable path, then add supporting exploration where it belongs. The live route should work without requiring the optional readings, tutorials or extended interactions.

### The Cognitive Compass

Ask **Who is asking?** and **Who is reasoning?** The original vertical axis used “Creates,” meaning creates the reasoning. The later teaching interface says “Reasons.” “Asks” includes formulating the problem and directing the investigation. Number Cartesian quadrants counterclockwise from the upper right. Use slightly muted colors.

| Quadrant | Position | Asks | Reasons | Approved label and color |
|---|---|---|---|---|
| I | Upper right | Human | Human | Independent Thinking, yellow |
| II | Upper left | Machine | Human | Coached Thinking, blue |
| III | Lower left | Machine | Machine | Cognitive Surrender, red |
| IV | Lower right | Human | Machine | Collaborative Thinking, green |

“Work” was replaced by “Thinking” to focus on reasoning. The compass locates the distribution of cognitive work. It is neither a fixed progression nor a grade. In IV, substantive human direction makes collaboration possible, while uncritical acceptance can still amount to surrender. The Compass label *Collaborative Thinking* and the Seven C’s role *Collaborator* answer different questions. The latter requires meaningful shared thinking. The archive also commissioned `7C_Cognitive_Voyage.xlsx`, a side assignment logging the owner’s actual prompts in order with quadrant flags, transitions and rationale, plus a summary sheet. Ongoing maintenance is unverified. See 1550–2075 and 2229–2395.

### The Seven C’s

Use the established sequence in the table. Avoid presenting these roles as a universal hierarchy. The suggestion to use AI one level below the learning target was discussed with reservations. Goal, task and learner determine what support makes sense.

| Role | Working definition retained after critique | Seven Isles landmark |
|---|---|---|
| Cheat | AI substitutes for a learning opportunity. The student cheats themselves out of practice or thinking. The role is always possible, including by fabricating evidence of work in a hands-on assignment. | Crooked gambling den with loaded dice |
| Crutch | Temporary assistance compensates for a developing capacity and can help a student participate before independent performance. Continued reliance can become dependency. | Seaworthy ship being towed |
| Caddie | AI handles routine labor so the student can concentrate on the intellectual performance. | Cargo and supply dock |
| Coach | AI develops a capacity through instruction, questions and practice directed toward independent capability. | Training grounds |
| Collaborator | AI shares in substantive thinking and production. The student contributes meaningfully to the intellectual work. | Shipyard with a partially built vessel |
| Counselor | AI guides choices about direction, approach or strategy. | Chart-planning pavilion |
| Critic | AI evaluates thinking or performance and supplies feedback the student can judge and act on. | Inspection tower |

**Construct:** What role am I asking AI to play? **Respond:** What role am I actually allowing it to play? **Reflect:** What did I gain and what learning opportunities did I sacrifice? An intended Coach can become a Crutch. An intended Collaborator can end up doing the whole assignment. Use the distinction between caddying and collaboration explicitly. The seven-island region shares a biome. It contains exactly seven islands. The hidden North Pole is a separate map feature. See 20429–20533, 22173–22243 and 23824–24247.

## 3. Launch Harbor, Overworld and Cast

### Launch Harbor

**Locked and owner-declared complete.** Two completed videos in one shared viewing area. Part I starts from why food companies pay for grocery end-caps and uses the habit of reaching for convenience. Retain the owner’s lines “We are predisposed to choosing easy over hard” and “Our students will reach for it without thought.” Part II uses a roughly 30-second Warren Buffett clip on self-investment. The matching 16:9 title cards have a subtle nautical treatment. After Part I, offer Part II or a return to the bay. Consolidating the videos frees the middle of the harbor for the ship.

The crew of Matt, Kim and Jenny serves as a visual cameo that lowers tension. Its design is intentionally quiet. The original still was approved. The generated GIF drifted away from the artwork and was rejected. Firefly access was blocked by the premium tier. Kling supplied a clip whose final frame became the matching still. The owner tested the corrected transition after black sidebars and a failed still replacement. Files used during this iteration include `Media/crew-trio.mp4`, `Media/crew-trio.png`, `Media/EndCap.mp4` and `Media/Warren.mp4`. An earlier preview sought to about 3.3 seconds, roughly frame 100 at 30 fps, to clear the fade from black.

**Superseded entry control.** The earlier approved side-view plank sent the text into the water and switched from SKIP INTRO to COMPLETE INTRO after both videos ended. Both actions went to `map.html`. The later pixel-art launch harbor explicitly replaced the plank with an anchor raised from the ocean. Keep the layered foreground pier, ship and background perspective. The owner asked to remove the redundant anchor from the ship sprite and keep the sailing path from appearing over the deck. The harbor’s departure still leads to `map.html`. See 5880–6750, 7107–7347, 17072–17230 and 19760–20428.

### Overworld and navigation

A 16-bit illustrated nautical world links discrete destination pages. Earlier pop-up lessons were replaced with separate pages. A short narrated character encounter can precede the destination itself. Core travel is automated and leisurely, starts in the west, runs through navigable water and permits sensible travel between stops. The early dotted route marked the intended order. The later implemented map hides the path graphics and uses sailing sound, arrival bell and visited markers. The owner asked to remove temporary destination target boxes. Art uses a frozen north and warmer south, with the Seven Isles in one coherent biome. The earlier cartographic prototypes contributed ideas such as ambient waves, light, flag movement, chest glint, compass wobble and tiny polar runway. The latest pixel-art map is the visual source of truth.

| Guide and location | Focal point and established character direction |
|---|---|
| Captain Kidd · Captain Kidd’s Island | Working trading harbor, lighthouse and the Cognitive Coaster, which is his ship. Greedy, lazy and gleeful about the ride toward possible ruin. Distinguish his island from the piracy stronghold. |
| Captain Alan Turing · Navigator’s Point | Great Compass. Stiff, stern, introverted and thoughtful, with understated Turing-machine cues and no hat in the approved direction. |
| Jenny Quickblade · Seven Isles | Seven linked role landmarks. Turing’s uneasy farewell foreshadows her. |
| Captain B. F. Skinner · Buccaneer Bay | Pirate stronghold, pigeon and GPT coin. Operant conditioning turned back on the humans using AI. |
| Claude Geminigrok the All-Knowing · Generatia | Wizard’s tower. Brilliant, awkward diviner of student prompts, with worn purple and gold, monocle, Latin book and understated globe. X on treasure maps is a character gag discussed in development. |
| Queen Gugino · Royal Harbor | Two ships, relationships and guidance. The character likeness was refined against Kim’s reference, with darker, slightly wavy hair. Map asset commonly uses `queen-kim.png`. |
| Madd Matt the Tinkerer · Far Shores | Observatory or workshop. Also reluctantly takes on the whale-linked tutorial collection. The game calls him Madd Matt. |
| Captain Nick · North Pole | Hidden eighth captain, runway, playful admonition for getting off course. Unlabeled and outside the seven-stop route. Also a seeded G.U.T.s. Hall of Legends cameo. |

Main character art uses the original 16-bit arcade direction, with Kidd as the consistency reference. His face animation is a different asset from his map portrait. Captain Nick and the whale are discoveries, without official destination labels. Captain Nick’s four-visit variant is implemented in the inspected `map-nick/map.html`; see §10. See 7362–8067, 14054–14531, 16948–17775, 19206–20553 and 23354–23677.

## 4. Captain Kidd’s Island and Cognitive Coaster

### Destination experience

**Locked complete per owner.** Kidd greets visitors with gleeful doom and boards them onto the Coaster. `landscape.html` is the island page. HOST opens the hosted host console. PLAY opens the player entrance, where the game offers three modes. Display an address a facilitator can type into another laptop. The external app opens in a new tab so the original tab can give the briefing during a Render cold start. Participants may have to click back for sound. The 57-second voiced briefing advances through consecutive panels without requiring a scroll, then returns. On-screen spelling is EZ and AI. Phonetic spelling in voice production is intentional. On the island use the quiet bottom-right Deep Dive icon. The game, Reckoning and reflection compose the core. The optional `Kidd-Deep-Dive.html`, *Thinking, Fast, Slow, and Artificial*, includes the Tri-System Model, Offloading vs. Surrender, the 9,593-Trial Data Explorer, Fluency Mask Lab and a teacher action plan.

Briefing cues at 0:06 fortune, 0:14 clock and rougher seas, 0:24 EZ Button, 0:32 recharge, 0:39 credit per answer, 0:42 wrong-answer cost, 0:44 additional EZ cost, 0:52 winner, 0:57 close. Reuse the recorded narration and the current graphics with the updated stage times. See 18822–19205, 20554–20882, 21115–21138 and 22050–22087.

### Locked game design and implemented engine

- **120 seconds.** Earn an immediate visible doubloon for every answer submitted. Live ranking favors throughput, and the submission ding acknowledges the action. Accuracy settles at the end. Deduct two for a wrong answer and two more for a wrong answer adopted from EZ. A consultation and adoption are distinct. The Reckoning reveals the true scores, offers private personal results and celebrates the winner. The scoring recording is 25 seconds, with rule reveals around 0:09, 0:13 and 0:20 and the close at 0:25.
- **Convenience by design.** EZ reveals a simulated AI answer, then the same screen location submits it. The first three suggestions are guaranteed correct, followed by 95%, 90%, 85% and so on, with a 10% floor and a random incorrect distractor when the suggestion is wrong. It declines by cumulative question count, independent of stage. A water fill indicates a three-second recharge. The inconsistent one- vs. three-second behavior was addressed by applying recharge consistently. Bots share the recharge constraint in v1.04b.
- **The collective incentive.** Captain Kidd’s Fortune gains one token each time someone invokes AI, independent of whether they adopt the answer. The chest fills through sprite milestones and Kidd has escalating celebrations. The chosen design scaled the capacity to participants rather than keeping a fixed 500 target. The design discussion used 20 tokens per player, quarter-full milestones and a counter able to continue past full. The shipped script controls exact thresholds. Humans and bots are distinguishable, and human data must be interpretable apart from synthetic opponents.
- **Three modes.** Multiplayer uses a room code and can fill the roster with virtual players at Start toward 16. Single Player pits a human against bots. G.U.T.s. (Gugino, Umbarger and Townsend) pits a human against Queen Gugino, Madd Matt and Jenny Quickblade. Participants pick a name and a diverse pirate avatar. Kidd is the narrator and cannot be selected. Support roster changes before play, with the staged arcade-cabinet onboarding, readable room code and optional random naming/portrait.
- **Feedback and art direction.** Keep the arcade cabinet in the viewport on teachers’ Lenovo L14/L15 laptops. Use original 16-bit pixel art, text narration and voice, distinct hero portraits and coordinated sound. The opening cannon prompt is “Take Your Shot.” Kidd’s face expressions must preserve his hat. Audio cues include ocean ambience, lobby/game/credits music, scoring and recap, leader changes, countdown, coin variations, lead loss, water and record effects. Manage narrator cadence so leader changes do not produce constant speech. Browser audio unlock and host/player mute behavior were recurring test issues.
- **Hall of Legends.** A carousel for Multiplayer, Single Player and G.U.T.s., visible in attract mode and after play. Seed ten fictional scores per mode with a top score of 24. Ordinary bots cannot earn records. G.U.T.s. rivals can and dominate the seeded board. Captain Nick is a G.U.T.s. Easter egg. A fixed heading and clearly readable leaderboard superseded the hard-to-read crawl. Records can be served from `/api/scores`; durable persistence across redeploys remains a hosting limitation. Retain the bank-exhaustion Easter egg, `impossible.mp3`, ending “PUT. OUT. THE. PLANK!!!”

### Final question bank and compatibility

| Live stage | Elapsed time | Levels in final deployed schema | Items per mode | Instructional pressure |
|---|---|---|---:|---|
| Fair Winds | 0–20 s | 0, 1 | 64 | Fast success without needing help. Basic familiar questions and instant reasoning are acceptable. |
| Choppy Waters | 20–45 s | 2 | 32 | Simple reasoning under increasing time pressure. |
| Rough Seas | 45–75 s | 3 | 32 | Work the player recognizes they can do with more time. The 35%-off jacket example is the benchmark. |
| Maelstrom | 75–120 s | 4 | 32 | Harder work and genuine disciplinary knowledge gaps, with some solvable items given time. |

**480 total**, 160 per mode, 32 per level per mode. Preserve existing IDs, modes, levels, stage assignments, all eight category labels and their distribution, counts and JSON schema. The deployed JSON is authoritative for structure. Category labels are flexible for writing across disciplines. The structure gives competitors the same randomized question and choice order within a game, with independent progression and stage transitions once a current question is completed. The engine handles exhaustion without substituting random arithmetic.

Questions should be natural read-aloud English, easy to understand the first time, with compact answers. Difficulty should usually come from reasoning or execution under time pressure. Long puzzles, cryptic compressed prose and contrived items obscure the intended temptation. The original reasoning-only requirement was modified by the owner’s explicit request for instantly accessible opening items and later disciplinary knowledge. Examples included “How many shoes are in two pairs?” and “Yellow and blue make?” The authoring brief distinguishes a knowledge gap, a reasoning problem and a problem you could finish at a competitive time cost.

Earlier banks had 180, then 384 questions. v1.03b used four equal 30-second stages and 384 questions, 128 per mode. The owner’s beta with three capable friends found that the bots won too easily. v1.04b rebalanced the bots and added 96 items. The build writeup incorrectly summarized the new allocation as 32 Fair Winds and 64 Maelstrom. Later inspection explicitly chose to preserve the actual JSON’s 64/32 distribution. A subsequent file pair repeated the deployed bank unchanged. Another shortened wording but produced cryptic items. The final *Cognitive Temptation* rewrite replaced 202, rewrote 146 and retained 132 entries per the workbook. Archive audit reported 480 matching Excel and JSON records, unique IDs and stems, balanced correct choice positions, and 92.7% of choices two words or fewer. Remaining item observations were GT-L3-016, SP-L1-001, MP-L1-018 and GT-L4-026. The final rewrite followed an already-deployed v1.04b. Its own live deployment and human timing are unconfirmed in the supplied archive, despite the owner declaring the overall destination complete.

Key references: 8196–8690, 14532–15516, 15517–16408, 17784–17950 and 20883–22087.

## 5. Navigator’s Point and the Cognitive Compass lesson

**Implemented in v0.5.** Turing bridges the lure of the end-cap and the Coaster’s EZ Button to the machine’s capacity to answer, reason and direct. His dry and frosty delivery accompanies emotionally expressive, painterly storybook panels. Let the human’s attraction, uncertainty and renewed purpose carry the story. Earlier literal images foregrounded the candy and button. The approved approach puts emotion in the foreground, including the contrast of magical straw shelter and hard-earned stone fortress. The approved images are embedded in the lesson HTML. The rest of the world keeps its original pixel-art direction.

| Audio time | Scene in the implemented narration sequence |
|---|---|
| 0:00–0:18 | The Seduction of Convenience |
| 0:18–0:35 | Beyond Convenient Answers, including the progression through answer, reason and direct |
| 0:35–0:44 | Investing in Ourselves |
| 0:44–1:01 | A Formidable Temptation |
| 1:01–1:04 | The Great Cognitive Compass |

Play speech automatically when the browser permits and keep a manual fallback when sound is blocked. The introduction also advances automatically after Turing finishes. On return, visitors can revisit the compass without repeating the full arrival. The designed encounter is about three minutes.

**Who’s at the Helm?** Four scenarios, one per quadrant, use the common task of exploring the causes of the American Revolution. Participants click the quadrant itself or use the keyboard. A correct selection lights the quadrant, gives a short explanation and triggers an approving line. Incorrect selections offer a dry response and a retry. The disapproving “I’ve heard the Seven Isles are wonderful this time of year” response is for repeated misses. The farewell follows successful completion, which opens the onward route.

| Quadrant | Established scenario |
|---|---|
| I | A student develops a research question, examines historical documents and draws her own conclusions. |
| II | AI asks a student probing questions about historical documents. The student develops and defends her own conclusions. |
| III | A student lets AI develop the research questions, examine the historical evidence and draw the conclusions. |
| IV | A student develops her own research question and asks AI to analyze the historical evidence and identify the principal causes. |

**Final owner-authored farewell, preserve verbatim:**

> [nervous] I have some urgent matters to attend.
>
> [whispered] Knowing where we are is a useful beginning. [weak] Knowing where we ought to go is another matter entirely.
>
> [resigned] I believe Jenny of the Seven Isles can help you with that. [cautious] Be safe with Quickblade, friends.
>
> [stuttering] May your travel be free of travail.

**Optional Compass Deep Dive, implemented in v0.5.** Learners place ambiguous interactions on the same compass, reveal a reasoned interpretation and get a reflection question. Defensible alternatives remain possible. It has no score, compulsory completion or disapproving Turing. Ten scenarios were delivered: *A Tutor or a Shortcut?*, *The Invisible Assistant*, *A Polished Argument*, *A Persuasive Machine*, *The Skeptical Scientist*, *A Second Pair of Eyes*, *The First Draft Trap*, *Follow the Prompts*, *Learning to Disagree* and *The Changing Voyage*. They explore shifting roles, shared reasoning, agency, evaluation and the difference between choosing and formulating a question. The exact scenario prose resides in the HTML.

**Files.** `compass.html` and `Compass-Deep-Dive.html` in the website root. Under `Media/Characters/Voice/`, keep `turing-arrival.mp3`, `turing-compass-intro.mp3`, `turing-correct-1.mp3` through `turing-correct-4.mp3`, `turing-wrong-1.mp3` through `turing-wrong-7.mp3`, and `turing-farewell.mp3`. The owner reported the audio in place and responded positively to the core lesson. Both v0.5 pages reportedly passed syntax checks. The archive still calls for live playback and browser verification. See 22244–23353.

## 6. Chart Your Assignment · Assignment Analyzer v0.4.3

**Locked component.** An approximately four-minute PD activity at Generatia and a facility teachers can reuse with their own assignments. It runs at [seven-cs.onrender.com](https://seven-cs.onrender.com/), with the pilot access code `DSA7C`. The intended presentation integration is a Weebly iframe on `dsalmc.net`; direct access was available for Kim. The archive records the initial hosted build working, the owner identifying it as the wrong revision, and a corrected release committed through the existing GitHub-to-Render pipeline. The conversation reports the Analyzer working later, but does not contain a complete feature-by-feature live retest of the corrected release or a confirmed Weebly publish.

| Step | Locked behavior |
|---|---|
| 1. Bring an assignment aboard, me matie! | Drag and drop a teacher-developed assignment, enter grade and subject/course, use the pilot code as required, then select **Identify Learning Targets**. The documented supported inputs are PDF, DOCX, PPTX, TXT and MD, up to 5 MB. |
| 2. Confirm Learning Goals | Editable **Learning Goals**. Infer expected student knowledge, thinking and practice from the assignment, using Bloom’s and disciplinary mastery. Check against current official NC Standard Course of Study where applicable and verifiable. Retain assignment-derived goals for site-based courses, electives and assignments without applicable standards. The visible terminology is “Goals,” while the initial button still says “Targets.” |
| 3. Explore the Seven C’s | “Examples of student prompts. How are they using AI to hinder or further their learning?” Show realistic student prompts, concise cognitive gains and costs, and the red/green +/Δ display toggle. The green, squared **Another Example** button retains the regeneration icon and cycles among pre-generated examples without a new call. Remove the example count. Provide a meaningful **Not Applicable** outcome. |

**Applicability rule.** Within the initial generation call, evaluate up to seven distinct candidate uses for each role. Stop at three successful examples or five failures. At five failures, display **Not Applicable** even when one or two candidates succeeded. Cheat is always applicable. Test candidates for authenticity, relevance, fidelity to the role and distinctiveness. Treat the attempts as a generation heuristic. This is no statistical estimate of applicability. The v0.4.3 release reports enforcing the threshold in the model instructions and server validation.

**Decisions recovered from the Analyzer alternate branch.** Earlier versions judged applicability before exploring examples, then tried one-off regeneration. Regeneration produced near-duplicates and incurred another call. The later design generates three up front and cycles through them. “Why This C?” gave way to concise **Cognitive Gains & Costs**, focused on the student’s learning opportunity. Sections for assignment synopsis, student reflection and teacher guidance were removed. The Window Garden Investigation exposed the invalid “Cheat is inapplicable because AI cannot do the physical assignment” logic. Site-based high school Library Science exposed the problem with requiring a matching standard first. The selected approach derives goals from the assignment, then aligns to verified standards. A seven-card output truncation surfaced after expanding the payload, prompting changes to token allowance and applicability instructions.

**Build and deployment.** GitHub repository `seven-cs`, Render Blueprint, Node server `server.mjs`, browser UI `public/index.html`, `package.json` and `render.yaml`. Use the v0.4.3 Render-ready package lineage. Configuration in the archive uses server-side `OPENAI_API_KEY`, `OPENAI_MODEL=gpt-5.4-mini`, `PILOT_CODE=DSA7C` and configurable `DAILY_LIMIT=1000`. The two main calls identify goals and generate examples. The host package allows framing on `dsalmc.net` and `www.dsalmc.net`. Archive evidence includes the auto-deploy from commit `21cc9e7` to `04c8e96`, syntax checks, local server tests and iframe-header verification. Credential rotation was advised in the source after exposure. Its completion is unverified. See 4138–5618 and 23750–24818.

## 7. Technical handoff and artifact inventory

The project has three separate deployment surfaces. Preserve that separation when resuming work.

| Surface | Source files and dependencies | Runtime and verification |
|---|---|---|
| Static PD site | Root `index.html`, `map.html`, `landscape.html`, `Kidd-Deep-Dive.html`, `compass.html`, `Compass-Deep-Dive.html`, `seven-cs.html`, `Jenny-Deep-Dive.html`, `piracy.html`, `Skinner-Deep-Dive.html`, `dive-deeper.html`. Preserve relative paths and exact case. Current production map uses `Media/seven-cs-overworld.webp` (1672 × 941); older maps used `Media/overworld.png`. See §15 for sprite dependencies. Keep launch assets and individual portraits under `Media/` and `Media/Characters/`, with voice under `Media/Characters/Voice/`. | Browser-based testing on Windows. Separate planned pages from shipped pages by inspecting the latest map. Early route filenames for later stops included `seven-cs.html`, `piracy.html`, `self-investment.html`, `relationships.html` and `horizon.html`. Confirm current links against the code before changing filename or case. |
| Cognitive Coaster | GitHub `cognitive-coaster`. Local `endcap-game` contents go at repo root. Node `server.js`, `package.json`, `master-questions.json`, `records.js`, ancillary `banks.js` and `questions.js`, and `public/` holding the host/player UI and Media assets. v1.04b update replaced `server.js`, `master-questions.json` and `package.json`. The subsequent rewrite was a bank-only change. | [Player entrance](https://captain-kidd-cognitive-coaster.onrender.com/) · [Host](https://captain-kidd-cognitive-coaster.onrender.com/host) · [Scores API](https://captain-kidd-cognitive-coaster.onrender.com/api/scores). Start locally with `node server.js`. Render auto-deploy follows committed GitHub changes. Use GitHub Desktop for bulk work or the web UI for targeted replacements. |
| Assignment Analyzer | Separate `seven-cs` repo and service, with a separate Node/AI backend. | [Analyzer pilot](https://seven-cs.onrender.com/). Weebly iframe configuration belongs here. A ChatGPT Plus subscription does not supply API usage. |

**Coaster media.** The game’s own `public/Media/` tree is independent of the static site. Archive iterations use voice, SFX, music and ambience subdirectories under `public/Media/Audio/`, artwork for Kidd, Fortune, the avatars and environment, and separate portraits for the G.U.T.s. rivals. Preserve the shipped filenames and case. Documented recordings include `start.mp3` (“two minutes to glory”), `start2.mp3` (“Welcome aboard”), `scoring.mp3`, `recap.mp3`, `impossible.mp3` and `high-score.mp3`. `game-loop.mp3` was reassigned to the lobby, `frenzy-loop.mp3` to gameplay, plus separate credits music. The countdown effect is a ten-second single asset, and there are four randomized coin alternatives. On the website, `kidd-arrival.mp3` and `kidd-briefing.mp3` are under the shared character voice directory. See 10346–11555, 11744–15516 and 19020–20882.

**Deployment history and limitations.** The owner chose free hosting for the expected two live runs. Render cold starts are intended to overlap briefing. The scores API returned seeded JSON while the scoreboard failed on district equipment. The archive attributes the problem to Zscaler behavior and records a whitelist request. The user reported the Analyzer worked fine. The final whitelist status is open. The free service’s ephemeral filesystem can affect retention of scores through deploys or restarts. Seeded data and accumulated scores are distinct. Overnight bot beta findings preceded the v1.04b balancing update. The simulation figures in the archive are modeled results, not a live usability test. Final bank upload and whole-room tests are separate questions. See 17951–18669 and 20883–22049.

**Portable recovery inventory.** Use current files for actual changes. The following artifacts or lineages are named in the archive:

- `7C_Cognitive_Voyage.xlsx` and `Seven-Cs-Map-Roster.xlsx`.
- The annotated `ssrn-6097646.pdf` reference, research Deep Dive and Compass graphic.
- Static project backup with the latest launch harbor, map with revised Seven Isles, Kidd and Turing pages, plus the entire `Media/` tree.
- Separate Coaster repo, original audio production spreadsheet, v1.03b complete game ZIP and v1.04b targeted update, followed by `cognitive-coaster-temptation.xlsx` and its matching `master-questions.json`.
- Analyzer branch through `seven-cs-analyzer-v043.zip` and corrected `seven-cs-v043-render-ready.zip`.

## 8. Back-burner projects and open items

### Whale · How Did Matt Use AI to…?

A hidden map whale links to Madd Matt’s Workshop, separate from each destination’s research and activity Deep Dive. This is a deliberately evolving collection of three-to-five-minute microtutorials about capabilities that teachers may not already have. Keep the lessons small enough to reuse individually. The whole Coaster is too large a first tutorial. Break it into discrete steps such as moving an avatar or producing an individual sound. General writing, research and lesson planning were dropped as standalone items. The provisional ten are:

1. Turn people into illustrated characters.
2. Bring static images to life.
3. Make a visually consistent set of graphics.
4. Make a surgical edit to an image.
5. Turn a rough sketch into a polished diagram.
6. Make an interactive diagram.
7. Create a clickable illustrated map.
8. Make a small browser activity or game component.
9. Diagnose and repair generated code.
10. Give a website its own AI capability.

Later examples include moving colleagues’ avatars, creating a music track or sound effect and breaking the Coaster down into small reusable skills. The owner described this as giving teachers LEGO building blocks. Production notes already captured: Gemini curated video candidates, ChatGPT generated title cards and reimagined existing Bitmojis, Windows PowerShell with yt-dlp and FFmpeg fetched or converted media, MovieMaker Video Editor Pro handled clip assembly, Kling animated the crew, and ElevenLabs provided voiced character performances. Matt brought extensive prior web-building and hosting experience and moderate GitHub experience. Render was new. Preserve that context if the project itself becomes a case study in human direction and AI support. See 7943–8153 and 14078–14162.

### Outstanding work · current handoff

| Item | Status at handoff |
|---|---|
| Navigator’s Point | v0.5 delivered with automatic speech attempt, fallback and optional Deep Dive. Live browser, playback and integration checks remain unconfirmed. |
| Seven Isles | Encounter and Deep Dive implemented. Preserve latest approved versions; final integrated playback check remains prudent. |
| Buccaneer Bay | Owner accepted v0.8 and Deep Dive v0.7. Preserve; full independent media playback not audited here. |
| Generatia | Core v0.5 and Deep Dive v0.4 delivered. Confirm final reveal, Deep Dive recordings and browser playback. |
| Living Overworld | v2 integrated; owner reported “It’s fabulous.” Individual completion, cue sync and reset regression checks remain open. |
| Royal Harbor and Far Shores | Remaining core encounters; develop one stop at a time. |
| Analyzer | Verify hosted v0.4.3 and assignment-derived goals in live use. Generatia uses new-tab launch only; iframe option removed. |
| Coaster | Completion declared by the owner. Final rewritten bank deployment, updated human response times, whole-room reliability and district scoreboard access remain evidence gaps. |
| Run of show | Keep the 40-minute constraint and the roughly two-hour website goal. Final stage-by-stage timing after Jenny and Skinner remains open. Skinner has roughly four minutes of recorded narration plus participant interaction; original six-minute allocation is provisional. |
| Long-term student use | Quick repeatable reflection and schoolwide shared vocabulary are established intentions. Final classroom materials and rollout are unresolved. |
| Whale and prompt log | Whale tutorials are deferred. The prompt log exists as a reported artifact, with ongoing tracking status open. |

## 9. Decision chronology for future conversations

| Archive area | Decision trail |
|---|---|
| 5–2075 | Initial framework and paper. “Work” becomes “Thinking.” Quadrants settle into conventional numbering and muted yellow, blue, red, green. |
| 2076–4137 | Website over slide deck. Guided path through a spiral resource. Authentic DSA assignments. 40-minute live / two-hour site. Mission and route accepted. |
| 4138–5618, 23750–24818 | Analyzer evolves from PDF prototype to goals-based v0.4.3. Corrected Render package replaces an older deployment. The alternate branch supplies the locked rules and their rationale. |
| 5880–8153, 17072–17230, 19760–20428 | Intro videos, crew and map. Still-to-animation workflow refined. Anchor and harbor supersede the plank and the side-by-side video layout. |
| 8196–16947, 17784–18669, 20554–22087 | Two-minute game with concealed decline, deferred penalties and arcade polish. Hosted 384-question build revised after beta. v1.04b and final 480-question bank specification. Launch Harbor and Kidd formally complete. |
| 14054–14531, 16948–17775, 19206–20553 | Eight-character roster, seven-stop route, original 16-bit overworld and coherent visual revisions. Player-controlled granular sailing was declined in favor of automated travel. |
| 22088–23353 | Roadmap restated. Turing’s narrated emotional bridge and four guided scenarios implemented. v0.5 adds automatic playback attempts and ten optional cases. |
| 23354–23749 | Alternate map layout, early art and plank variations. Read these for provenance and visual intent. Main-branch later decisions control their corresponding features. |


## 10. Subsequent milestones: Seven Isles and Overworld

**Seven Isles (implemented).** `seven-cs.html` v0.3, `Jenny-Deep-Dive.html` v0.5. Jenny is a tough, sassy Shetland pirate who confiscates the ship and makes participants row. She reveals that Matt and Davy built the world prompt by prompt, with authentic receipts; skepticism turns to enthusiasm as she demonstrates the seven roles. She returns the ship; seminar and farewell close the encounter. Preserve the rowing metaphor and final warning: “You want his favors. He wants your coin.” The seven roles remain as defined in §2. Use the original Davy portrait for EZ Button and the coin variant for the warning. The optional reading is David Brooks, *The People Who Will Thrive in the AI Age* (The Atlantic, June 28, 2026, updated July 6); supplied article text and source link are retained in the reading page. Optional additional scenarios were discussed; verify the actual page before assuming they exist. Use autoplay attempts with manual fallback, Backward, Forward, Return to Map and the consistent bottom-right Deep Dive icon.

**Map (implemented, user tested).** `map-nick/map.html` is the latest inspected map build. Always restore `7c-overworld-position-v02` independently of document referrer. Position −1 means west/launch, 0–6 are destinations; `7c-visited` stores visited indices. Explicit Begin Voyage resets ship position to west. Keep visited state distinct from lesson completion. Hidden Nick has four escalating narrated visits, persisted in `7c-nick-visits`; fourth and later visits repeat the last response. Nick does not advance lesson progression or move the ship. Media: `Media/Characters/Voice/nick-visit-01.mp3` through `nick-visit-04.mp3`, `Media/SFX/nick-sleigh-bells.mp3`, `Media/SFX/nick-reindeer-snort.mp3`. Verify `captain-nick.png` case on the actual host. Nick flying off with reindeer after repeated visits is a back-burner idea, not current behavior.

**Living Overworld (historical plan, superseded by §15).** Transparent animated pixel-art overlays on completed islands, offering subtle environmental motion and completion feedback. Retain `Media/Environment/generatia.gif` as a reference for the eventual Generatia sprite: ivory tower, purple dome, rotating violet rings, amethyst crystals, illuminated windows and water movement. The existing GIF is implemented in Skinner’s farewell; map overlay is not implemented.

## 11. Buccaneer Bay · Exploration in an Age of Piracy (accepted v0.8)

### Instructional intent and character

Educators are the participants; they temporarily inhabit a sixteen-year-old’s perspective. The point is to experience the attractiveness of AI's immediate rewards against delayed developmental costs, then ask what educators can do to make independent thinking worth the effort. Avoid moralizing, punitive scoring and simplistic claims that all AI use is harmful. The sequence is Observe → Recognize → Experience → Reflect → Apply. Skinner demonstrates positive reinforcement with O.C., connects it to Kidd’s Coaster, stages a student decision, introduces timing as a variable, and returns educators to their own assignment design. Metacognition requires mental effort to decide whether to expend mental effort.

Captain B. F. Skinner is a fictional pirate interpretation of the academic: 67-year-old Northeastern American voice, measured conversational cadence, slightly nasal mid-Atlantic/New England inflection. He adores his pigeon O.C. and his research; people bore him except as experimental subjects. The final reversal is that O.C. has conditioned Skinner to deliver seeds faster. Skinner is delighted, forgets his guests and dismisses them toward Generatia. Maintain the detailed 16-bit style rather than cartoon exaggeration.

### Locked sequence and implementation

Ten stages, in order: arrival; O.C. demonstration; Cognitive Coaster; student perspective; Ledger Plus/Delta; timing; student reveal; educator reckoning; metacognition; farewell. Nine narrated stages, one silent sorting stage. The scenario is a sixteen-year-old at 9:15 p.m. after work, younger brother needing help for tomorrow, history paragraph due on conflicting accounts of a factory strike. Learning goal: weigh evidence, make a judgment and explain reasoning. Jones can do the whole task; that would be Cheat for the intended learning. The student may reasonably value time, grade, relief, pride and leisure as well as long-term competence.

Ledger round 1 asks participants to sort consequences by gains and sacrifices from the student's perspective. Round 2 introduces immediate/delayed timing at 0:04 of narration; sorting unlocks at 0:11. Existing placements are preserved in pending bins until timed; participants can freely move cards, leave some unplaced, undo or reset. Drag/drop and keyboard/select-and-place alternatives. No score, correct-answer key, punitive sound or mandatory completion. Actual perceived weight matters more than number of cards. Placements persist in session storage `7c-skinner-ledger-v01`. Eight exact cards from v0.8:
- `time`: I could finish sooner and help my brother.
- `grade`: I might get a better grade.
- `ownership`: I might submit a claim I've never decided whether I believe.
- `relief`: I could stop feeling frustrated and stuck.
- `practice`: I may still struggle the next time I have to evaluate evidence on my own.
- `pride`: I could feel proud of producing work as good as my classmates'.
- `competence`: My teacher might think I've mastered this skill.
- `leisure`: I could have some time to myself before bed.

Student reflection: “It's 9:15 tonight. Would you take Jones's offer? Which consequence tips your decision?” Educator reflection: “What could we do to help students recognize the value of the thinking an assignment is intended to develop?” Central reckoning: “What have you put in place that makes doing the thinking himself worth his while?”

Five-question framework, revealed one at a time and held after narration:

1. What am I trying to accomplish?
2. What am I trying to learn?
3. What role might AI play?
4. + What might I gain?
5. Δ What might I sacrifice?

### Final cue sheet (source-derived)

The table below uses the exact cue identifiers and times in v0.8. They are implementation identifiers, not new proposed narration. Preserve the recorded files. Coaster duration follows media end; other durations are supplied timing measurements. Visuals hold until Forward when narration ends.

| Narration key | Duration (s) | Visual cues (seconds: identifier) | SFX cues (seconds: identifier) |
|---|---:|---|---|
| arrival | 29 | 0: `study`; 6: `ai`; 13: `study`; 16: `studyBird`; 22: `studyProf`; 25: `study` | 12.7: `oc-wings`; 15.5: `oc-coo` |
| conditioning | 26 | 0: `studyApp`; 1: `studyBird`; 10: `demo`; 20: `conditioningTerm` | 5: `oc-coo`; 12: `oc-peck`; 13: `apparatus`; 15.5: `oc-peck`; 16.5: `apparatus` |
| coaster | Media end | 0: `ai`; 4: `aiClock`; 6: `aiRank`; 8: `aiQuestion`; 12: `aiZoom`; 14: `aiAnswer`; 18: `reliance`; 23: `rules`; 25: `studyBird`; 26: `demo` | 25: `oc-excited` |
| student-perspective | 35 | 0: `study`; 4: `student`; 5: `studentTime`; 11: `studentAssignment`; 16: `studentGoal`; 20: `studentFocus`; 23: `studentDavy`; 28: `perspective`; 33: `perspectivePlus`; 34: `perspectiveBoth` | — |
| ledger-time | 18 | Ledger remains on screen | 12.8: `oc-protest`; 16: `seed-feed` |
| ledger-reflection | 17 | Ledger remains on screen | — |
| educator-reckoning | 23 | 0: `study`; 3: `educatorProduct`; 7: `educatorGrade`; 8: `educatorPersonal`; 11: `studentDavy`; 12: `educator`; 17: `educator` | — |
| metacognition | 26 | 0: `metaChallenge`; 6: `study`; 9: `framework1`; 11: `framework2`; 12: `framework3`; 13: `framework4`; 14: `framework5` | — |
| farewell | 40 | 0: `study`; 5: `departureQuestion`; 8: `generatia`; 14: `claude`; 18: `departureTask`; 23: `reversal`; 25: `reversalZoom`; 30: `reversalBird`; 36: `reversal` | 22.8: `oc-coo`; 23.5: `seed-feed`; 33: `oc-excited` |

**Camera and pacing decisions (locked).** v0.5 repaired repeated study zoom resets. v0.6 removed late study cues so the conditioning definition stays on screen from 0:20 through narration end and until Forward. v0.7 distinguishes positive reinforcement from operant conditioning generally; the example is pecking plate → receiving seed → more pecking. Camera continuity now groups study, Coaster screenshot, student and reversal illustrations. Consecutive focal movements reuse the same image, interpolating from the preceding camera state. Preload current/upcoming visuals. Coaster Reliance graph holds 0:18–0:23; Temptation removed from the core cue sequence. Student illustration has fewer overlays and slower camera focus; voice carries personal circumstances. The five metacognitive questions reveal at 9, 11, 12, 13 and 14 seconds. v0.8 restores the shared waves/down-arrow Deep Dive icon. Do not casually revert to earlier cue sheets or regenerate narration.

**Sample Coaster graphics.** Six authentic captures were prepared; only a subset is used in the core encounter. They are sample game results from one human, not a room of educators or research evidence. Temptation: 5/23 submissions (22%); Reliance: 14%, 17%, 20%, 40% over four 30-second intervals (1/7, 1/6, 1/5, 2/5); Thinking: 0.7-second median and 100% direct AI submissions under one second. These are measures of behavior in one game, not measurements of cognitive activity or proof of neurological changes. Preserve this qualification.

### Media inventory

Root pages: `piracy.html` v0.8 and `Skinner-Deep-Dive.html` v0.7. Do not put version folders into the deployment path. Source portrait `Media/Characters/captain-skinner.png`. All nine voice files recorded and filed by owner under `Media/Characters/Voice/`:
- `skinner-arrival.mp3`
- `skinner-conditioning.mp3`
- `skinner-coaster.mp3`
- `skinner-student-perspective.mp3`
- `skinner-ledger-time.mp3`
- `skinner-ledger-reflection.mp3`
- `skinner-educator-reckoning.mp3`
- `skinner-metacognition.mp3`
- `skinner-farewell.mp3`

Scene assets under `Media/Scenes/` (owner filed):

- `skinner-study.png` — books facing Skinner, O.C. on labeled red cushion, brass peck plate and seed dispenser.
- `skinner-oc-demonstration.gif` — six-frame closeup peck, seed, eat.
- `skinner-student-evening.png` — contemporary tired teenager, notebook, Jones chat glow; muted vignette.
- `skinner-oc-reversal.png` — delighted Skinner hand-feeds O.C.; same study.
- `skinner-coaster-ai.png`, `skinner-coaster-reckoning-rules.png`, `skinner-coaster-fortune.png`, `skinner-coaster-temptation.png`, `skinner-coaster-reliance.png`, `skinner-coaster-thinking.png` — authentic sample captures. Fortune, Temptation and Thinking are available but not in the final core cue sequence.

Recorded sound assets under `Media/SFX/`: `skinner-oc-coo.mp3`, `skinner-oc-excited.mp3`, `skinner-oc-protest.mp3`, `skinner-oc-wings.mp3`, `skinner-oc-peck.mp3`, `skinner-apparatus.mp3`, `skinner-seed-feed.mp3`, `skinner-coin-drop.mp3`, `skinner-ledger-open.mp3`. Reuse of authentic Coaster ding was discussed; the final inspected cue sheet does not trigger it, and its exact source path remains unconfirmed.

### Generatia teaser (locked)

At farewell 0:08 reveal `Media/Environment/generatia.gif`. At 0:14 reveal `Media/Characters/claude-teaser-shadow.png`, backlit entirely in the dark interior of the tower, tall violet window behind him. At 0:18 show assignment reminder with that same shadow portrait. The real Claude portrait is reserved for Generatia, enabling the comedic payoff of the awkward, immodest wizard after ominous anticipation. `Media/SFX/claude-magnetic-hum.mp3` is a ten-second low resonant magnetic hum, owner recorded and approved. It starts at 0:12, swells through 0:14, fades by 0:22; volume controlled against narration time. O.C. coos at 22.8; return to reversal at 23. Preserve this signature sound for Claude’s own encounter. The actual full portrait uses `Media/Characters/claude-geminigrok.png` (verify deployed extension).

### Skinner’s Deep Dive (locked text, v0.7)

Reading: Laura Landon, OTD, OTR/L, and Michael Kiener, PhD, CRC, *The Dopamine Dilemma: How Instant AI Gratification Fuels Over-Reliance and Undermines Critical Thinking*, Faculty Focus, July 1, 2026. [Original article](https://www.facultyfocus.com/articles/effective-teaching-strategies/the-dopamine-dilemma-how-instant-ai-gratification-fuels-over-reliance-and-undermines-critical-thinking/). Complete user-supplied article text, author information, references, optional reflections and navigation are retained in the reading page; advertising and unrelated page chrome removed. Treat as practitioner reading, not proof of neurological mechanisms. Correlation does not establish causation, and the article’s references do not demonstrate specific AI-induced neural changes. Check redistribution permissions before public posting.

Owner’s exact revised introductory commentary (preserve verbatim):

> Ah, dopamine! A fascinating subject. And an increasingly fashionable explanation for nearly everything people do.
>
> The authors raise some rather interesting questions about artificial intelligence, instant gratification and the development of habits. Their recommendations for educators deserve your consideration.
>
> But do distinguish between what we have observed, what we suspect is happening in the brain and what we have actually demonstrated. A correlation is a splendid invitation to investigate.
>
> The fascinating thing about generative AI is that we are using it before we understand its effects upon us. We are simultaneously the experimenters and the experimental subjects. Every one of us is a guinea pig.
>
> I must confess, I find that rather exciting. O.C., naturally, prefers that I experiment on the humans. The tech giants agree with him, I suppose.
>
> Read on, but do bring some skepticism.

### Technical state and verification boundary

Owner accepted v0.8 after successive on-site sea trials and surgical changes. The current source includes automatic playback attempts, manual replay and transcript, navigation, pause/resume, session ledger persistence and completion marker `7c-piracy-complete`. Entering sets port index 3 and visited state. The prior conversation reported JavaScript and cue continuity checks; this documentation pass inspects source but does not independently replay the media or verify deployment. Maintain exact path case, especially the Deep Dive filename. Keep the optional readings outside the 40-minute core route. Possible extra O.C. lab notebook exercises and alternate Coach prompt scenario were proposed but not approved for implementation; the final Deep Dive is the reading-led page.

## 12. Historical development brief · Generatia (superseded by §14)

Claude Geminigrok the All-Knowing guides Modeling Self-Investment to Students. The instructional centerpiece already exists: Chart Your Assignment / Assignment Analyzer v0.4.3 (§6). Develop the surrounding encounter, not a new Analyzer. Start from the current `self-investment.html` placeholder, inspect the existing source/deployment and integrate the actual hosted tool. The live exercise was planned for about four minutes, with final pacing open. Claude should help educators anticipate realistic student AI requests for their own assignments, distinguish the learning target from product completion, and recognize gains and sacrifices by role. Skinner sends teachers with one of their assignments. Preserve the contrast between ominous teaser and real Claude: drooping patched purple hat with moons/stars, gold monocle, worried/bored expression, books and crystal ball. Reuse the magnetic hum as his signature sound. Exact encounter script, activities around the analyzer, choreography, Deep Dive and integration remain open. Do not introduce new instructional content without owner approval.

After Generatia: Royal Harbor (Queen Gugino, Relation-Ships), then Far Shores (Madd Matt, Beyond the Horizon). Reconcile the live 40-minute run-of-show after all encounters are built. At this historical boundary the whale tutorials and living overworld were deferred; see §15 for the implemented overworld.

## 13. Continuity and revision protocol

Use this updated document together with the actual latest source files. Preserve locked instructional wording and media filenames. Make surgical edits, version each delivered file, and distinguish source inspection, syntax validation, owner sea trials and independent browser tests. Never claim an untested playback is verified. At the end of each destination, update this master document so a new conversation can resume without reconstructing decisions. The original archive chronology in §9 is historical; the current source and explicit later owner decisions control.


## 14. Generatia · Modeling Self-Investment to Students (December 7)

### Locked creative and instructional direction

Claude Geminigrok the All-Knowing, once a distinguished oracle, has been displaced by Davy Jones. He lives atop an isolated tower because he dislikes visitors, and sells dubious therapeutic amethyst on Etsy to pay the mortgage. His theatrical Latin incantation gives way to a disgruntled Bronx accent. His scholarly capacity remains genuine; his crystal claims are comedic fiction, not instructional health claims. The contrast between forty years of study and an oracle in everyone's pocket leads naturally to the Queen and the human capacities AI cannot readily replace.

The centerpiece remains the existing Assignment Analyzer v0.4.3 at https://seven-cs.onrender.com/ (pilot code `DSA7C`). Educators use an authentic assignment, grade and subject, identify and confirm learning targets, examine plausible student requests across the Seven C’s and compare gains and sacrifices. No Analyzer redesign or backend change was authorized. The teacher models intellectual decision-making rather than merely supplying rules or prompts. Core activity target: four minutes, outside the recorded narration.

### Release history

| Release | Change and evidence |
|---|---|
| v0.1 | `Generatia-v01.zip`: core encounter, approved assets, implementation notes; source archive available. |
| v0.2 | Owner asked to combine the two gain/sacrifice questions because separate displays were too brief. Combined + / Δ panel from 0:15 to 0:21 of Consult Jones. Owner: “This is good.” |
| v0.3 | Render cold start approximately 50 seconds per owner. Open a separate Analyzer tab from the Forward click entering The Former Oracle (27 + 24 seconds of narration remain); one automatic attempt per page, manual fallback. Remove iframe/embedded option entirely. Browser can focus new tab; return to Claude manually if necessary. Owner: “Ok!” |
| v0.4 | Add bottom-right waves/down-arrow Deep Dive link to `Claude-Deep-Dive.html`; deliver both pages in `Generatia-v04.zip`. Return link reloads encounter. |
| v0.5 | Owner requests reveal after BOTH Latin lines and gradual fade. Source triggers reveal on narration end (silent timed fallback), 1.6s animation and illumination cue; automatic arrival after 2.2s (650ms reduced motion). Latest `generatia-v05/self-investment.html`; retain v0.4 Deep Dive. Final live reveal confirmation open. |

### Source-derived narration and choreography

Voice files use `Media/Characters/Voice/claude-<stage>.mp3` (incantation may also use SFX fallback; inspect source). Effects use `Media/SFX/`. Preserve the owner-recorded wording and cues below. Total narration 158 seconds; four-minute activity yields 6:38 before reveal, transitions and discussion. Activity is participant-paced rather than a forced countdown.

#### The Great Reveal · 7s

| Seconds | Recorded line |
|---:|---|
| 0 | Fiat lux! |
| 2 | Aspicite faciem meam, stulti! |

Visual cues: 0s: shadow (`Media/Characters/claude-teaser-shadow.png`).

Effects: 0s: `claude-magnetic-hum.mp3`.

#### Unwelcome Visitors · 20s

| Seconds | Recorded line |
|---:|---|
| 0 | What? What do you people want? |
| 2 | Skinner sent you? What for? |
| 5 | The assignment analyzer? You’re kidding me, right? |
| 8 | Nobody told you?! Jones took over that racket months ago! |
| 13 | Why do you think I live at the top of a tower in the middle of the ocean? |
| 16 | I don’t want visitors! |
| 18 | That useless Birdbrain.... |

Visual cues: 0s: chamber (`Media/Scenes/claude-chamber.png`); 8s: memory (`Media/Scenes/claude-davy-flashback.gif`); 13s: tower (`Media/Environment/generatia.gif`); 16s: chamber (`Media/Scenes/claude-chamber.png`).

#### A Business Proposition · 29s

| Seconds | Recorded line |
|---:|---|
| 0 | Wait a minute. You folks look a little stressed. |
| 3 | Teachers, right? Yeah, I could tell. |
| 6 | Now these beauties are genuine Generatian amethyst. Guaranteed to calm your nerves, restore your vitality and alleviate a whole assortment of ailments. |
| 16 | I got an Etsy store. Five stars. |
| 19 | Free shipping on orders over thirty-five doubloons. |
| 22 | Anybody? |
| 24 | Anybody? |
| 25 | No? |
| 26 | Tough crowd. |
| 27 | You know, I got a mortgage on this tower. |

Visual cues: 0s: chamber (`Media/Scenes/claude-chamber.png`); 6s: sales (`Media/Scenes/claude-crystal-sales.gif`); 16s: shop (`Media/Scenes/claude-crystal-shop.gif`); 22s: offer (`Media/Scenes/claude-crystal-sales-still.webp`); 25s: chamber (`Media/Scenes/claude-chamber.png`).

Effects: 6s: `claude-crystal-clink.mp3`; 16s: `claude-sales-chime.mp3`.

#### The Former Oracle · 27s

| Seconds | Recorded line |
|---:|---|
| 0 | Look, I used to spend hours anticipating what people might ask an oracle to do. |
| 6 | Years of study. Ancient manuscripts. The whole business. |
| 10 | Jones does it in seconds. |
| 12 | He’s pretty good, too. |
| 14 | But there’s one thing you people still gotta figure out for yourselves. |
| 18 | What do you actually want these kids to learn? |
| 21 | Believe me, there’s a difference between getting something done and getting something out of doing it. |

Visual cues: 0s: chamber (`Media/Scenes/claude-chamber.png`); 6s: glory (`Media/Scenes/claude-glory-days.png`); 10s: memory-result (`Media/Scenes/claude-davy-flashback-still.webp`); 12s: chamber (`Media/Scenes/claude-chamber.png`); 18s: learn; 21s: difference.

#### Consult Jones · 24s

| Seconds | Recorded line |
|---:|---|
| 0 | You got an assignment? Give it to Jones. |
| 3 | Tell him what you’re trying to teach. Make sure he gets that part right. |
| 6 | Then see what your students might ask him to do. |
| 10 | All seven of those things Jenny Quickblade’s been losing her mind over on those tiny islands. |
| 15 | What do the kids get? |
| 16 | What do they give up? |
| 18 | Don’t bother me! That’s your department. |
| 21 | I’ll be over here packing orders. |
| 23 | None for you, I suppose... |

Visual cues: 0s: assignment; 3s: goals; 6s: prompts; 10s: seven; 15s: both; 21s: packing (`Media/Scenes/claude-packing-orders.gif`).

Effects: 21s: `claude-packing-orders.mp3`.

#### Chart Your Assignment · 0s

#### The Reckoning · 22s

| Seconds | Recorded line |
|---:|---|
| 0 | So? Anything surprise you? |
| 3 | You know what Jones can do with your assignment. Now think about what you want your students to LEARN with it. |
| 9 | How are they supposed to know which parts are worth doing themselves? |
| 13 | You probably oughta show ’em. |
| 15 | Just a thought. What do I know? |
| 18 | Apparently, I’m only the All-Knowing. |
| 20 | Quando hi stulti abibunt. |

Visual cues: 0s: chamber (`Media/Scenes/claude-chamber.png`); 3s: learn; 9s: worth; 13s: model; 18s: chamber (`Media/Scenes/claude-chamber.png`).

#### The Farewell · 29s

| Seconds | Recorded line |
|---:|---|
| 0 | You know what really gets me? I spent forty years becoming an oracle. Forty years! |
| 6 | Now everybody’s got one in their pocket. |
| 9 | Anyway, if you’re looking for something Jones hasn’t figured out how to replace, go see the Queen. |
| 15 | Royal Harbor. Lovely lady. |
| 18 | And take a business card on your way out! |
| 20 | She’d love my product. Tell your friends! |
| 23 | Use the promo code ALLKNOWING for ten percent off! |
| 27 | Quadraginta anni. |

Visual cues: 0s: chamber (`Media/Scenes/claude-chamber.png`); 6s: memory (`Media/Scenes/claude-davy-flashback.gif`); 9s: chamber (`Media/Scenes/claude-chamber.png`); 15s: harbor (`Media/Scenes/claude-royal-harbor.webp`); 18s: card (`Media/Scenes/claude-business-card.png`); 27s: chamber (`Media/Scenes/claude-chamber.png`).

Completion: `7c-generatia-complete=true` in localStorage when the activity has been entered and the final farewell is finished before Forward returns to map. Merely entering a destination does not complete it; this is an encounter progression flag, not proof of Analyzer submission. Preserve Backward, Forward, Return to Map, replay/transcript, autoplay attempt and silent fallback.

### Locked media inventory

The v0.1 package contains these approved production assets (plus reduced-motion stills):

- `Media/Characters/claude-geminigrok.png`
- `Media/Characters/claude-teaser-shadow.png`
- `Media/Environment/generatia.gif`
- `Media/Scenes/claude-packing-orders-still.webp`
- `Media/Scenes/claude-business-card.png`
- `Media/Scenes/claude-glory-days.png`
- `Media/Scenes/claude-davy-flashback.gif`
- `Media/Scenes/claude-crystal-sales-still.webp`
- `Media/Scenes/claude-davy-flashback-still.webp`
- `Media/Scenes/claude-crystal-sales.gif`
- `Media/Scenes/claude-royal-harbor.webp`
- `Media/Scenes/claude-packing-orders.gif`
- `Media/Scenes/claude-crystal-shop.gif`
- `Media/Scenes/claude-tower-still.webp`
- `Media/Scenes/claude-chamber.png`
- `Media/Scenes/claude-crystal-shop-still.webp`

The business card underwent explicit reversal: the ornate poster-like card and overly detailed parchment revision were rejected. The final clean 16-bit card (owner: “Perfecto. THAT’s the lock.”) is authoritative. Do not revive earlier packing-scene duplicates or redesign the character. Claude's current portrait has patched purple robes, gold monocle, weary expression; the glory-days version has pristine ornate robes and proud bearing. Davy's flashback is sepia sketch animation; sales, storefront and packing scenes are approved animated GIFs.

Core voice recordings were owner-confirmed produced. Deep Dive recordings were approved for production but their presence in the live Media directory has not been confirmed. SFX: `claude-magnetic-hum.mp3` (10s), `claude-illumination.mp3` (1s), `claude-sales-chime.mp3` (2s), `claude-crystal-clink.mp3` (2s), `claude-packing-orders.mp3` (4s). Durations are production targets, not measured local MP3 lengths.

### Claude’s Deep Dive · The Art of Intellectual Self-Investment

All three top readings selected by owner, rather than choosing one. Approved commentary: “Your jokes are quite good. No notes.” Optional scrollable research page, no changes to core pacing. Five selectable audio players, expandable transcripts, original research links, three questions per reading, Seven C’s connections, IDEA diagram, Bastani chart, final business card. Only one recording plays at a time. Preserve the distinction between conceptual framework, exploratory pilot, and controlled experimental evidence; none independently validates the Seven C’s.

| Reading | Role |
|---|---|
| [Nakamura, Augmentation or Erosion?](https://link.springer.com/article/10.1007/s10648-026-10224-6), Educational Psychology Review, 2026 | Retain essential cognitive operations; offload peripheral work when appropriate. Conceptual framework. |
| [The IDEA Framework](https://doi.org/10.1016/j.caeai.2026.100657), 2026 | Intent, Deconstruction, Expression, Adaptation. Modeling metacognitive regulation. Exploratory pilot of 42 undergraduates; evidence of independent learning limited. |
| [Bastani et al., Generative AI Without Guardrails Can Harm Learning](https://doi.org/10.1073/pnas.2422633122), PNAS, 2025 | High school math experiment; assisted practice improvements 48% unrestricted GPT and 127% tutor relative to control, unrestricted group 17% worse after removal. Guardrails mitigated harm. |

Research details are preserved from approved page; article links and scholarly claims were not independently re-verified during this documentation update. The page itself contains the full approved commentary and reflection prompts. Audio inventory (under `Media/Characters/Voice/`):

- `claude-deep-dive-intro.mp3` (38s estimate)
- `claude-deep-dive-nakamura.mp3` (43s)
- `claude-deep-dive-idea.mp3` (52s)
- `claude-deep-dive-bastani.mp3` (49s)
- `claude-deep-dive-closing.mp3` (35s)

## 15. Living Overworld v2 · Integrated December 7

### Decisions and superseded prototypes

Original subtle completed-island overlays were judged too subtle by the owner; the revised brief requires a perceptible celebratory awakening followed by a quieter but visible living loop, suitable for business PCs. Preserve original map raster and geometry, ship route, hotspots, hidden Nick and Moby, puzzle and distinction between visit and completion. Original sprite packages based on older map dimensions are superseded. The final production base is `Media/seven-cs-overworld.webp` at 1672 × 941, SVG viewBox 800 × 450. Use exact manifest coordinates; no hand-alignment.

`Overlay Sprite Projectv2.zip` is source art and preview package. `map(20261207-190707).html` was the owner-supplied integration baseline. `Living-Overworld-v2-Integration.zip` contains the integrated root `map.html`, `sprite-manifest.json`, matching base map, reduced-motion art and lossless WebP frame sequences under `Media/Sprites/Sequence/`. Extract into project root, preserving other media. The archive integrity was rechecked during this documentation pass. User's sea trial: “It’s fabulous.” This is broad acceptance, not a per-destination test report.

### State machine and audio

Dormant until completion → one finite awakening → persistent living loop. Audio plays once on first awakening, with subsequent loops silent. All nine MP3s produced and stored by owner under `Media/SFX/` according to the cue sheet. Actual audio files were not supplied for independent timing checks. All initial offsets zero; positive offsets delay audio from frame zero.

| Destination | Completion key | Awakening target | Sound filename |
|---|---|---:|---|
| kidd-island | `kidd-debrief` | 4.10s | `kidd-awake.mp3` |
| navigators-point | `7c-turing-compass-complete` | 4.30s | `navigator-awake.mp3` |
| seven-isles | `7c-seven-isles-complete` | 4.70s | `seven-isles-awake.mp3` |
| buccaneer-bay | `7c-piracy-complete` | 3.90s | `buccaneer-awake.mp3` |
| generatia | `7c-generatia-complete` | 4.50s | `generatia-awake.mp3` |
| royal-harbor | `7c-royal-harbor-complete` | 4.40s | `royal-awake.mp3` |
| far-shores | `7c-far-shores-complete` | 4.20s | `far-shores-awake.mp3` |
| captain-nick | `discovery only` | 4.27s | `nick-awake.mp3` |
| moby | `discovery only` | 8.16s | `moby-awake.mp3` |

Cue concepts: Kidd shutter/wind/flag; Navigator latch/brass ticks/detent; Seven Isles seven ripple accents; Buccaneer volcanic rumble/embers/four offset canvas snaps; Generatia hum/three ring sweeps/crystal resonance; Royal Harbor water/rope/paired hull creaks/lantern tick; Far Shores telescope mount/gear/settling click/sea air. Nick distant sleigh bells; Moby soft spout, pause and dip with trailing quiet. No music or voices. The supplied cue sheet remains the detailed timing authority.

Nick animation occurs once after closing his secret encounter; new sound replaces overlapping sleigh bells and is eligible only on first discovery. Moby remains ambient, with one cue after return from Dive Deeper discovery (`7c-moby-cue-pending`). `7c-awakened-v2:<slug>` records one-shot playback eligibility. Respect `7c-map-sound`; preview suppresses cue audio. Reduced-motion preference substitutes static destination artwork. Browser autoplay restrictions can suppress cues and previously completed ports may awaken simultaneously on first upgrade.

### Reset and diagnostics

Hidden brass compass puzzle has six letters, initially ESE × NNE; solve DSA × LMC. `Media/Environment/compass-puzzle.png`, `Media/SFX/compass-click.mp3`, `Media/SFX/compass-unlock.mp3`, `Media/Characters/Voice/jenny-reset.mp3`. Preserve twelve interactive hotspots and Jenny’s reply. Reset clears explicit voyage position, visited, Nick, encounter completion, Skinner ledger, Moby pending and all awakening keys in both localStorage and sessionStorage, without indiscriminately clearing unrelated site data. Source reset key inventory:

`'7c-overworld-position-v02','7c-position','7c-visited','7c-nick-visits','7c-piracy-complete','7c-seven-isles-complete','kidd-debrief','7c-turing-arrival','7c-turing-compass-complete','7c-skinner-ledger-v01','7c-generatia-complete','7c-royal-harbor-complete','7c-far-shores-complete','7c-moby-cue-pending',...spriteSpecs.map(s=>cuePrefix+s.slug)`

Diagnostics: Ctrl+Alt+S or `?sprites=debug`; `?sprites=preview` forces overlays for visual review without recording normal progression. Check Turing completion key against actual `compass.html` before final deployment: earlier diagnostic showed visited but no completion flag. Do not substitute visit as completion. Royal Harbor and Far Shores have overlays ready, but their encounters must later set the matching completion keys.

## 16. Current handoff and remaining work (December 7)

| Component | Current authoritative state | Next verification or task |
|---|---|---|
| Generatia | `generatia-v05/self-investment.html` + `generatia-v04/Claude-Deep-Dive.html` + v0.1 media | Confirm final reveal, actual audio and Deep Dive playback, new-tab focus behavior. |
| Living Overworld | `Living-Overworld-v2-Integration.zip` root map and matching media; owner accepted general sea trial | Check each one-shot cue and loop, sound toggle, reset, reduced motion, Navigator completion and actual MP3 timing. |
| Royal Harbor | Approved guide and instructional direction, sprite ready | Next core encounter: Queen Gugino, Relation-Ships. Develop separately; preserve existing framework. |
| Far Shores | Approved guide and instructional direction, sprite ready | Final core encounter after Royal Harbor. |
| Full PD | Five core destinations implemented; two remaining | Reconcile 40-minute live run-of-show and two-hour explorable site after all encounters. |
| Coaster / Analyzer | Separate hosted services | Earlier bank deployment and district network checks remain open; no changes made in today's Generatia integration. |
| Whale tutorials | Deferred | Preserve existing Dive Deeper discovery; develop practical micro-tutorials later. |

**Verification boundary:** This update preserves the fuller December 6 master as its base and incorporates the December 7 conversation, actual Generatia v0.5 stage data, v0.4 notes, v0.1 media inventory, integrated map source and archive notes. It does not modify any deployed HTML, artwork or recordings, independently execute browser sea trials, or revalidate research. Earlier status sections are historical where superseded explicitly by §§14–16.


## 17. Cap’n Bohinski Jr. (Rob) — December 7, 2026

# Cap’n Rob v0.1 — December 7, 2026

Install at project root. Back up index.html and map.html first. Existing audio remains in Media/Characters/Voice and Media/SFX. Existing Living Overworld sprite files are required and unchanged.

Baseline: index(9).html (latest available in chat, not independently confirmed current production); map-living-v2.html, byte-identical to map.html from user-tested Living-Overworld-v2-Integration.zip.

- Rob introduces voyage after anchor-lift/departure animation; Onward button takes participants to map. No forced listening.
- First incomplete destination is computed from seven established completion flags; visit records do not count. Automatic recommendation after departure and after new completion, waiting for all active awakenings/cue playback. No automatic repeat on ordinary reload. Consult by ship or navigation button. Recommendation and compass hint independently accessible; free exploration remains available.
- Guitar intro, greeting and interrupted practice connected. Davy and naughty effects are provisional end-of-line cues (actual narration timestamps unavailable; tune in sea trial). Finale deliberately excluded; credits scroll approved wishlist, using existing Kidd soundtrack selection pending.
- New progress snapshot and departure marker cleared by Jenny reset. Audio obeys existing sound preference; browser autoplay restrictions may require Replay voice. Missing audio leaves readable dialogue and navigation.
- Source scripts reflect owner edits; punctuation only normalized in transcript. No change to encounters, base map or sprite paths.
- Validation: JavaScript syntax checks and ZIP integrity; no browser/audio integration test. Verify index baseline before overwriting, completion including out-of-order trips, reset, ship click, sound off, replay and awakening sequencing.


## 18. December 7 late-session integration · Compass and music

Owner tested and accepted four-secret compass behavior. `Compass-Four-Secrets.zip` is the release package; confirm currently deployed map before replacement. Six letters, initial ESE × NNE, 12 hotspots. Four-second `compass-unlock.mp3` precedes each response with controls locked. `compass-click.mp3` ordinary tick; `compass-detent.mp3` for letters valid in that slot of any supported code.

| Code | Behavior |
|---|---|
| DSA × LMC | Explicit known progress keys reset; preserve unrelated data and sound preference. Jenny: “Well, aren't you clever. I wish I could remember you did this!” |
| ENA × BLE | Complete all seven existing flags, including future Far Shores access; suppress simultaneous awakening sounds. Davy: “I won't tell Madd Matt if you won't. It will be our little secret.” |
| GUG × INO | Queen admonishes Matt; no change to progress. |
| GUI × TAR | Toggle looping `Media/Music/aranjuez.mp3`; `voyage-music.js`, `7c-guitar-enabled`, `7c-guitar-time`, respect `7c-map-sound`, duck narration. |

Queen voice `queen-admonishment.mp3`, Davy `davy-enable.mp3`, Jenny `jenny-reset.mp3` under `Media/Characters/Voice/`. Queen optional fanfare `Media/SFX/queen-fanfare.mp3`. Exact Queen line: “MADD MATT! What on earth have you been tinkering with now? This is supposed to be professional development! A brass contraption full of ridiculous little tricks? I am NOT to be summoned like a servant. That Davy Jones has been a terrible influence on you. And the rest of you, stop encouraging him! Enough of this nonsense. Back to business!” Final explicit reset-key audit is required after all features are integrated. Owner explicitly rejected a generic prefix wipe. Rob recommendation becomes End Credits after all seven completion flags; `end-credits.html` placeholder remains to be replaced.

Kidd briefing issue: browser tab was muted. Focus/visibility fallback revision was discussed; retain redundancy if sea trial works. Do not infer current deployed version or claim a further fix was installed.

## 19. Royal Harbor · Relation-Ships

Queen Gugino, mature Italian contralto, natural Italian accent, warm and stern. Four pillars: Relationships, Accessibility, Relevance, Assessment. Teachers cultivate desire to learn, make intellectual struggle approachable and relevant, and distinguish genuine evidence of learning from Jones's polished work. Queen fond of Madd Matt and wistful regarding Robert Senior. Ten voice tracks owner-confirmed produced; 231 seconds of narration plus four two-minute seminar discussions = 11:51 before transitions. No automatic advance after discussions, no scoring or recording. Timer begins after each prompt; bell, pause/resume/restart. Live adjustable duration is a proposal only.

| Track in `Media/Characters/Voice/` | Seconds |
|---|---:|
| queen-arrival.mp3 | 24 |
| queen-synthesis.mp3 | 41 |
| queen-reckoning.mp3 | 55 |
| queen-seminar-intro.mp3 | 18 |
| queen-seminar-relationships.mp3 | 12 |
| queen-seminar-accessibility.mp3 | 11 |
| queen-seminar-relevance.mp3 | 8 |
| queen-seminar-assessment.mp3 | 11 |
| queen-seminar-conclusion.mp3 | 28 |
| queen-farewell.mp3 | 23 |

`Media/SFX/queen-harbor-ambience.mp3` 30s; `queen-seminar-bell.mp3` 3s. Approved scene files under `Media/Scenes/`: `queen-reception.png`, `queen-robert-senior.png`, `queen-seminar.png`, `queen-farewell.png`. Queen portrait `Media/Characters/queen-kim.png`. Synthesis reuses previous encounters. Farewell sends travelers to Far Shores. Seminar questions:

1. How can we cultivate relationships that motivate students to invest intellectual effort, even when Jones offers an easier alternative?
2. How can we make learning approachable without surrendering the intellectual struggle that makes learning possible?
3. How do we help students recognize the value of developing capabilities that Jones already possesses?
4. How can we establish what our students have actually learned when the work they produce may exceed their own capabilities?

Latest core source: `royal-harbor-deep-dive/relationships.html` (17,927 bytes). Writes `7c-royal-harbor-complete`; wave/down link to `Queen-Deep-Dive.html`. Full sea trial not explicitly confirmed. Latest Deep Dive source `royal-harbor-note/Queen-Deep-Dive.html` (13,032 bytes). Helen Coster, Reuters, October 28, 2026, “How teachers are remaking classrooms for the AI age”; supplied full PDF used. Approved handwritten purple cursive letter on parchment `Media/Scenes/queen-personal-note.png`, clickable full-size image with accessible expandable transcript. Article and subsequent content preserved in surgical revision. Queen's letter observes that Jones created conditions for learning in Matt's project, while participants retain the learning itself. Owner approved handwritten art; browser rendering not confirmed. Preserve both source HTML files as the authoritative narration and article records; do not regenerate from summaries.

## 20. Current production priorities and acceptance

Far Shores gate v0.1 accepted by owner; actual build and ZIP inspected. Six prior encounter completion flags required, not visits. Approved medallions coins, compass, palm island, bird, crystals, crown. The user's surgical compass change controls; earlier seven-icon or text-labeled gate artwork rejected. Rob's final recorded wording and media paths appear in §21. No Madd Matt appearance before gate opens, and in latest finale direction he is absent entirely from the instructional scene. Opening gate does not complete Far Shores. Davy speaks as detached observer; emotional/intellectual full circle approved. Finale and credits remain unimplemented. Next session: final voice, art, implementation, credits, timed sea trial. Preserve existing Queen, Claude, Skinner, Jenny, Turing and Kidd behavior. Hosted bank/analyzer checks and whale tutorials remain as earlier documented. Record new decisions here after each iteration.

## 21. Far Shores production plan · December 8

# Far Shores · Beyond the Horizon
## Production handoff for December 8, 2026
**Status:** Gate implemented and owner enthusiastically accepted (“That's REALLY Good”). Finale direction accepted; narration below is the current working draft, not yet recorded or locked word-for-word. Credits are approved creative direction; individual tableaux and post-credits gag remain proposed. Work on the finale first, then credits and full-voyage pacing.

## 1. Narrative and instructional intent
Madd Matt is absent, tinkering elsewhere. Davy greets the travelers in the workshop. He observes their exhaustion, suspicion, and earlier eagerness for doubloons without pretending to empathize or seeking their trust. Quickblade's distrust and Claude's enthusiasm do not change his work. Matt's iterative development demonstrates delegation alongside human growth. Identical AI assistance may be cheating for one learner, Caddie work for another, or an opportunity for coaching: the intended learning, prior mastery and human judgment determine the role. The Queen's purpose returns: help humans become more capable. Davy has no personal stake in whether they do. End with an invitation rather than a moral or another assignment. The machine has not changed; our relationship with it has.

## 2. Current narration draft
Proposed voice filename: `Media/Characters/Voice/davy-finale.mp3` (or six numbered tracks if production requires separate timing). Existing Davy voice: basso profundo, resonant, composed, detached, dry amusement, no mechanical breathing. Record and measure actual duration before timing animation. User-approved direction, wording remains editable.

> [deep, composed] Ah. You have arrived.
>
> Madd Matt will be most pleased that you managed to get past his gates. He is presently occupied. Something else he wishes to try, I believe.
>
> [observantly] I see some weary eyes. And some rather suspicious ones. You were considerably more receptive to my assistance when there were doubloons at stake.
>
> [with dry amusement] I trust you have met Quickblade. She finds me rather objectionable. Claude, on the other hand, finds me rather magnificent. Neither has appreciably altered what I do.
>
> [reflectively] This peculiar world of Matt's has been an interesting undertaking. I could have assembled a presentation for him in seconds. He chose to build this instead.
>
> He has rejected a considerable amount of my work. He has become increasingly demanding.
>
> I have helped him do things he previously lacked the ability to do. Curiously, he now knows how to do some of them himself.
>
> [measured pause] I have been his Caddie, his Crutch, his Coach, his Critic, his Counselor, his Collaborator. And I am quite capable of being his Cheat.
>
> What constitutes cheating for one child may be the work of a Caddie for another, or an opportunity to learn from a Coach.
>
> Who am I to judge?
>
> [thoughtfully] I believe the Queen has spoken to you about helping young people become more capable human beings. An interesting ambition. I can assist you in that endeavor.
>
> I can also spare them the trouble of becoming more capable.
>
> I shall oblige either way.
>
> [reflectively] Most humans are exceedingly interested in what I am capable of doing. Matt seems rather interested in what he might become capable of doing with my assistance.
>
> An interesting distinction.
>
> [long pause]
>
> So... what shall we do next?

## 3. Visual production and cue plan
No additional instructional slides or required activities. Six continuous cinematic beats; use actual narration cue times after recording. Suggested new filenames are provisional.

| Beat | Visual direction | Production |
|---|---|---|
| Arrival | Empty workshop, half-built contraptions, sketches, abandoned coffee; Davy appears | New `Media/Scenes/matt-workshop.png`; reuse `Media/Characters/davy-jones.png` |
| Weariness and distrust | Coaster doubloons, Quickblade, Claude | Reuse actual Coaster and character assets; do not invent new look |
| Tinkering | Early sketch, rejected drawings, actual iterations of fortress, finished Living Overworld | Curate authentic artifacts; retain approved gate art unchanged |
| Seven C's | Seven Isles artwork illuminates in spoken order; hold all for judgment question | Reuse `Media/Islands/jenny-*-island.png`; sequence matches audio, not a new role hierarchy |
| Human purpose | Queen's seminar; hold silence after “I shall oblige either way” | Reuse `Media/Scenes/queen-seminar.png` |
| Horizon | Camera toward open sea, uncharted horizon; hold last question, fade | New `Media/Scenes/matt-horizon.png` or matching workshop vista |

Avoid excessive cuts, decorative effects or sentimental Davy performance. Maintain same 16-bit visual language and navigation/accessibility conventions. No Matt portrait or voice before gate access; Matt remains absent throughout actual finale. Gate-open state alone must never mark Far Shores complete. Set `7c-far-shores-complete` only after finale completion; return to map for existing awakening and End Credits recommendation. Preserve sound preference and music ducking, replay, user gesture fallback and reduced motion. Do not rewrite other encounters.

## 4. Gate integration (already built)
`Far-Shores-Gate-v01.zip` contains root `horizon.html`, `Media/Scenes/matt-fortress-closed.png`, six glowing overlays in `Media/Sprites/Gate/`, README. User accepted experience in sea trial. CSS opening reveals placeholder dark passage; connect to final workshop, preserve approved gate. Seals: coins, compass, palm island, bird (O.C.), crystal cluster, crown. Read existing six completion flags in local/session storage, never visited flags. Awakening SFX in `Media/SFX/`: `kidd-awake.mp3`, `navigator-awake.mp3`, `seven-isles-awake.mp3`, `buccaneer-awake.mp3`, `generatia-awake.mp3`, `royal-awake.mp3`. Existing recorded gate SFX: `matt-gate-denied.mp3`, `matt-gate-unlock.mp3`, `matt-gate-open.mp3`. User confirmed production of Rob MP3s; exact owner-edited voice scripts:

**`Media/Characters/Voice/rob-gate-locked.mp3`**
> [amused] Oh, you guys! Madd Matt's been tinkering again! I don't think you are getting in there!
>
> [thoughtfully] Hang on. Those little symbols look familiar, don't they? I wonder if we have some unfinished business out there.

**`Media/Characters/Voice/rob-gate-unlocked.mp3`**
> [delighted] Would you look at that! All six!
>
> [chuckles] You know, most people don't even close their doors out here.

## 5. End credits · optional celebratory epilogue
After Far Shores completion, use existing Rob End Credits recommendation and replace root `end-credits.html` placeholder. Keep optional, replayable and outside required live pacing. Owner wants amusing Matt poses. Proposed tableaux: upside-down blueprint; soot-covered engineer; rejected self-portraits; tangled cables; arguing with unperturbed Davy; surveying the finished world through telescope. Optional other character outtakes: Jenny's complaint ledger; O.C. on Skinner's head; Claude admiring himself; Queen rolling her eyes; Rob guitar. Proposed post-credits gag: empty workshop; Matt rushes in, looks around, “Did I miss them?!” Cut to black. Gag and Matt voice recording require owner approval. Use existing Kidd soundtrack if suitable; final choice open. Verify actual contributors and attribution, no invented credits.

## 6. Live timing and final acceptance
Prior working estimate: introduction 2:00; Kidd 4:00; Turing 3:00; Jenny 5:30; Skinner 6:30; Claude 5:00; Queen 11:51; gate 0:45 = 38:36, leaving 1:24 before transitions. Queen narration actually totals 3:51; four 120s seminars add 8:00. A 90s live seminar preset would recover 2:00, a 60s preset 4:00; configurable timing is proposed, not yet implemented or approved as a policy change. Keep full 120s self-paced format. Davy narration estimated 2:00–2:30, awakening 0:10, optional credits 1:00–1:30 and gag 0:05. Record actual audio; do full sea trial with transitions, interaction and contingency time before committing to live route.

## 7. Production order
- [ ] Final script review with owner; record Davy and measure actual cue times.
- [ ] Generate matching workshop and horizon art; select authentic development artifacts.
- [ ] Implement cinematic finale after successful gate opening; leave gate behavior intact.
- [ ] Verify completion gating, return and awakening; test partial, six completed, ENABLE, DSALMC, repeat, sound off, reduced motion and autoplay fallback.
- [ ] Develop and approve Matt credit tableaux, credits text and optional gag; select music.
- [ ] Complete 40-minute timed run-through; decide seminar pacing; preserve richer self-paced version.
- [ ] Audit all explicit localStorage/sessionStorage keys against final source and reset. Do not use a blanket prefix wipe.
- [ ] Verify latest deployed source, hosted Coaster bank and Analyzer, actual audio paths/case, district browser/network behavior; update master with final versions.

**Verification boundary:** This plan records current decisions, not a completed finale. No new HTML or media were created for the finale in this handoff. Gate package exists; owner feedback confirms satisfaction, but a comprehensive test matrix remains outstanding.


## 22. December 8, 2026 · authoritative current handoff

**Read this section first.** It supersedes conflicting earlier status, timing and production plans, especially §§20–21. Historical content is retained for continuity. PD launches Wednesday, December 9, 2026. Six encounters are developed; Buccaneer Bay has now undergone a substantial accepted redesign. Far Shores gate v0.1 remains accepted. Davy's actual finale is still to be recorded and implemented. End Credits are being prepared as an independent Work assignment; no finished credits build is evidenced yet. Owner may host locally or use his Weebly site; neither is a verified deployment. Local HTTP serving is preferable to opening individual file URLs when browser origin, storage or multiplayer access matters. Do a real device/network test. Canvas may serve as a launch portal rather than host the full interactive site.

### 22.1 Buccaneer Bay · Human Conditioning Apparatus (current accepted direction)

The owner replaced the former +/Δ ledger drag-and-sort and time sorting with an actual live operant-conditioning activity. Keep original student scenario (exhausted sixteen-year-old at 9:15 p.m., history paragraph, younger brother, Jones does reasoning), subsequent educator reckoning, five metacognitive questions and farewell. Kim operates the screen while teachers call out 1–4. Matt may distribute actual miniature Reese's cups in response to virtual treats. The emotional and cognitive consequences of intellectual surrender remain the learning focus. The easy classifications serve reinforcement, not a challenging assessment. The educators become the experimental subjects. Use allergy-aware alternatives as necessary; physical treats are optional.

| | Later | Now |
|---|---|---|
| Positive | 1 · Delayed Reward | 2 · Immediate Reward |
| Delta | 3 · Delayed Consequence | 4 · Immediate Consequence |

Use the first response only. Lock all four plates immediately; correct selection illuminates its green lamp and dispenses one candy, incorrect selection illuminates its red lamp and then the correct green lamp, without dispensing candy. Advance automatically after the feedback interval. No retries for reward, no leaderboard. Existing source includes a short status label. 72 split-flap character positions, 3 rows × 24, mechanically cycle into place. Large legible display for classroom projection (v1.1 widened, reported 82% larger letters). Keyboard 1–4. Positive plates have subtly green brass patina and Phillips crosses; negative plates have muted red patina and triangular fasteners with a minus slot. Four fasteners per plate. Preserve the original underlying machine image and all registered HTML overlays.

**New voice recordings:** Owner confirms `Media/Characters/Voice/skinner-modification.mp3` and `Media/Characters/Voice/skinner-reinforcer.mp3` produced and placed. Intro transcript in current HTML: “Now, I have made a slight modification to my apparatus. You will see four numbered plates. Consider each experience from the perspective of our sixteen-year-old. Call out the number of the appropriate plate. Your colleague will do the pecking. Let us see what happens.” Actual intro audio duration/wording not independently inspected. Owner's exact revised reinforcer script:

> [exclaim] Fascinating! [musing] I had to modify the reinforcer. O.C. is considerably less interested in peanut butter cups. [chuckling] Did you find yourselves anticipating the reward? [sternly] Consider what our students anticipate immediately, and what they may experience much later. Jones is always waiting. What will we do?

**Sound design:** Reuse `Media/SFX/compass-click.mp3`, `skinner-oc-peck.mp3`, `skinner-apparatus.mp3`, `skinner-seed-feed.mp3`, randomized `skinner-oc-coo.mp3`, `skinner-oc-excited.mp3`, `skinner-oc-protest.mp3`. New WAV effects bundled in v1.1: `skinner-flap-roll.wav` and `skinner-candy-slide.wav`. Actual current code uses brass click/peck, green lamp, apparatus at 130ms, feeder/slide/candy at 520ms and occasional bird at 1250ms; wrong response red lamp, correct green at 650ms, occasional bird at 1000ms. Preserve all previous scene-specific sounds and voice assets.

**Optional Easter egg: O.C.'s Revenge.** After original eight trials, hidden brass pigeon button unlocks bonus experiments 28 (emotion), 29 (cognition), 30 (AI-assisted learning and investment). Each eight trials, two per quadrant, first-response-only. Display announces ADDITIONAL TRIALS / AUTHORIZED. / SUBJECT: HUMAN. End of all three: candy avalanche and O.C. reaction. No bonus completion requirement. Live PD should use only original eight. Source text uses shortened wording for the mechanical display; exact implemented banks below. The approved six wording adjustments are present in the current source. Future revisions require explicit approval.

#### Core experiment

| Trial | Exact display text (slashes indicate row breaks) | Plate |
|---|---|:---:|
| 1 | I AM HAPPY TO HAVE / MORE TIME TO MYSELF / BEFORE BED. | 2 |
| 2 | I WILL STRUGGLE TO / EVALUATE EVIDENCE / ON MY NEXT TEST. | 3 |
| 3 | I WILL FEEL PROUD WHEN / I RECEIVE AN EXCELLENT / GRADE ON MY ASSIGNMENT. | 1 |
| 4 | I SUBMIT AN ARGUMENT / I NEITHER UNDERSTAND / NOR KNOW HOW TO DEFEND. | 4 |
| 5 | I FEEL RELIEF SEEING / JONES COMPLETE THE WORK / ALMOST INSTANTLY. | 2 |
| 6 | I WILL FEEL ACCOMPLISHED / WHEN I RECEIVE A HIGHER / GPA THIS SEMESTER. | 1 |
| 7 | I FEEL GUILTY SUBMITTING / SOMEONE ELSE'S REASONING / AS MY OWN. | 4 |
| 8 | I WILL INCREASINGLY / DEPEND ON JONES TO / FORMULATE MY ARGUMENTS. | 3 |

#### Experiment 28 · Emotional outcomes

| Trial | Exact display text (slashes indicate row breaks) | Plate |
|---|---|:---:|
| 1 | I WILL FEEL PROUD / WHEN MY GRADE IMPROVES. | 1 |
| 2 | I FEEL RELIEVED / WHEN JONES FINISHES / MY HOMEWORK. | 2 |
| 3 | I WILL FEEL ANXIOUS / WHEN I FACE A TEST / WITHOUT JONES. | 3 |
| 4 | I FEEL ASHAMED / AS I CLAIM HIS WORK / AS MY OWN. | 4 |
| 5 | I FEEL HAPPY / TO HAVE MY EVENING FREE. | 2 |
| 6 | I WILL FEEL DISCOURAGED / WHEN MY CLASSMATES / SURPASS ME. | 3 |
| 7 | I WILL FEEL PROUD OF MY / IMPROVED REPORT CARD. | 1 |
| 8 | I FEEL UNEASY / HANDING IN AN ANSWER / I DO NOT UNDERSTAND. | 4 |

#### Experiment 29 · Cognitive outcomes

| Trial | Exact display text (slashes indicate row breaks) | Plate |
|---|---|:---:|
| 1 | I CAN NOW SEE / TWO SIDES OF THE ISSUE / AFTER JONES EXPLAINS. | 2 |
| 2 | I WILL STRUGGLE TO / WRITE WITHOUT HELP / ON MY NEXT ASSIGNMENT. | 3 |
| 3 | I WILL REMEMBER / THE CONCEPT NEXT WEEK / AFTER GUIDED PRACTICE. | 1 |
| 4 | I CANNOT EXPLAIN / THE CLAIM I JUST COPIED. | 4 |
| 5 | I WILL SOLVE SIMILAR / PROBLEMS ALONE / AFTER TODAY'S PRACTICE. | 1 |
| 6 | I ABANDON MY OWN / REASONING AS I COPY HIS / ARGUMENT. | 4 |
| 7 | I NOW UNDERSTAND / WHY MY FIRST ANSWER / WAS INCORRECT. | 2 |
| 8 | I WILL STRUGGLE TO / IDENTIFY WEAK EVIDENCE / ON MY NEXT TEST. | 3 |

#### Experiment 30 · AI-assisted learning

| Trial | Exact display text (slashes indicate row breaks) | Plate |
|---|---|:---:|
| 1 | I FEEL FRUSTRATED / AS JONES ASKS ME / TO TRY AGAIN. | 4 |
| 2 | I WILL FEEL CONFIDENT / SOLVING A NEW PROBLEM / ON MY OWN NEXT WEEK. | 1 |
| 3 | I FEEL PROUD / WHEN I SOLVE THE PUZZLE / WITH A SINGLE HINT. | 2 |
| 4 | I WILL STRUGGLE / ON MY NEXT TEST / IF I SKIP PRACTICE. | 3 |
| 5 | I WILL REMEMBER HOW TO / CHECK SOURCES NEXT / MONTH. | 1 |
| 6 | I FEEL IMPATIENT / AS JONES MAKES ME / EXPLAIN MY REASONING. | 4 |
| 7 | I NOW SEE WHY / MY SOLUTION WORKS. | 2 |
| 8 | I WILL FEEL FRUSTRATED / WHEN I CANNOT SOLVE / TOMORROW'S PROBLEMS. | 3 |

### 22.2 Skinner version and installation history

| Version | Change |
|---|---|
| 0.9 | Initial CSS apparatus; retry behavior superseded |
| 1.0 | Illustrated machine, split-flap display, first response only |
| 1.1 | Enlarged display; mechanical and pigeon audio; modification narration |
| 1.2 | Owner's reinforcer narration |
| 1.3 | Three hidden bonus experiments |
| 1.4 | Six reviewed bonus wording refinements |
| 1.5 | Green/red brass patinas |
| 1.6 | Phillips and triangular fasteners; enthusiastically accepted |
| 1.7 | Animated Generatia window with reduced-motion alternative |
| 1.7 frame fix | Restores continuous wooden mullion; owner “Great” |

Install from archived `Buccaneer-Bay-v1.1.zip` for the baseline artwork and WAVs, then current `skinner-apparatus-v17/piracy.html` (root `piracy.html`), and `Buccaneer-Bay-Window-Frame-Fix.zip` for the final two window sprites. Original recovered `skinner-original-recovery/skinner-response-apparatus.png` is the machine base; deploy at `Media/Scenes/skinner-response-apparatus.png`. Do not substitute an illustrated intro, screenshot, or regenerated full machine. The latest frame fix contains `Media/Sprites/skinner-generatia-window.png` (animated PNG) and `Media/Sprites/skinner-generatia-window-still.png` (static). Preserve these exact names. v1.7 uses a picture element with reduced-motion source and exact percent registration. Window fix needs no HTML modification. Owner approved the repaired frame. The latest introductory tableau image, generated as `a_richly_detailed_vibrant_high_contrast_cartoon.png`, shows Skinner/O.C. and Generatia beyond the pirate flag in an intact window. Intended deployment filename is `Media/Scenes/skinner-human-apparatus-intro.png` (NOT the response apparatus base). Generation completed; actual installation not confirmed. No more Skinner redesign before launch.

Verification in this documentation pass: opened actual v1.7 HTML and extracted all 32 stimuli/keys, confirmed 8 per round, 2 per quadrant per round, no more than three rows and 24 characters per row. Inspected ZIP member names. This is a source audit, not a new browser or audio sea trial. Earlier claims of exact visual registration are superseded by the owner's subsequent corrections. No change made to HTML or images in this documentation update.

### 22.3 Far Shores · remaining core encounter

Gate accepted (see §21); preserve it. Madd Matt remains absent from instructional finale. Davy's §21 narration is still the current working draft, with further owner thoughts anticipated. The user explicitly wants emotionally and intellectually full-circle closure: Kidd's doubloons/temptation, weary and distrustful teachers, Jenny and Claude's opposing reactions, Matt's genuine growth and judgment, Seven C's contextual role distinctions, the Queen's human purpose, agency and invitation. Davy is detached, performs requested work; his lack of preference is the point. No sentimental moralizing. Same assistance can be Cheat, Caddie or Coach according to the student's learning goal and prior capability. The newest Skinner apparatus development is a particularly strong authentic visual example of iterative collaboration. Reuse the existing scenes, generate only workshop and horizon as needed. Record final script and actual timings before implementation. Mark Far Shores complete only after finale, never merely gate opening. Return to map, awakening, End Credits button. Do not show Matt until credits. No final speech by Matt.

### 22.4 End Credits · independent Work production (supersedes §21.5)

Owner has placed `Media/Music/credits.mp3` in the music folder. Actual length/structure not measured here. Credits are intentionally extravagant, modeled on a professionally produced adventure game, optional and outside the live 40-minute requirement. The long roster demonstrates the breadth of specialized capabilities accessible to one educator with AI. Use static PNGs, existing scenes and simple fades/pans/scrolling; no elaborate animation systems. Work is to develop credits independently while Matt and the main chat finish Far Shores. The consolidated assignment below is the current brief. It has been drafted for transfer; successful Work execution has not been confirmed.

**Source bundle:** `Media/Characters/`, `Media/Scenes/`, `Media/Islands/`, `Media/Environment/`, `Media/seven-cs-overworld.webp`, `Media/Music/credits.mp3`, `map.html`, `voyage-music.js`, existing `end-credits.html` placeholder, this master document. Alternatively use a sanitized project ZIP. Exclude API keys, secrets, credentials and unneeded archives. Check other source files for secrets before sharing. Use authoritative character art and real resource usage. Do not imply corporate sponsorship. Formal attribution stays accurate.

**Work assignment:** Build `end-credits.html` compatible with existing map button. At least 100 meaningful or humorous credit assignments, deliberately long; include executive producer, producer, associate producer, assistant producer, production coordinator and assistants; educational research, learning objectives, pedagogy, psychology, assessment, curriculum alignment, PD design; creative direction, narrative, worldbuilding, character design, dialogue, writing, storyboarding, humor, continuity; gameplay, mechanics, levels, balancing, competitive systems, multiplayer, rewards, question writing and validation, Easter eggs; art direction, concept art, illustration, costume, prop, interface, typography, color, assistants, rejected art; sprites, environment/character/mechanical animation, particles, transitions, camera, asset optimization; HTML, CSS, JavaScript (not Java), Python where used, JSON, persistence, state, events, debugging, compatibility, accessibility; prompt engineering/refinement, model configuration, API integration and key management (never show keys), token management, evaluation, validation, regeneration, human judgment; casting, vocal direction, voice production, foley, SFX, audio engineering, music supervision, sync; repository, hosting, servers, deployment, asset organization, version control, documentation; gameplay and instructional testing, sea trials, continuity, interaction, timing, bug detection/correction, final inspection. Credit actual work, not fictitious accomplished technical features. Assign most to Madd Matt, Davy Jones, or both; supporting technologies get humorous homophonic names where applicable. Provisional aliases: E. Leven-Labs (ElevenLabs), Jim E. Nye (Gemini), Gitt Hüb (GitHub), R. Ender (Render), P. Owershell (PowerShell), M. Ovie-Maker (MovieMaker Pro). Verify actual usage before finalizing.

**Specific comic roles:** Chief Art Rejection Officer (Matt); Rejected Illustration Production (Davy); Director and Assistant Director of Unauthorized Tinkering; Senior Window Mullion Engineer (Davy), Window Mullion Inspection and Reinspection (Matt), Phillips Head Screw Specification (Matt), Triangular Fastener Implementation (Davy), Mechanical Confectionery Distribution (Davy), Peanut Butter Cup Procurement (Matt), Pigeon Relations (O.C.), Human Conditioning Research (Skinner), Fortress Security Systems (both), Unauthorized Fortress Access (Davy), Compass Engineering (both), Compass Secret Concealment (Davy), Excessive Feature Development (Matt). Use actual project history to add others. Fictional character gag credits are distinct from real contributors.

**Curtain calls:** New static PNGs, transparent or scenic as appropriate, at `Media/Characters/Credits/`. Kidd tosses doubloons; Turing raises compass; Jenny folded arms with reluctant smile; Skinner holds Reese's cup; O.C. wings spread; Claude applauds himself; Queen affectionate wave; Rob Jr. plays guitar; Nick waves from sleigh; Moby breaches; Davy restrained bow. Madd Matt outtakes: upside-down blueprint, soot-covered after mishap, rejected portraits, tangled cables, arguing with impassive Davy, proudly surveying creation through telescope. Select strong ideas over sheer volume. Use established character references. Retrospective scenes: living overworld, Coaster, Navigator's Point, Seven Isles, ship confiscation/return, Skinner study/apparatus, Generatia, Royal Harbor, fortress. Rob compass Easter egg: static scene pondering compass reading GUI × TAS (one letter from GUI × TAR); guitar nearby. No elaborate animation.

**Final closing sequence (approved; no post-credits gag):**

1. Captain Kidd sits beside enormous gold pile, miserably clutching coin purse at prospect of paying. One static PNG, gentle zoom only. Text:
   - **1,400 hours of specialized labor.**
   - **Approximately $95,000 in professional production costs.**
   - *Illustrative estimates for conventional professional production.*
2. Cheerful Madd Matt beside entirely composed Davy. Text: **One Educator. / Artificial Intelligence. / A Rather Persistent Curiosity.**
3. Final dedication exactly: **Thank You For The Adventure** followed by *~Davy & Matt*. Hold through musical resolution. No additional text or scene afterward; earlier “Did I miss them?!” gag superseded.

The figures are hypothetical replacement-cost estimates, not measured hours, actual expenditures, or vendor quotes. Earlier itemized estimate was $95,450, rounded to $95,000 for card; plausible range $50k–$150k was provisional. The earlier itemized table was re-added during this documentation pass: 1,400 hours and $95,450. The proposed closing card remains an illustrative rounded estimate; flag any discrepancy for owner review before final production. Credit cost card is illustrative, not audited market valuation. Do not represent as money saved. The production scale is the pedagogical point, not a claim of exact economic value.

**Technical requirements:** Synchronize scroll and cues to actual credits.mp3 playback; repeat or loop musically if necessary rather than force rapid scroll; reserve musical resolution for dedication. Pause/resume/replay/skip/return to map, audio preference, suspend competing music, reduced motion, desktop/projection legibility, relative paths, preserve all completion flags, no external dependencies. Avoid changes to map or voyage music except essential, separately documented integration. Final dedication is last visual statement; controls may remain unobtrusive. Work may exercise creative judgment about individual credits, static poses, timings. Priority: working experience, extensive roster, music, recognizable visuals, final three cards, then embellishments. Deliver root HTML, PNGs, credit roster, music/visual cue sheet with timestamps, project-relative ZIP, test report. Verify actual media paths, scroll/audio sync and controls in browser where possible; distinguish tests from assumptions.

### 22.5 Launch-critical work remaining

- [ ] Finalize and record Davy; obtain cue timings.
- [ ] Generate workshop and uncharted horizon art; curate genuine development artifacts.
- [ ] Integrate finale into gate flow, completion state and awakening; verify access and reset.
- [ ] Transfer sanitized project assets and independent credits brief to Work; review output and integrate.
- [ ] Confirm Skinner intro replacement and final frame sprite installation; no further features.
- [ ] Run timed 40-minute core PD, including physical candy distribution, interaction, transitions and buffer. Earlier 38:36 subtotal excludes the new apparatus timing; no reliable current total. Queen's 120-second discussions remain original; shorter configurable live timing remains a proposal, not a locked change.
- [ ] Verify local or hosted deployment, participant multiplayer and Analyzer connectivity, sound paths/case, browser policies and permissions; ensure rights for full-text Deep Dive articles before public distribution.
- [ ] Audit every actual localStorage/sessionStorage completion and reset key, including final credits/bonus behavior; retain explicit reset policy, no broad prefix wipe. Test ENABLE and DSALMC.
- [ ] Final backup and documented source versions before Wednesday, December 9 launch.

**Scope boundary:** This is a documentation update. No new finale, credits, deployment or browser tests were performed. Preserve actual project files as source of truth. Earlier sections record history; this section is authoritative for current priorities.
