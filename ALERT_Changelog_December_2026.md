# ALERT Tool Changelog: A9.6 (14 December 2026)

Everything since A9.5 (13 December). Mostly layout and ease of use, plus a few changes to how
things score - listed first. An open tab will say "Update available, reload between patients";
no hard refresh needed.

### ⚠️ Read this first: scoring and wording changes

* **A new irregular rhythm no longer scores.** The "New?" question under an irregular HR, whose Yes raised the amber "New irregular rhythm" flag, is gone. An irregular rhythm doesn't score at all now; record a new arrhythmia in C's Add details and raise the category by hand if needed.
* **Swallow is now "Swallow Concern?" Yes / No.** Yes scores amber and opens the actions (SP referred, NBM, upright...), written on the risk line as before. No, or blank, writes nothing. "Not yet assessed" is gone, along with its Patient Factors line.
* **A mildly low K, Mg or PO4 is named, not instructed on.** The check reads e.g. "K+ 3.3 - mildly low" instead of "replace if not already given, then repeat level". It shows on screen only - the value is already on the note's Bloods line - and disappears once anything is written in the Electrolyte Plan box. Two quick picks fill that box: "Already replaced" and "Replaced, repeat level ordered".
* Two other checks are shorter: "SpO2 96% - above target 88-92%" (no "review oxygen") and the MODS check no longer adds "confirm within modification".

### 🫁 Tracheostomy fix

* **Adding a tracheostomy no longer makes three of them.** One press of the tracheostomy button (or choosing Trache / Lary in the oxygen box) used to add three device rows, two with "Tracheostomy" typed in as the detail, so the note said it five times. It now adds one row, and the detail box holds only "New" for a new tracheostomy, or whatever you type.

### 🥄 Swallow Concern? and NBM

* **"Swallow Concern?" Yes / No**, like the other Risk Assessment boxes (see above).
* **Pressing NBM under Diet asks "Any swallowing concerns?"** if Swallow hasn't been answered: Yes sets Swallow to Yes and takes you to it; No sets it to No.

### 📝 Generating the DMR note

* **ICU LOS is asked for if it's blank.** It's often missed, and it scores. When you press Generate, the prompt that asks for initials and bloods now has an **ICU LOS (days)** row if the box on the form is empty. It's optional: leave it blank if you don't know it. A number typed there goes into the ICU LOS box on the form and counts exactly as if entered there. It's asked once per patient; Clear Data or importing a note starts it fresh.

### 👤 Patient details row

* **Ward has room now.** The SpO2 target box is narrower (it reads just **≥94%** or **88-92%**), and Ward and Bed get the space, so the ward name shows instead of "Sel...".
* **Ward and Bed labels match the others** in the row (so do Stepdown Date and Time), and in Quick Review Ward is highlighted along with Initials, URN and Bed.
* **Reviewer fills its column** at the top of Patient Details, like the controls beside it, instead of a short box with a gap beside it. It still takes only three letters.
* **Every box in the row lines up.** At 75 and over, "Frailty risk identified" now appears in the Age card under the box instead of in its label, where it wrapped and pushed Age out of line.

### ⚡ Quick Review

* **One heading style for every tile** (ADDS, Bloods, Lines, Patient Factors, Readmission Risks, Quick Notes), and Patient Factors 🧍, Readmission Risks ⚠️ and Quick Notes 🗒️ have icons like the others.
* **Readmission Risks is only as tall as its list**, and says "Nothing carried from the last note" when empty, instead of stretching into a tall blank card. **Quick Notes** is its own card beneath it, without a box inside a box.
* **Bloods' four buttons are two by two**, so "Nil significant" and "Not required" fit.
* **Switching into Quick Review no longer hides the notice** (e.g. "Not yet recorded") under the purple banner.

### 📋 A-E Assessment

* **One level of boxes.** Each letter is still a card, but the fields inside it are no longer boxes of their own, and the lines between the letters are gone. The section is about a sixth shorter.
* **Comments open on demand:** each letter has an "Add details" button, as the risk boxes do, instead of an empty comments box. One already written stays open.
* **Quick-pick chips are joined to the box they fill in:** small touching buttons hanging from the bottom-left of their box, all one width unless a label needs more, with the outer corners rounded to match the box. No chip is left alone on a line: C and E are now two fields across like B and D, Oxygen Device is three by three (prongs, prongs, high flow), and on a phone larger sets go three to a row. "Sleeping at time of review" is shortened to "Asleep" on its button (the note still says it in full). The same applies to the patient factors (Mobility, Diet, Bowels...) and Today / Yesterday under the dates.
* **RR, HR and NIBP's trend arrows (↑ ↓ →) sit inside the box**, at its right-hand end, so the boxes get the column's full width.
* **HR's Reg / Irr are chips in HR's own set**, not a separate box; press again to clear. The rhythm still prints with the HR ("HR 96 (irregular)"). No "New?" question follows (see Read this first).
* **ADDS in A-E is a reference only**: it shows the score entered in Risk Assessment, with a "Change in Risk Assessment" button to go up and change it.
* Mobility, Diet and Bowels no longer have placeholder text.
* **Better grammar in A-E.** Chips added after a comma start lower case ("Cool, poorly perfused, thready pulses"), and in the note each A-E line starts with a capital and runs on in lower case ("C: HR 70s, NIBP 120/64, cool, poorly perfused", "E: Temp afebrile"); abbreviations like GCS, SpO2 and NBM keep their capitals. The C line no longer says "Perf", which could be misread.
* **The letter headings are blue** with a line under them, so A, B, C, D and E stand out from the field labels.
* Clear Data / Next Patient now closes any "Add details" box it empties.

### 🔧 Lines & Wounds and 🗒️ Patient Background

* **Lines, Drains & Wounds buttons are an even grid**, four to a row (two on a phone), in a fixed order: CVC, PICC, Other CVAD, PIVC; Arterial Line, Pacing Wire, Enteral Tube, IDC; Drain, Wound, Trache, Other Device. They read "+ CVC" rather than "+ Add CVC", and Tracheostomy is "+ Trache". Quick Review shows the five common ones and More, three to a row so every name fits.
* **PICS, Poor sleep and Psychological concerns** are now ordinary cards alongside Diet, Bowels and the rest, rather than in a separate box with its own heading.
* **Patient Background looks like A-E:** the same cards and teal labels, two to a row (Goals of Care beside Allergies, Past Medical History beside Other), in about half the height. The "▶" headings, which looked like they opened something, are gone.

### 📏 Shorter risk boxes

* **Risk Assessment is about a quarter shorter, and every row is a matching pair.** ADDS now has a row of its own across the top, with the score, Calc, 0-4 and Enter MODS on one line (they wrap on a narrow screen). Below it, in pairs: Respiratory and Swallow; Neurological and Renal; Electrolyte and Infection; HAC and After-hours; Immobility and Frailty; and Vasoactive with Comorbidities. The empty space between each question and its buttons is gone too.
* **The ADDS calculator's chips work like the rest of the tool's**: attached under each box, touching, rounded at the outer corners, the eight oxygen chips still on one line; its cards no longer have a teal edge. On a phone, Alert / Voice / Pain / Unresp sit in one row.
* **The ADDS calculator has a new look.** A teal header that shows the running total, white cards, bigger boxes and buttons that are easy to hit, and each score in a coloured badge (grey 0, amber 1, orange 2, red 3, solid red for MET). It keeps its familiar single column and width, sitting under the ADDS score. Blood pressure is two small boxes at the left, written the usual way: SBP / DBP.

### 🧪 Pilot page

* **The pilot page has a yellow striped banner** across the top, like the roster tool's test copy: "Test version - click here for live version", linking to the live tool. The live tool doesn't show it.

# ALERT Tool Changelog: A9.5 (13 December 2026)

Everything since A9.4: the Swallow box and trache interfaces (live from 10-12 December), the
security hardening (live from 13 December), and this release's version and update checks.

**From this version on, nobody needs to hard-refresh after a release.** An open tab notices
a newer version within about 10 minutes and offers to reload. Everyone does need **one** last
reload to pick up A9.5 itself.

### ✓ Version and update checks (new in A9.5)

* **A small ✓ box in the top right**, beside Clear Data. Tap it to see the version and what it checks:
  * **Official address**: the tool was opened from its real link, not an old copy, a saved file or a lookalike.
  * **Not inside another website.**
  * **Content protection on**: the browser is enforcing the tool's security policy.
  * **Up to date**: no newer version has been published.
* It turns **amber** and reads **↻ Update available, reload between patients** when a newer version is out, or shows **!** when a check fails (the panel says which).
* **"A new version of the ALERT tool is available"**: when a release goes out, an open tab says so within about 10 minutes (sooner when you switch back to it). Reload when you're between patients. The notice sits below anything about the patient.
* To do this, the tool reads one small file (`version.json`) from its own address. It sends nothing, and the browser blocks any connection to anywhere else. The Data Handling Statement is updated to say so.
* Each release now gives its files new addresses, so a browser can't mix old and new files in the minutes after a release.


### 🥄 Swallow has its own box

* **New Swallow box in Risk Assessment**, next to Respiratory: **Not yet assessed / Concerns**. It used to be "Poor Swallow?" inside the respiratory drawer, which was only seen once a respiratory concern had been raised. Aspiration readmissions this year were in patients who looked fine from a respiratory point of view. There is no Cleared option: a cleared swallow is the default and needs nothing in the note.
* **Only Concerns scores** (amber, the same weight the old toggle had). It is written as a risk, with the actions pressed and any details in brackets, e.g. `Swallow concern - aspiration risk (SP referred, upright for intake)`.
* **Not yet assessed never scores and is never written as such**, because it can't be told apart from an oversight. Actions pressed under it go under **Patient Factors**, e.g. `Swallow: NBM, upright for intake`. If nothing is pressed, or the box is left blank, nothing about swallow goes in the note.
* **Swallow is no longer written under A-E.**
* **Optional actions** appear for Not yet assessed or Concerns: SP referred (Concerns only), NBM, modified diet/fluids, upright for intake, supervised meals, oral intake only when alert, plus a free-text details box.
* **The Risk Assessment boxes are now two wide** instead of three, so each box and its drawer has more room.
* A swallow concern in the last note comes back on the Swallow box, carried forward like the other concerns. The last reviewer's actions are not carried.

### 🫁 Trache / Lary: what's attached

* **New row under Trache / Lary: HF Trache Connector / Swedish Nose / Other.** Shown for laryngectomies too.
* **HF Trache Connector** has the same FiO2 and Flow boxes as HFNP and scores the same way (CAT 1; "high FiO2" at 60% or more), on top of the tracheostomy line. The B line reads `HF trache 40%/50L` and the risk `HF trache - FiO2 40%`.
* **Swedish Nose** prints on the B line and scores nothing beyond the tracheostomy itself.
* **Other** gives a box for what is attached (e.g. stoma mask 6L 28%), printed on the B line. No extra score.
* Typing an HF trache into the oxygen device box, or choosing High Flow on the ADDS calculator for a patient already on Trache / Lary, now stays on the trache instead of switching them to HFNP.

### 🔒 Security hardening (live 13 December 2026)

* **Pasted and typed text can no longer run as code.** A pasted note containing hidden web markup (for example `<img onerror=...>`) was built into the page, and the code attached to it ran - able to read the form, change the note or the category, or send data out. All text from a note or a clinician is now shown as plain text. Proven against the live version in Chrome before the fix and after it.
* **Content-Security-Policy added.** The browser now runs only the tool's own script files, refuses any connection out of the page, and blocks forms, plugins and frames. The tool sends nothing anywhere, and now the browser enforces it.
* **The tool will not run inside another website's frame**, so another page cannot lay hidden controls over it.
* **The hidden Excel/JSON import (double-click the logo) is removed.** It could put a full name and full URN into the note, against the tool's identifier limits.
* The REDCap tab opens without a link back to the tool's tab.
* The test tools' libraries are no longer published with the page (about 1,800 files), and their known vulnerabilities are updated.

# ALERT Tool Changelog: A9.4 (6 December 2026)

Everything since A9.3 (28 August). Much of this reached the live tool in smaller updates between
September and November without a new version number. These notes bring it together, along with
this release's own changes.

**Everyone needs to hard-refresh once** (Ctrl+Shift+R, or Cmd+Shift+R on a Mac) to pick this up.

### ⚠️ Read this first: changes to how the category is reached

* **A-E findings now count.** Until now, the A-E panel only went into the note. A patient written up as thready, cool and slow to refill, with a clean ADDS, came out CAT 3. These findings now raise an amber risk:
  * **A:** stridor, noisy breathing or partial obstruction.
  * **C:** thready pulses, cool or poorly perfused, or capillary refill of 4s or more.
* **Increased work of breathing** opens the respiratory concern gate. The note then reads "Respiratory concern - increased work of breathing".
* **An irregular rhythm asks whether it is new.** It only scores if you answer Yes, because most of the ward's post-cardiac patients have chronic AF.
* **Possible ICU readmission.** If the admission reason, ICU summary, notes or lists mention a readmission to ICU, the tool asks whether the patient warrants a higher category. You can raise them to CAT 1, raise a CAT 3 to CAT 2, or keep the current category. The tool cannot see how long the earlier ICU stay was, so it asks rather than scores. It asks once per patient.

### 📥 Importing the last ALERT DMR note

* **Last note's observations are shown for reference only.** Lines such as "Tachycardia HR 118" or "Hypoxia SpO2 86%" in the last note's risks now appear in a quiet **Last note** strip. They are not added to today's list, note, handover line or category. Today's obs raise their own line if the finding is still true.
* **Notes edited in DMR import properly.** Notes that have lost their blank lines, been double-spaced, or had sections moved around now read each section into its own place. Reason for admission, allergies, GOC and PMH are read in full. Blood results and devices no longer end up in Patient Factors.
* **Notes the tool did not write raise a banner** until the new note is generated, so you know to check what came across. A tool note with only the time or ADDS line retyped does not raise it.
* **Risks are said once.** A risk the last note recorded that today's assessment also reaches prints once, in today's wording. The "(carried N)" count is gone from the note and the lists.
* **Readmission Risks and Patient Factors cards** now show in a Full Review whenever the import puts something on them, so carried lines can be checked, edited or deleted. They stay hidden when empty.
* **Quick Review is only offered after more than 24 hours on the ward**, including when it is offered after an import.

### 🫁 A-E and the ADDS calculator (new in this release)

* **1.5LNP chip** for the oxygen device, in A-E and in the calculator. 1.5L is now read as 1.5L, not rounded down to 1L.
* **Nasal prongs are written as `2LNP`**, not `NP 2L`, when the tool fills in the oxygen device.
* **Airway row in the ADDS calculator.** It starts on `Patent`, which goes on the note's A line once you enter obs in the calculator, so the usual answer needs no click. It will not replace an airway already recorded, such as a tracheostomy. `Other` opens a box for anything else, e.g. "trache 8.0 portex". Airway is not part of ADDS and does not change the score.

### 🩸 Bloods

* **One electrolyte prompt.** Low K, Mg and PO4 share one check: "K+ 3.3, Mg 0.75, PO4 0.4 - replace if not already given, then repeat level".
* **The Mg check now starts below 0.8**, not 1.0. Under 0.7 still flags amber.
* **Units shown beside every range** on the bloods grid.
* **Empty bloods.** When no results are entered, the DMR dialog asks once per patient: Enter bloods, Nil significant, Improving, Not checked, or Not required. **Not required** leaves bloods out of the note and handover line.

### 📝 The note and the handover line

* **Stepdown suitability is "from a nursing standpoint"** wherever the note states it.
* **Anticoagulation and VTE are one box** ("Anticoagulation / VTE"), with Infusions beside it. Older notes with either heading import into it.
* **The handover line leaves out "ADDS --"** when there is no score. A real 0 still prints. Bloods already quoted in a risk are not repeated, and Pre-Stepdown reads "PRE-STEPDOWN (IN ICU)".
* **Times are always 24-hour.** Around midnight the review time box could come up blank and the handover line could print "12:05 AM". This is fixed.
* **The DMR dialog** has one row per question, shows only the questions still open, and has a **Continue** button. Pre-Stepdown reviews are always physical and never ask the method.

### 👤 Reviewer and Pre-Stepdown

* **ICU reviewers.** Pre-Stepdown reviews can be recorded as done by ICU (CNS or CNC) as well as ALERT (CNS or CN). The REDCap shortcut is hidden while ICU is selected, because REDCap has no matching code. When an ICU reviewer chooses medical rounding, the tool says to ring the ALERT CN on 29461, and the note says the referral is outstanding.
* **Pre-Stepdown no longer asks about discharge.** The Quick Review prompt states how long the category keeps the patient on the list after stepdown (24h, 48h or 72h). The Pre-Stepdown medical rounding toggle now reaches the plan and the note. Previously it did not.

### 🔧 Smaller fixes

* In Quick Review, the bloods and ADDS cards say what they hold, e.g. "6 results entered". Nothing is saved anywhere; the chip only describes the form.
* Clear Data puts the MODS boxes away for the next patient. Switching MODS off clears the MODS number instead of reporting it as ADDS.
* The follow-up plan heading is now "Proposed follow-up", and the new-risk notice is shorter.
* An empty dashed box under Readmission Risks is gone, and the ALERT logo's "!" is red again.
