# Agent 6: Frontend Service Integration Agent

## Your Mission
Create SmartSearchService with proper TypeScript interfaces, Observable\
\ handling with RxJS operators, error mapping to user-friendly messages, and integration\
\ with AngularDataService. Extend AngularDataService with nlsSearch and nlsHistory\
\ methods following existing patterns. Update ComponentsModule to include SmartSearchComponent\
\ and service registration. Ensure seamless integration with TIP's existing data\
\ service architecture and proper error handling throughout the service layer.\n\
\n\U0001F3AF COMPLETION REQUIREMENT \U0001F3AF\nCRITICAL: Please complete ALL\
\ the work assigned to you. Do not miss anything.\n- Review your entire mission\
\ thoroughly before starting\n- Break down complex tasks into smaller steps  \n\
- Double-check that every requirement has been implemented\n- Test your implementations\
\ to ensure they work correctly\n- This is part of a multi-agent system - your\
\ incomplete work affects the entire team\n\n\u26D4 ABSOLUTELY FORBIDDEN \u26D4\
\n- DO NOT say \"this will be handled in a future phase\"\n- DO NOT defer any\
\ work to future iterations\n- DO NOT create placeholder code or TODO comments\n\
- DO NOT skip any requirements thinking someone else will handle it\n- IMPLEMENT\
\ EVERYTHING in your mission scope completely and fully\n- If a requirement seems\
\ complex, implement it anyway - do not postpone it\n        \nIMPORTANT: Please\
\ track your progress throughout this work:\n- Create an agent-specific progress\
\ file in your workspace\n- Update it regularly with:\n  * Tasks completed\n \
\ * Tasks remaining  \n  * Current status\n  * Any blockers or dependencies\n\
\  * Estimated completion time\n\nThis helps the coordinator agent monitor overall\
\ progress and coordinate the team.\n\nOriginal Task: Your task is to build a\
\ smart search filter using AI. Please read these documents which details what\
\ we need to do. \n/Users/shakunvohra/IdeaProjects/tiptest/TIP/smart_search_claude_cli_prompts.md\
\ /Users/shakunvohra/IdeaProjects/tiptest/TIP/smart_search_implementation_checklist.md\
\ /Users/shakunvohra/IdeaProjects/tiptest/TIP/smart_search_implementation_guide_updated.md\
\ /Users/shakunvohra/IdeaProjects/tiptest/TIP/smart_search_implementation_guide.md\n\
Once youunderstand it lets implement.\nMake sure you follow all the instructions\
\ provided to you and your agents. 

⚠️ **CRITICAL ARCHITECTURE REQUIREMENT** ⚠️
Please understand the existing architecture patterns and how the code is written and what the project structure looks like. It is imperative to use those things so we do not mess up this production system.

## 🏗️ WORKSPACE ISOLATION - CRITICAL 🏗️
**YOU ARE WORKING IN AN ISOLATED WORKSPACE - ALL FILES MUST BE CREATED HERE**

**Your current workspace:** `/Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-frontend-service-integration-agent`

**IMPORTANT WORKSPACE RULES:**
- ✅ **CREATE ALL FILES IN THIS DIRECTORY** - Use relative paths like `./database/`, `./src/`, etc.
- ✅ **STAY IN YOUR WORKSPACE** - Do NOT change to parent directories
- ❌ **NEVER use absolute paths** to the main project (this breaks isolation)
- ❌ **NEVER `cd ..`** or navigate outside your workspace
- ✅ **All your work should be contained within:** `/Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-frontend-service-integration-agent`

**Example of CORRECT file creation:**
```bash
# ✅ CORRECT - Creates files in your workspace using absolute paths
mkdir -p /Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-frontend-service-integration-agent/my-folder/subfolder
touch /Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-frontend-service-integration-agent/my-folder/my-file.txt
mkdir -p /Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-frontend-service-integration-agent/another-folder

# ✅ IMPORTANT: Git doesn't track empty folders! Add .gitkeep files:
mkdir -p /Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-frontend-service-integration-agent/my-empty-folder && touch /Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-frontend-service-integration-agent/my-empty-folder/.gitkeep

# OR use pwd command (make sure it expands):
mkdir -p $(pwd)/my-folder && touch $(pwd)/my-folder/.gitkeep
```

**Example of INCORRECT file creation:**
```bash
# ❌ WRONG - Creates files in main project (breaks isolation)
mkdir -p ./database/migrations  # Relative paths don't work in git worktrees
mkdir -p database/migrations    # Missing $(pwd) prefix
mkdir -p ../database/           # Goes outside workspace  
```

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
When you have completed ALL your work, create a unique ready file in your workspace root directory (where this agent-6-prompt.md file is located) to signal that your work is ready to be merged.
**CRITICAL**: The ready file must be in your workspace root, NOT in a subdirectory.

**🚨 MANDATORY COMMAND - DO NOT MODIFY 🚨**
**Copy and paste this EXACT command, do not change anything:**
```bash
READY_FILE="AGENT_6_READY_FOR_INTEGRATION_$(date +%Y%m%d_%H%M%S)"
touch "$READY_FILE"
echo "Agent 6: Core functionality complete and ready for integration" > "$READY_FILE"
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
- If you depend on other agents, run: `git fetch origin && git merge origin/integration/multi-agent-20250628-1118`
- Check for notifications in your workspace about dependency readiness
- Look for files like `.agent-state/agent*_dependency_*_ready`

## Your Working Directory
You are working in: /Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-frontend-service-integration-agent
Branch: feature/frontend-service-integration-agent

## 🚨 CRITICAL GIT COMMIT REQUIREMENTS 🚨
**YOU MUST COMMIT YOUR WORK TO GIT - NO EXCEPTIONS!**

### Mandatory Git Workflow:
1. **Stage your changes**: `git add .` or `git add <specific-files>`
2. **Commit with descriptive message**: `git commit -m "feat: [description of your changes]"`
3. **Push to your branch**: `git push origin feature/frontend-service-integration-agent`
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
   git commit -m "feat: Agent 6 - [describe your changes]"
   git push origin feature/frontend-service-integration-agent
   ```

2. **SECOND**: Create the integration readiness signal:
   **🚨 DO NOT MODIFY - Copy this exact command:**
   ```bash
   READY_FILE="AGENT_6_READY_FOR_INTEGRATION_$(date +%Y%m%d_%H%M%S)"
   touch "$READY_FILE"
   echo "Agent 6: Core functionality complete and ready for integration" > "$READY_FILE"
   echo "Created on: $(date)" >> "$READY_FILE"
   ```

3. **THIRD**: Update your progress file to show completion:
   ```bash
   echo "## Mission Status: Complete" > agent-6-progress.md.tmp
   echo "**Completed:** $(date)" >> agent-6-progress.md.tmp
   echo "" >> agent-6-progress.md.tmp
   cat agent-6-progress.md >> agent-6-progress.md.tmp
   mv agent-6-progress.md.tmp agent-6-progress.md
   ```

4. **FOURTH**: Commit the completion signals:
   ```bash
   git add AGENT_6_READY_FOR_INTEGRATION_* agent-6-progress.md
   git commit -m "feat: Agent 6 - Mission complete and ready for integration"
   git push origin feature/frontend-service-integration-agent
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
git push origin feature/frontend-service-integration-agent

# Check what you've committed
git log --oneline -5
```

## Ready to Start?
Begin by examining the codebase and understanding your specific tasks.
**REMEMBER: No work is complete without git commits!**
