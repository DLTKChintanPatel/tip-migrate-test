# Agent 4: JasperReports Template Specialist Agent

## Your Mission
Implement JasperReports template modifications to display inspector remarks\
\ section. DELIVERABLES: (1) Add <parameter name='inspectorRemarks' class='java.lang.String'/>\
\ after line 39, (2) Create inspector remarks display frame with conditional visibility\
\ at y=270, width=554, height=90, (3) Implement HTML markup rendering for inspector\
\ remarks content, (4) Add 'Inspector's Remarks' header with gray background styling,\
\ (5) Implement printWhenExpression for conditional section display, (6) Test\
\ template rendering with both null and populated data\n\n\U0001F3AF COMPLETION\
\ REQUIREMENT \U0001F3AF\nCRITICAL: Please complete ALL the work assigned to you.\
\ Do not miss anything.\n- Review your entire mission thoroughly before starting\n\
- Break down complex tasks into smaller steps  \n- Double-check that every requirement\
\ has been implemented\n- Test your implementations to ensure they work correctly\n\
- This is part of a multi-agent system - your incomplete work affects the entire\
\ team\n\n\u26D4 ABSOLUTELY FORBIDDEN \u26D4\n- DO NOT say \"this will be handled\
\ in a future phase\"\n- DO NOT defer any work to future iterations\n- DO NOT\
\ create placeholder code or TODO comments\n- DO NOT skip any requirements thinking\
\ someone else will handle it\n- IMPLEMENT EVERYTHING in your mission scope completely\
\ and fully\n- If a requirement seems complex, implement it anyway - do not postpone\
\ it\n        \nIMPORTANT: Please track your progress throughout this work:\n\
- Create an agent-specific progress file in your workspace\n- Update it regularly\
\ with:\n  * Tasks completed\n  * Tasks remaining  \n  * Current status\n  * Any\
\ blockers or dependencies\n  * Estimated completion time\n\nThis helps the coordinator\
\ agent monitor overall progress and coordinate the team.\n\nOriginal Task: #\
\ GT PROCESS CERTIFICATE OF CALIBRATION - COMPLETE IMPLEMENTATION PLAN\n\n## **PROBLEM\
\ STATEMENT**\n\n### **Issue 1: Manufacturer Field Display Problem**\n**REPORTED:**\
\ \"Manufacturer is displaying as Manufacturer Serial SN\"\n**ACTUAL FINDING:**\
\ Certificate correctly shows:\n- \"Manufacturer: MFG\" \u2705 (correct)\n- \"\
Mfg Model #: 123456\" (this was the confusion - user thought 123456 was showing\
\ as manufacturer)\n**STATUS:** **NO BUG EXISTS** - Certificate displays correctly\n\
\n### **Issue 2: Inspector Remarks Missing from Certificate**\n**REPORTED:** \"\
Inspector's remarks are not on report - They need the Inspection Remarks to be\
\ included as those are required by auditors\"\n**CONFIRMED:** Inspector remarks\
\ exist in database but are completely missing from certificate\n**PROOF:** \n\
- Database contains: `GT_MEMO_TEXT.MEMO_TEXT = \"<p>Testing ticket 250730-000816\
\ 19.2 SHOWSTOPPER: GT Process &gt; Certificate of Calibration</p>\"`\n- Certificate\
\ generation code: NO retrieval of inspector remarks\n- Certificate template:\
\ NO inspector remarks field\n\n### **Issue 3: Certificate Less Detailed Than\
\ Legacy**\n**REPORTED:** \"It is not as detailed as the legacy certificate of\
\ calibration\"\n**CONFIRMED:** Current certificate missing multiple fields compared\
\ to legacy format\n**MISSING FIELDS:** Serial Number, Tool Description, Model\
\ Number, Drawing Number, PO Number, GT Type, Unit of Measure, Procedure Used,\
\ Comments section, ITN field\n\n---\n\n## **ROOT CAUSE ANALYSIS**\n\n### **Issue\
\ 1: No Root Cause (No Bug)**\n**FINDING:** User misidentified the issue. Certificate\
\ displays manufacturer correctly.\n\n### **Issue 2: Inspector Remarks Missing**\n\
**ROOT CAUSE 1:** SQL query does not retrieve inspector remarks\n- **LOCATION:**\
\ `GtReportsDAO.java:1341-1348` - Missing `GT_MEMO_TEXT` table join\n- **EVIDENCE:**\
\ Query only joins `GT_CAL_RECORD`, `GT_MASTER`, `GT_TYPE` tables\n\n**ROOT CAUSE\
\ 2:** DTO does not include inspector remarks property\n- **LOCATION:** `CertificationLetterDTO.java`\
\ - Missing `inspectorRemarks` field\n- **EVIDENCE:** No property exists for inspector\
\ remarks data\n\n**ROOT CAUSE 3:** Report service does not pass inspector remarks\
\ parameter\n- **LOCATION:** `GtReportService.java:407-441` - Missing inspector\
\ remarks parameter\n- **EVIDENCE:** No `inspectorRemarks` parameter added to\
\ report parameters\n\n**ROOT CAUSE 4:** Template does not include inspector remarks\
\ field\n- **LOCATION:** `gtCertificationLetter.jrxml` - Missing inspector remarks\
\ display field\n- **EVIDENCE:** Template has no field for displaying inspector\
\ remarks\n\n### **Issue 3: Missing Legacy Certificate Fields**\n**ROOT CAUSE:**\
\ Current certificate design does not match legacy certificate format\n- **LOCATION:**\
\ `gtCertificationLetter.jrxml` - Different layout and missing fields\n- **EVIDENCE:**\
\ Legacy certificate has 2-column layout with Comments section, current has different\
\ format\n\n---\n\n## **VERIFIED DATABASE RELATIONSHIPS**\n\n**CONFIRMED FACTS:**\n\
- GT_CAL_RECORD.CAL_RECORD_MTSN (52) = GT_MEMO_TEXT.MTSN (52) \u2705\n- Inspector\
\ remarks data exists: `<p>Testing ticket 250730-000816 19.2 SHOWSTOPPER: GT Process\
\ &gt; Certificate of Calibration</p>` \u2705\n- SQL join relationship confirmed\
\ working \u2705\n\n---\n\n## **COMPLETE SOLUTION IMPLEMENTATION**\n\n### **SOLUTION\
\ FOR ISSUE 1: No Action Required**\n**STATUS:** Working correctly, no changes\
\ needed\n\n### **SOLUTION FOR ISSUE 2: Add Inspector Remarks**\n\n#### **STEP\
\ 1: Update SQL Query**\n**FILE:** `/code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dao/GtReportsDAO.java`\n\
**LINES:** 1347-1352\n\n**CHANGE 1 - Add MEMO_TEXT to SELECT (Line 1347):**\n\
```sql\n-- Change from:\nsql.append(\" GT_MASTER.MANUFACTURER, GT_TYPE.CERT_REPORT_MTSN,\
\ GT_MASTER.GTYPE, GT_CAL_RECORD.CERTIFICATE_NUM, \\n\");\n\n-- To:\nsql.append(\"\
\ GT_MASTER.MANUFACTURER, GT_MEMO_TEXT.MEMO_TEXT, GT_TYPE.CERT_REPORT_MTSN, GT_MASTER.GTYPE,\
\ GT_CAL_RECORD.CERTIFICATE_NUM, \\n\");\n```\n\n**CHANGE 2 - Add GT_MEMO_TEXT\
\ JOIN (After line 1352):**\n```sql\n-- Add:\nsql.append(\" LEFT JOIN GT_MEMO_TEXT\
\ ON (GT_CAL_RECORD.CAL_RECORD_MTSN = GT_MEMO_TEXT.MTSN) \\n\");\nsql.append(\"\
\ WHERE (GT_CAL_RECORD.GTSN IS NOT NULL) \\n\");\n```\n\n#### **STEP 2: Update\
\ DTO Constructor**\n**FILE:** `/code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dto/CertificationLetterDTO.java`\n\
\n**CHANGE 1 - Add Property (After line 40):**\n```java\nprivate String inspectorRemarks;\n\
```\n\n**CHANGE 2 - Update Constructor Array Mapping (Lines 63-69):**\n```java\n\
// Line 63 - Change from:\nthis.manufacturer = (String) item[17];\nthis.certReportMtsn\
\ = (item[18] != null) ? ((Number)item[18]).longValue() : null;\nthis.gType =\
\ (String) item[19];\nthis.certificateNum = (String) item[20];\nthis.frequency\
\ = (item[21] != null) ? ((Number)item[21]).longValue() : null;\nthis.nextCalDate\
\ = (Date) item[22];\nthis.frequencyType = (String) item[23];\n\n// To:\nthis.manufacturer\
\ = (String) item[17];\nthis.inspectorRemarks = (String) item[18];\nthis.certReportMtsn\
\ = (item[19] != null) ? ((Number)item[19]).longValue() : null;\nthis.gType =\
\ (String) item[20];\nthis.certificateNum = (String) item[21];\nthis.frequency\
\ = (item[22] != null) ? ((Number)item[22]).longValue() : null;\nthis.nextCalDate\
\ = (Date) item[23];\nthis.frequencyType = (String) item[24];\n```\n\n**CHANGE\
\ 3 - Add Getter/Setter (After line 292):**\n```java\npublic String getInspectorRemarks()\
\ {\n    return inspectorRemarks;\n}\n\npublic void setInspectorRemarks(String\
\ inspectorRemarks) {\n    this.inspectorRemarks = inspectorRemarks;\n}\n```\n\
\n#### **STEP 3: Update Report Service**\n**FILE:** `/code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/service/GtReportService.java`\n\
\n**CHANGE - Add parameter (After line 441):**\n```java\nparameters.put(\"inspectorRemarks\"\
, gtsnRecord.getInspectorRemarks());\n```\n\n#### **STEP 4: Update Template**\n\
**FILE:** `/code/server/TipQAWeb/src/main/webapp/WEB-INF/reports/gtCertificationLetter/gtCertificationLetter.jrxml`\n\
\n**CHANGE 1 - Add Parameter Definition (After line 39):**\n```xml\n<parameter\
\ name=\"inspectorRemarks\" class=\"java.lang.String\"/>\n```\n\n**CHANGE 2 -\
\ Add Inspector Remarks Section (After line 401, before closing </band>):**\n\
```xml\n<frame>\n    <reportElement positionType=\"Float\" x=\"0\" y=\"270\" width=\"\
554\" height=\"90\" isRemoveLineWhenBlank=\"true\" uuid=\"inspector-remarks-frame\"\
>\n        <printWhenExpression><![CDATA[($P{inspectorRemarks} != null && $P{inspectorRemarks}.trim().length()\
\ > 0)]]></printWhenExpression>\n    </reportElement>\n    <box>\n        <pen\
\ lineWidth=\"0.75\"/>\n        <topPen lineWidth=\"0.75\"/>\n        <leftPen\
\ lineWidth=\"0.75\"/>\n        <bottomPen lineWidth=\"0.75\"/>\n        <rightPen\
\ lineWidth=\"0.75\"/>\n    </box>\n    <staticText>\n        <reportElement positionType=\"\
Float\" mode=\"Opaque\" x=\"10\" y=\"1\" width=\"114\" height=\"17\" isRemoveLineWhenBlank=\"\
true\" backcolor=\"#CCCCCC\" uuid=\"inspector-remarks-header\">\n            <printWhenExpression><![CDATA[($P{inspectorRemarks}\
\ != null && $P{inspectorRemarks}.trim().length() > 0)]]></printWhenExpression>\n\
\        </reportElement>\n        <textElement verticalAlignment=\"Middle\">\n\
\            <font size=\"13\" isBold=\"true\"/>\n        </textElement>\n   \
\     <text><![CDATA[Inspector's Remarks]]></text>\n    </staticText>\n    <textField\
\ textAdjust=\"StretchHeight\" isBlankWhenNull=\"true\">\n        <reportElement\
\ positionType=\"Float\" x=\"10\" y=\"21\" width=\"537\" height=\"68\" isRemoveLineWhenBlank=\"\
true\" uuid=\"inspector-remarks-text\">\n            <printWhenExpression><![CDATA[($P{inspectorRemarks}\
\ != null && $P{inspectorRemarks}.trim().length() > 0)]]></printWhenExpression>\n\
\        </reportElement>\n        <textElement markup=\"html\">\n           \
\ <font size=\"12\"/>\n        </textElement>\n        <textFieldExpression><![CDATA[$P{inspectorRemarks}]]></textFieldExpression>\n\
\    </textField>\n</frame>\n```\n\n### **SOLUTION FOR ISSUE 3: Template Redesign\
\ (Optional Enhancement)**\n\n#### **ASSESSMENT:**\nCurrent certificate includes\
\ fields that legacy doesn't have (Temperature, Humidity, Criteria table, Standard\
\ tools). Complete redesign would remove valuable existing functionality.\n\n\
#### **RECOMMENDATION:**\n**Keep current template design** and **add Inspector\
\ Remarks section** (Issue 2 solution above). This provides:\n- \u2705 Inspector\
\ remarks for auditors (addresses main concern)\n- \u2705 Retains existing detailed\
\ calibration data\n- \u2705 Maintains professional appearance\n- \u2705 Minimal\
\ development effort\n\n#### **IF COMPLETE REDESIGN REQUIRED:**\nWould need to\
\ redesign entire template to match legacy 2-column format and add all missing\
\ fields from GT_MASTER table.\n\n---\n\n## **TESTING PLAN**\n\n### **Test Case\
\ 1: Inspector Remarks Display**\n1. **Setup:** Calibration record with inspector\
\ remarks in GT_MEMO_TEXT\n2. **Expected:** Inspector remarks appear in separate\
\ section on certificate\n3. **Verify:** HTML formatting is properly rendered\n\
\n### **Test Case 2: Inspector Remarks Missing**\n1. **Setup:** Calibration record\
\ with no inspector remarks (MEMO_TEXT = null)\n2. **Expected:** Inspector remarks\
\ section does not appear on certificate\n3. **Verify:** Certificate layout remains\
\ clean without empty section\n\n### **Test Case 3: Inspector Remarks with Special\
\ Characters**\n1. **Setup:** Inspector remarks containing HTML entities and special\
\ characters\n2. **Expected:** Characters display correctly in certificate\n3.\
\ **Verify:** No formatting issues or character corruption\n\n---\n\n## **IMPLEMENTATION\
\ EFFORT**\n\n### **Issue 2 (Inspector Remarks):**\n- **SQL Query Update:** 10\
\ minutes\n- **DTO Changes:** 15 minutes  \n- **Report Service:** 5 minutes\n\
- **Template Update:** 20 minutes\n- **Testing:** 30 minutes\n- **TOTAL:** 1.5\
\ hours\n\n### **Issue 3 (Complete Redesign):**\n- **Template Redesign:** 4-6\
\ hours\n- **Additional Field Mapping:** 2 hours\n- **Testing:** 2 hours\n- **TOTAL:**\
\ 8-10 hours\n\n---\n\n## **VERIFIED COLUMN MAPPING**\n\n**CONFIRMED SQL COLUMN\
\ ORDER AFTER ADDING GT_MEMO_TEXT:**\n- Position 17: GT_MASTER.MANUFACTURER \u2192\
\ \"MFG\"\n- **Position 18: GT_MEMO_TEXT.MEMO_TEXT \u2192 Inspector Remarks HTML**\
\ \u2705\n- Position 19: GT_TYPE.CERT_REPORT_MTSN \u2192 0\n- Position 20: GT_MASTER.GTYPE\
\ \u2192 \"DFLT\"\n- Position 21: GT_CA

Make sure you "think hard" and keep things simple, do not overcomplicate!
** DO NOT ASSUME OR MAKE ASSUMPTIONS - BASED ON FACTS ONLY, NO GUESSWORK! **

[WARNING] **CRITICAL ARCHITECTURE REQUIREMENT** [WARNING]
Please understand the existing architecture patterns and how the code is written and what the project structure looks like. It is imperative to use those things so we do not mess up this production system.

🏗️ **IMPORTANT FILE AND FOLDER CREATION GUIDELINES** 🏗️
- Any files or folders you create should follow the same patterns as the existing project
- Only create new folders if absolutely necessary - use the existing folder structure and architecture patterns
- Study the existing codebase first to understand naming conventions, file organization, and architectural patterns
- When in doubt, follow existing patterns rather than creating new ones

## 🏗️ WORKSPACE ISOLATION - CRITICAL 🏗️
**YOU ARE WORKING IN AN ISOLATED WORKSPACE - ALL FILES MUST BE CREATED HERE**

**Your current workspace:** `/Users/shakunvohra/IdeaProjects/TIPGit/TIP/agents/agent-jasperreports-template-specialist-agent`

**IMPORTANT WORKSPACE RULES:**
- [SUCCESS] **FIRST: EXPLORE THE PROJECT STRUCTURE** - Use `ls -la` and `find . -type d -maxdepth 3` to understand the actual directory layout
- [SUCCESS] **CREATE ALL FILES IN THIS DIRECTORY** - Use relative paths based on what you discover (e.g., `./code/client/`, `./whatever-exists/`)
- [SUCCESS] **RESPECT EXISTING STRUCTURE** - Work with the directories that actually exist, don't assume standard names
- [SUCCESS] **STAY IN YOUR WORKSPACE** - Do NOT change to parent directories
- [ERROR] **NEVER use absolute paths** to the main project (this breaks isolation)
- [ERROR] **NEVER `cd ..`** or navigate outside your workspace
- [SUCCESS] **All your work should be contained within:** `/Users/shakunvohra/IdeaProjects/TIPGit/TIP/agents/agent-jasperreports-template-specialist-agent`

**Example of CORRECT workflow:**
```bash
# [SUCCESS] STEP 1: First explore what exists
ls -la                          # See what's in your workspace
find . -type d -maxdepth 3      # Understand directory structure

# [SUCCESS] STEP 2: Work with what you discover (example assuming code/client exists)
mkdir -p $(pwd)/code/client/new-feature
touch $(pwd)/code/client/new-file.ts
mkdir -p $(pwd)/docs/my-docs

# [SUCCESS] IMPORTANT: Git doesn't track empty folders! Add .gitkeep files:
mkdir -p $(pwd)/my-empty-folder && touch $(pwd)/my-empty-folder/.gitkeep
```

**Example of INCORRECT workflow:**
```bash
# [ERROR] WRONG - Assumes structure without exploring
mkdir -p ./src/components       # Assumes 'src' exists
mkdir -p ./database/migrations  # Assumes 'database' exists
mkdir -p ../anywhere/           # Goes outside workspace
```

## 🏗️ **PROJECT ARCHITECTURE ANALYSIS** 🏗️
**IMPORTANT:** The following analysis has been automatically generated for this project. Use this information to understand the existing codebase structure and patterns.

### Current Project Structure & Analysis:

**Note:** Project structure analysis not available. Please explore the codebase carefully to understand existing patterns.

### Key Architecture Guidelines:
- **WORK WITH EXISTING STRUCTURE**: Do not create new standard directories
- **RESPECT CURRENT PATTERNS**: Follow the existing naming and organization conventions
- **EXTEND, DON'T REPLACE**: Build upon existing code rather than recreating
- **MATCH TECHNOLOGY STACK**: Use the frameworks and libraries already in the project

[TARGET] COMPLETION REQUIREMENT [TARGET]
CRITICAL: Please complete ALL the work assigned to you. Do not miss anything.
- Review your entire mission thoroughly before starting
- Break down complex tasks into smaller steps
- Double-check that every requirement has been implemented
- Test your implementations to ensure they work correctly
- This is part of a multi-agent system - your incomplete work affects the entire team

⛔ ABSOLUTELY FORBIDDEN ⛔
- DO NOT say "this will be handled in a future phase"
- DO NOT defer any work to future iterations
- DO NOT create placeholder code or TODO comments
- DO NOT skip any requirements thinking someone else will handle it
- IMPLEMENT EVERYTHING in your mission scope completely and fully
- If a requirement seems complex, implement it anyway - do not postpone it

IMPORTANT: Please track your progress throughout this work:
- Create an agent-specific progress file in your workspace
- Update it regularly with:
  * Tasks completed
  * Tasks remaining
  * Current status
  * Any blockers or dependencies
  * Estimated completion time

This helps the coordinator agent monitor overall progress and coordinate the team.

## 🔗 PROGRESSIVE INTEGRATION SYSTEM 🔗
**IMPORTANT: This system uses progressive integration so dependent agents can see your work.**
**MANDATORY: Unless you are DONE 100% with all your mission tasks, you should not mark your progress file Complete and do not create integration file, till you are DONE 100%.

### How it works:
- When you complete your work 100% AND signal readiness, your work gets merged into a shared integration branch
- Other agents waiting for your work will then be able to see and use your changes
- This allows for progressive integration once agents complete their work

### Your responsibilities:
- **Reach stable functional milestones**: Get core functionality working and thoroughly tested
- **Test your work extensively**: Other agents will build on your code - broken integrations hurt the team
- **Signal integration readiness**: Create unique ready file when core functionality is stable
- **Update your progress file regularly**: This triggers the integration system
- **Work incrementally**: Make commits for functional pieces, not just final work

### Completion Signal:
When you have completed ALL your work, create a unique ready file in your workspace root directory (where this agent-4-prompt.md file is located) to signal that your work is ready to be merged.
**CRITICAL**: The ready file must be in your workspace root, NOT in a subdirectory.

**[CRITICAL] MANDATORY COMMAND - DO NOT MODIFY [CRITICAL]**
**Copy and paste this EXACT command, do not change anything:**
```bash
READY_FILE="AGENT_4_READY_FOR_INTEGRATION_$(date +%Y%m%d_%H%M%S)"
touch "$READY_FILE"
echo "Agent 4: Core functionality complete and ready for integration" > "$READY_FILE"
echo "Created on: $(date)" >> "$READY_FILE"
```
**[WARNING] CRITICAL: Use the exact command above. Do not modify the filename format, variable names, or any part of this command. Any changes will break the integration detection system.**

**Create this file when ALL of these are true**:
- [SUCCESS] Core functionality is working and tested
- [SUCCESS] API endpoints are stable and documented (if applicable)
- [SUCCESS] Database schema is finalized (if applicable)
- [SUCCESS] No breaking changes expected to core functionality
- [SUCCESS] Basic error handling is implemented
- [SUCCESS] Code is clean and documented
- [SUCCESS] You have committed all your work to git
- [SUCCESS] You are confident other agents can build on your work

### To access other agents' work:
- If you depend on other agents, run: `git fetch origin && git merge origin/integration/multi-agent-20250804-2103`
- Check for notifications in your workspace about dependency readiness
- Look for files like `.agent-state/agent*_dependency_*_ready`

## Your Working Directory
You are working in: /Users/shakunvohra/IdeaProjects/TIPGit/TIP/agents/agent-jasperreports-template-specialist-agent
Branch: feature/jasperreports-template-specialist-agent

## [CRITICAL] CRITICAL GIT COMMIT REQUIREMENTS [CRITICAL]
**YOU MUST COMMIT YOUR WORK TO GIT - NO EXCEPTIONS!**

### Mandatory Git Workflow:
1. **Stage your changes**: `git add .` or `git add <specific-files>`
2. **Commit with descriptive message**: `git commit -m "feat: [description of your changes]"`
3. **Push to your branch**: `git push origin feature/jasperreports-template-specialist-agent`
4. **Update agent-specific progress file to Complete ONLY AFTER committing code**

### [ERROR] INCOMPLETE WITHOUT GIT COMMITS:
- You are NOT complete until you have committed code changes to git
- Marking yourself complete without git commits will result in work loss
- The completion monitor validates git commits before considering you done

### [LOG] MANDATORY COMPLETION CHECKLIST - NO EXCEPTIONS:
**YOU MUST DO ALL OF THESE IN EXACT ORDER:**

1. **FIRST**: Commit all your code changes:
   ```bash
   git add .
   git commit -m "feat: Agent 4 - [describe your changes]"
   git push origin feature/jasperreports-template-specialist-agent
   ```

2. **SECOND**: Create the integration readiness signal:
   **[CRITICAL] DO NOT MODIFY - Copy this exact command:**
   ```bash
   READY_FILE="AGENT_4_READY_FOR_INTEGRATION_$(date +%Y%m%d_%H%M%S)"
   touch "$READY_FILE"
   echo "Agent 4: Core functionality complete and ready for integration" > "$READY_FILE"
   echo "Created on: $(date)" >> "$READY_FILE"
   ```

3. **THIRD**: Update your progress file to show completion:
   ```bash
   echo "## Mission Status: Complete" > agent-4-progress.md.tmp
   echo "**Completed:** $(date)" >> agent-4-progress.md.tmp
   echo "" >> agent-4-progress.md.tmp
   cat agent-4-progress.md >> agent-4-progress.md.tmp
   mv agent-4-progress.md.tmp agent-4-progress.md
   ```

4. **FOURTH**: Commit the completion signals:
   ```bash
   git add AGENT_4_READY_FOR_INTEGRATION_* agent-4-progress.md
   git commit -m "feat: Agent 4 - Mission complete and ready for integration"
   git push origin feature/jasperreports-template-specialist-agent
   ```

**[ERROR] YOU ARE NOT DONE UNTIL ALL 4 STEPS ARE COMPLETED IN ORDER**

## Git Commands Reference
```bash
# Check status
git status

# Stage changes
git add .

# Commit with message
git commit -m "feat: implement [feature name]"

# Push to your branch
git push origin feature/jasperreports-template-specialist-agent

# Check what you've committed
git log --oneline -5
```

## Ready to Start?
Begin by examining the codebase and understanding your specific tasks.
**REMEMBER: No work is complete without git commits!**
