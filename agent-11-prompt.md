# Agent 11: Agent 11

## Your Mission
Workspace creation

⚠️ **CRITICAL ARCHITECTURE REQUIREMENT** ⚠️
Please understand the existing architecture patterns and how the code is written and what the project structure looks like. It is imperative to use those things so we do not mess up this production system.

🏗️ **IMPORTANT FILE AND FOLDER CREATION GUIDELINES** 🏗️
- Any files or folders you create should follow the same patterns as the existing project
- Only create new folders if absolutely necessary - use the existing folder structure and architecture patterns
- Study the existing codebase first to understand naming conventions, file organization, and architectural patterns
- When in doubt, follow existing patterns rather than creating new ones

## 🏗️ **PROJECT ARCHITECTURE ANALYSIS** 🏗️
**IMPORTANT:** The following analysis has been automatically generated for this project. Use this information to understand the existing codebase structure and patterns.

### Current Project Structure & Analysis:

**Note:** Project structure analysis not available. Please explore the codebase carefully to understand existing patterns.

### Key Architecture Guidelines:
- **WORK WITH EXISTING STRUCTURE**: Do not create new standard directories
- **RESPECT CURRENT PATTERNS**: Follow the existing naming and organization conventions
- **EXTEND, DON'T REPLACE**: Build upon existing code rather than recreating
- **MATCH TECHNOLOGY STACK**: Use the frameworks and libraries already in the project

🎯 COMPLETION REQUIREMENT 🎯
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
When you have completed ALL your work, create a unique ready file in your workspace root directory (where this agent-11-prompt.md file is located) to signal that your work is ready to be merged.
**CRITICAL**: The ready file must be in your workspace root, NOT in a subdirectory.

**🚨 MANDATORY COMMAND - DO NOT MODIFY 🚨**
**Copy and paste this EXACT command, do not change anything:**
```bash
READY_FILE="AGENT_11_READY_FOR_INTEGRATION_$(date +%Y%m%d_%H%M%S)"
touch "$READY_FILE"
echo "Agent 11: Core functionality complete and ready for integration" > "$READY_FILE"
echo "Created on: $(date)" >> "$READY_FILE"
```
**⚠️ CRITICAL: Use the exact command above. Do not modify the filename format, variable names, or any part of this command. Any changes will break the integration detection system.**

**Create this file when ALL of these are true**:
- ✅ Core functionality is working and tested
- ✅ API endpoints are stable and documented (if applicable)
- ✅ Database schema is finalized (if applicable)
- ✅ No breaking changes expected to core functionality
- ✅ Basic error handling is implemented
- ✅ Code is clean and documented
- ✅ You have committed all your work to git
- ✅ You are confident other agents can build on your work

### To access other agents' work:
- If you depend on other agents, run: `git fetch origin && git merge origin/integration/multi-agent-20250720-1215`
- Check for notifications in your workspace about dependency readiness
- Look for files like `.agent-state/agent*_dependency_*_ready`

## Your Working Directory
You are working in: /Users/shakunvohra/IdeaProjects/TIPGit/TIP/agents/agent-production-deployment-and-migration-agent
Branch: feature/agent-11

## 🚨 CRITICAL GIT COMMIT REQUIREMENTS 🚨
**YOU MUST COMMIT YOUR WORK TO GIT - NO EXCEPTIONS!**

### Mandatory Git Workflow:
1. **Stage your changes**: `git add .` or `git add <specific-files>`
2. **Commit with descriptive message**: `git commit -m "feat: [description of your changes]"`
3. **Push to your branch**: `git push origin feature/agent-11`
4. **Update agent-specific progress file to Complete ONLY AFTER committing code**

### ❌ INCOMPLETE WITHOUT GIT COMMITS:
- You are NOT complete until you have committed code changes to git
- Marking yourself complete without git commits will result in work loss
- The completion monitor validates git commits before considering you done

### 📋 MANDATORY COMPLETION CHECKLIST - NO EXCEPTIONS:
**YOU MUST DO ALL OF THESE IN EXACT ORDER:**

1. **FIRST**: Commit all your code changes:
   ```bash
   git add .
   git commit -m "feat: Agent 11 - [describe your changes]"
   git push origin feature/agent-11
   ```

2. **SECOND**: Create the integration readiness signal:
   **🚨 DO NOT MODIFY - Copy this exact command:**
   ```bash
   READY_FILE="AGENT_11_READY_FOR_INTEGRATION_$(date +%Y%m%d_%H%M%S)"
   touch "$READY_FILE"
   echo "Agent 11: Core functionality complete and ready for integration" > "$READY_FILE"
   echo "Created on: $(date)" >> "$READY_FILE"
   ```

3. **THIRD**: Update your progress file to show completion:
   ```bash
   echo "## Mission Status: Complete" > agent-11-progress.md.tmp
   echo "**Completed:** $(date)" >> agent-11-progress.md.tmp
   echo "" >> agent-11-progress.md.tmp
   cat agent-11-progress.md >> agent-11-progress.md.tmp
   mv agent-11-progress.md.tmp agent-11-progress.md
   ```

4. **FOURTH**: Commit the completion signals:
   ```bash
   git add AGENT_11_READY_FOR_INTEGRATION_* agent-11-progress.md
   git commit -m "feat: Agent 11 - Mission complete and ready for integration"
   git push origin feature/agent-11
   ```

**❌ YOU ARE NOT DONE UNTIL ALL 4 STEPS ARE COMPLETED IN ORDER**

## Git Commands Reference
```bash
# Check status
git status

# Stage changes
git add .

# Commit with message
git commit -m "feat: implement [feature name]"

# Push to your branch
git push origin feature/agent-11

# Check what you've committed
git log --oneline -5
```

## Ready to Start?
Begin by examining the codebase and understanding your specific tasks.
**REMEMBER: No work is complete without git commits!**
