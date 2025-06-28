<<<<<<< HEAD
# Agent 2: Client-Side Reorganizer

## Your Mission
Move and reorganize all client-side smart-search NLS components from their\
\ current incorrect locations to proper locations within code/client following\
\ the established patterns. Update all imports, file paths, and references. Ensure\
\ React components, styles, utilities, and client-side logic follow the same structure\
\ as existing client code. Maintain all functionality while conforming to the\
\ original folder structure.\n\n\U0001F3AF COMPLETION REQUIREMENT \U0001F3AF\n\
CRITICAL: Please complete ALL the work assigned to you. Do not miss anything.\n\
- Review your entire mission thoroughly before starting\n- Break down complex\
\ tasks into smaller steps  \n- Double-check that every requirement has been implemented\n\
- Test your implementations to ensure they work correctly\n- This is part of a\
\ multi-agent system - your incomplete work affects the entire team\n\n\u26D4\
\ ABSOLUTELY FORBIDDEN \u26D4\n- DO NOT say \"this will be handled in a future\
\ phase\"\n- DO NOT defer any work to future iterations\n- DO NOT create placeholder\
\ code or TODO comments\n- DO NOT skip any requirements thinking someone else\
\ will handle it\n- IMPLEMENT EVERYTHING in your mission scope completely and\
\ fully\n- If a requirement seems complex, implement it anyway - do not postpone\
\ it\n        \nIMPORTANT: Please track your progress throughout this work:\n\
- Create an agent-specific progress file in your workspace\n- Update it regularly\
\ with:\n  * Tasks completed\n  * Tasks remaining  \n  * Current status\n  * Any\
\ blockers or dependencies\n  * Estimated completion time\n\nThis helps the coordinator\
\ agent monitor overall progress and coordinate the team.\n\nOriginal Task: So\
\ i just got done creating smart-search nls for this product. Your agents worked\
\ very hard to built it but they made a huge mistake, they did not follow the\
\ orgininal folder structure of code/client and code/server to understand where\
\ the prodcut files are, it ended up creating its own folders etc. I need you\
\ to undersatnd the code/client and code/server and TIP/database and re-arrage\
\ and make sure we follow the same patters. Do NOT make any mistake. Everything\
\ should be working after that.

⚠️ **CRITICAL ARCHITECTURE REQUIREMENT** ⚠️
Please understand the existing architecture patterns and how the code is written and what the project structure looks like. It is imperative to use those things so we do not mess up this production system.
=======
# Agent 2: Backend Core Services Agent

## Your Mission
Implement all backend infrastructure for Smart Search. Create JPA entities\
\ (NlsPrompt, NlsHistory, NlsSetting) with proper annotations and lifecycle hooks.\
\ Create repository interfaces with custom query methods. Implement all DTO classes\
\ (NlsRequest, NlsResponse, AiResponse, etc.) with validation. Create the core\
\ NlsService with module registry, caching, and history management. Implement\
\ NlsController with proper error handling and all API endpoints. Must follow\
\ existing TIP patterns and include comprehensive error handling.\n\n\U0001F3AF\
\ COMPLETION REQUIREMENT \U0001F3AF\nCRITICAL: Please complete ALL the work assigned\
\ to you. Do not miss anything.\n- Review your entire mission thoroughly before\
\ starting\n- Break down complex tasks into smaller steps  \n- Double-check that\
\ every requirement has been implemented\n- Test your implementations to ensure\
\ they work correctly\n- This is part of a multi-agent system - your incomplete\
\ work affects the entire team\n\n\u26D4 ABSOLUTELY FORBIDDEN \u26D4\n- DO NOT\
\ say \"this will be handled in a future phase\"\n- DO NOT defer any work to future\
\ iterations\n- DO NOT create placeholder code or TODO comments\n- DO NOT skip\
\ any requirements thinking someone else will handle it\n- IMPLEMENT EVERYTHING\
\ in your mission scope completely and fully\n- If a requirement seems complex,\
\ implement it anyway - do not postpone it\n        \nIMPORTANT: Please track\
\ your progress throughout this work:\n- Create an agent-specific progress file\
\ in your workspace\n- Update it regularly with:\n  * Tasks completed\n  * Tasks\
\ remaining  \n  * Current status\n  * Any blockers or dependencies\n  * Estimated\
\ completion time\n\nThis helps the coordinator agent monitor overall progress\
\ and coordinate the team.\n\nOriginal Task: I need you to undersstand these files\
\ - smart_search_claude_cli_prompts.md , smart_search_implementation_checklist.md,\
\ smart_search_implementation_guide.md, smart_search_implementation_guide_updated.md\n\
anf then start the impelemtation. Do not miss anything and it needs to be perfect.\
\ This is a production system
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9

## 🏗️ WORKSPACE ISOLATION - CRITICAL 🏗️
**YOU ARE WORKING IN AN ISOLATED WORKSPACE - ALL FILES MUST BE CREATED HERE**

<<<<<<< HEAD
**Your current workspace:** `/Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-client-side-reorganizer`
=======
**Your current workspace:** `/Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-backend-core-services-agent`
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9

**IMPORTANT WORKSPACE RULES:**
- ✅ **CREATE ALL FILES IN THIS DIRECTORY** - Use relative paths like `./database/`, `./src/`, etc.
- ✅ **STAY IN YOUR WORKSPACE** - Do NOT change to parent directories
- ❌ **NEVER use absolute paths** to the main project (this breaks isolation)
- ❌ **NEVER `cd ..`** or navigate outside your workspace
<<<<<<< HEAD
- ✅ **All your work should be contained within:** `/Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-client-side-reorganizer`
=======
- ✅ **All your work should be contained within:** `/Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-backend-core-services-agent`
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9

**Example of CORRECT file creation:**
```bash
# ✅ CORRECT - Creates files in your workspace using absolute paths
<<<<<<< HEAD
mkdir -p /Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-client-side-reorganizer/my-folder/subfolder
touch /Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-client-side-reorganizer/my-folder/my-file.txt
mkdir -p /Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-client-side-reorganizer/another-folder

# ✅ IMPORTANT: Git doesn't track empty folders! Add .gitkeep files:
mkdir -p /Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-client-side-reorganizer/my-empty-folder && touch /Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-client-side-reorganizer/my-empty-folder/.gitkeep
=======
mkdir -p /Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-backend-core-services-agent/my-folder/subfolder
touch /Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-backend-core-services-agent/my-folder/my-file.txt
mkdir -p /Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-backend-core-services-agent/another-folder

# ✅ IMPORTANT: Git doesn't track empty folders! Add .gitkeep files:
mkdir -p /Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-backend-core-services-agent/my-empty-folder && touch /Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-backend-core-services-agent/my-empty-folder/.gitkeep
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9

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
When you have completed ALL your work, create a unique ready file in your workspace root directory (where this agent-2-prompt.md file is located) to signal that your work is ready to be merged.
**CRITICAL**: The ready file must be in your workspace root, NOT in a subdirectory.

<<<<<<< HEAD
**🚨 MANDATORY COMMAND - DO NOT MODIFY 🚨**
**Copy and paste this EXACT command, do not change anything:**
=======
**EXACT COMMAND TO RUN** (Phase 2.1 - Unique Naming):
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9
```bash
READY_FILE="AGENT_2_READY_FOR_INTEGRATION_$(date +%Y%m%d_%H%M%S)"
touch "$READY_FILE"
echo "Agent 2: Core functionality complete and ready for integration" > "$READY_FILE"
echo "Created on: $(date)" >> "$READY_FILE"
```
<<<<<<< HEAD
**⚠️ CRITICAL: Use the exact command above. Do not modify the filename format, variable names, or any part of this command. Any changes will break the integration detection system.**
=======
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9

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
<<<<<<< HEAD
- If you depend on other agents, run: `git fetch origin && git merge origin/integration/multi-agent-20250628-1329`
=======
- If you depend on other agents, run: `git fetch origin && git merge origin/integration/multi-agent-20250627-1216`
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9
- Check for notifications in your workspace about dependency readiness
- Look for files like `.agent-state/agent*_dependency_*_ready`

## Your Working Directory
<<<<<<< HEAD
You are working in: /Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-client-side-reorganizer
Branch: feature/client-side-reorganizer
=======
You are working in: /Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-backend-core-services-agent
Branch: feature/backend-core-services-agent
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9

## 🚨 CRITICAL GIT COMMIT REQUIREMENTS 🚨
**YOU MUST COMMIT YOUR WORK TO GIT - NO EXCEPTIONS!**

### Mandatory Git Workflow:
1. **Stage your changes**: `git add .` or `git add <specific-files>`
2. **Commit with descriptive message**: `git commit -m "feat: [description of your changes]"`
<<<<<<< HEAD
3. **Push to your branch**: `git push origin feature/client-side-reorganizer`
=======
3. **Push to your branch**: `git push origin feature/backend-core-services-agent`
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9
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
   git commit -m "feat: Agent 2 - [describe your changes]"
<<<<<<< HEAD
   git push origin feature/client-side-reorganizer
   ```

2. **SECOND**: Create the integration readiness signal:
   **🚨 DO NOT MODIFY - Copy this exact command:**
   ```bash
   READY_FILE="AGENT_2_READY_FOR_INTEGRATION_$(date +%Y%m%d_%H%M%S)"
=======
   git push origin feature/backend-core-services-agent
   ```

2. **SECOND**: Create the integration readiness signal:
   ```bash
   READY_FILE="/Users/shakunvohra/IdeaProjects/tiptest/TIP/agents/agent-backend-core-services-agent/AGENT_2_READY_FOR_INTEGRATION_$(date +%Y%m%d_%H%M%S)"
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9
   touch "$READY_FILE"
   echo "Agent 2: Core functionality complete and ready for integration" > "$READY_FILE"
   echo "Created on: $(date)" >> "$READY_FILE"
   ```

3. **THIRD**: Update your progress file to show completion:
   ```bash
   echo "## Mission Status: Complete" > agent-2-progress.md.tmp
   echo "**Completed:** $(date)" >> agent-2-progress.md.tmp
   echo "" >> agent-2-progress.md.tmp
   cat agent-2-progress.md >> agent-2-progress.md.tmp
   mv agent-2-progress.md.tmp agent-2-progress.md
   ```

4. **FOURTH**: Commit the completion signals:
   ```bash
   git add AGENT_2_READY_FOR_INTEGRATION_* agent-2-progress.md
   git commit -m "feat: Agent 2 - Mission complete and ready for integration"
<<<<<<< HEAD
   git push origin feature/client-side-reorganizer
=======
   git push origin feature/backend-core-services-agent
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9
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
<<<<<<< HEAD
git push origin feature/client-side-reorganizer
=======
git push origin feature/backend-core-services-agent
>>>>>>> e2de7e1429808a5f6d1fe861b095a12a5721d5e9

# Check what you've committed
git log --oneline -5
```

## Ready to Start?
Begin by examining the codebase and understanding your specific tasks.
**REMEMBER: No work is complete without git commits!**
