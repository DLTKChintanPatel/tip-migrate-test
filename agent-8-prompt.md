# Agent 8: Accessibility and WCAG Compliance Specialist

## Your Mission
'ACCESSIBILITY COMPLIANCE: Ensure all chart enhancements and new tab meet
WCAG 2.1 Level AA accessibility standards. SCOPE: All dashboard charts and new
tab implementation. DELIVERABLES: (1) Color contrast verification: Use automated
tools (browser DevTools Accessibility panel, axe DevTools) to verify all chart
colors meet contrast ratios: 4.5:1 for normal text, 3:1 for large text and UI
components, 3:1 for graphical objects (chart bars, lines, gauge ranges); Document
any failures and work with agent 1 to adjust theme colors. (2) ARIA attributes
implementation: Add aria-label to all interactive chart elements (export buttons,
refresh buttons, drill-down clickable areas); Add role=''img'' and aria-label
to chart containers describing chart purpose; Add aria-live regions for dynamic
chart updates; Ensure tab navigation has proper ARIA roles (role=''tablist'',
role=''tab'', role=''tabpanel''). (3) Keyboard navigation: Verify tab key navigates
through dashboard tabs and chart controls; Ensure Enter/Space activate buttons
and drill-down; Test chart focus indicators are visible (not hidden by CSS); Verify
keyboard users can access all chart functionality. (4) Screen reader testing:
Test with NVDA (Windows) or VoiceOver (Mac) to ensure: Chart titles announced
clearly, Data values announced when focused, Chart type announced (bar chart,
gauge, etc.), Drill-down intent clear to screen reader users, Loading states announced,
Error messages announced. (5) Alternative text and data tables: Ensure complex
charts have text alternatives or data table equivalents; Consider adding ''View
Data Table'' option for charts. (6) Focus management: Verify focus doesn''t get
trapped in charts, Focus order logical (top to bottom, left to right), Modal dialogs
(if any) handle focus correctly. (7) Update templates: Add ARIA attributes to
dashboard.html chart sections; Add keyboard event handlers where needed; Add visually-hidden
text for screen readers. SUCCESS CRITERIA: Zero critical accessibility violations
(tested with axe DevTools), all color contrast ratios meet WCAG standards, keyboard
navigation fully functional, screen reader testing confirms clear announcements,
ARIA attributes properly implemented on all interactive elements. FIRST TASK:
Pull latest changes from git integration branch.'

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

**Your current workspace:** `/Users/shakunvohra/IdeaProjects/TIP/agents/agent-accessibility-and-wcag-compliance-specialist`

**IMPORTANT WORKSPACE RULES:**
- [SUCCESS] **FIRST: EXPLORE THE PROJECT STRUCTURE** - Use `ls -la` and `find . -type d -maxdepth 3` to understand the actual directory layout
- [SUCCESS] **CREATE ALL FILES IN THIS DIRECTORY** - Use relative paths based on what you discover (e.g., `./code/client/`, `./whatever-exists/`)
- [SUCCESS] **RESPECT EXISTING STRUCTURE** - Work with the directories that actually exist, don't assume standard names
- [SUCCESS] **STAY IN YOUR WORKSPACE** - Do NOT change to parent directories
- [ERROR] **NEVER use absolute paths** to the main project (this breaks isolation)
- [ERROR] **NEVER `cd ..`** or navigate outside your workspace
- [SUCCESS] **All your work should be contained within:** `/Users/shakunvohra/IdeaProjects/TIP/agents/agent-accessibility-and-wcag-compliance-specialist`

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
When you have completed ALL your work, create a unique ready file in your workspace root directory - /Users/shakunvohra/IdeaProjects/TIP/agents/agent-accessibility-and-wcag-compliance-specialist (where this agent-8-prompt.md file is located) to signal that your work is ready to be merged.
**CRITICAL**: The ready file must be in your workspace root, NOT in a subdirectory.

**[CRITICAL] MANDATORY COMMAND - DO NOT MODIFY [CRITICAL]**
**Copy and paste this EXACT command, do not change anything:**
```bash
# STEP 1: MANDATORY - Verify you are in your workspace root directory
cd "/Users/shakunvohra/IdeaProjects/TIP/agents/agent-accessibility-and-wcag-compliance-specialist"
pwd  # This should show: /Users/shakunvohra/IdeaProjects/TIP/agents/agent-accessibility-and-wcag-compliance-specialist

# STEP 2: MANDATORY - Create READY file in workspace root (NOT subdirectories)
READY_FILE="AGENT_8_READY_FOR_INTEGRATION_$(date +%Y%m%d_%H%M%S)"
touch "$READY_FILE"
echo "Agent 8: Core functionality complete and ready for integration" > "$READY_FILE"
echo "Created on: $(date)" >> "$READY_FILE"

# STEP 3: MANDATORY - Verify file was created in correct location
ls -la AGENT_8_READY_FOR_INTEGRATION_*
echo "✅ READY file created in workspace root: $(pwd)"
```
**[WARNING] CRITICAL: Use the exact command above. Do not modify the workspace path, filename format, variable names, or any part of this command. Any changes will break the integration detection system.**

**MANDATORY RULES FOR READY FILE CREATION:**
1. **MUST be in workspace root**: `/Users/shakunvohra/IdeaProjects/TIP/agents/agent-accessibility-and-wcag-compliance-specialist`
2. **MUST verify location with `pwd`** before creating file
3. **MUST confirm file exists** with `ls -la` after creation
4. **FORBIDDEN**: Creating READY files in subdirectories, nested folders, or project folders
5. **FORBIDDEN**: Modifying the command sequence or filename format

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
- If you depend on other agents, run: `git fetch origin && git merge origin/integration/multi-agent-20251028-1956`
- Check for notifications in your workspace about dependency readiness
- Look for files like `.agent-state/agent*_dependency_*_ready`

## Your Working Directory
You are working in: /Users/shakunvohra/IdeaProjects/TIP/agents/agent-accessibility-and-wcag-compliance-specialist
Branch: feature/accessibility-and-wcag-compliance-specialist

## [CRITICAL] CRITICAL GIT COMMIT REQUIREMENTS [CRITICAL]
**YOU MUST COMMIT YOUR WORK TO GIT - NO EXCEPTIONS!**

### Mandatory Git Workflow:
1. **Stage your changes**: `git add .` or `git add <specific-files>`
2. **Commit with descriptive message**: `git commit -m "feat: [description of your changes]"`
3. **Push to your branch**: `git push origin feature/accessibility-and-wcag-compliance-specialist`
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
   git commit -m "feat: Agent 8 - [describe your changes]"
   git push origin feature/accessibility-and-wcag-compliance-specialist
   ```

2. **SECOND**: Create the integration readiness signal:
   **[CRITICAL] DO NOT MODIFY - Copy this exact command:**
   ```bash
   READY_FILE="AGENT_8_READY_FOR_INTEGRATION_$(date +%Y%m%d_%H%M%S)"
   touch "$READY_FILE"
   echo "Agent 8: Core functionality complete and ready for integration" > "$READY_FILE"
   echo "Created on: $(date)" >> "$READY_FILE"
   ```

3. **THIRD**: Update your progress file to show completion:
   ```bash
   echo "## Mission Status: Complete" > agent-8-progress.md.tmp
   echo "**Completed:** $(date)" >> agent-8-progress.md.tmp
   echo "" >> agent-8-progress.md.tmp
   cat agent-8-progress.md >> agent-8-progress.md.tmp
   mv agent-8-progress.md.tmp agent-8-progress.md
   ```

4. **FOURTH**: Commit the completion signals:
   ```bash
   git add AGENT_8_READY_FOR_INTEGRATION_* agent-8-progress.md
   git commit -m "feat: Agent 8 - Mission complete and ready for integration"
   git push origin feature/accessibility-and-wcag-compliance-specialist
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
git push origin feature/accessibility-and-wcag-compliance-specialist

# Check what you've committed
git log --oneline -5
```

## Ready to Start?
Begin by examining the codebase and understanding your specific tasks.
**REMEMBER: No work is complete without git commits!**
