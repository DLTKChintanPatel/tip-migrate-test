#!/bin/bash

# Module Migration Branch Setup Script
# Creates module-specific branches for Phase 2 migration

echo "Setting up module-specific migration branches..."

# Base branch for migration work
BASE_BRANCH="angular-20-upgrade"

# Check if base branch exists
if ! git branch -r | grep -q "origin/$BASE_BRANCH"; then
    echo "⚠️  Warning: $BASE_BRANCH branch not found on remote."
    echo "Creating local angular-20-upgrade branch from current branch"
    git checkout -b $BASE_BRANCH
else
    echo "✅ Base branch $BASE_BRANCH found"
    git checkout $BASE_BRANCH
    git pull origin $BASE_BRANCH
fi

# Priority 1 Modules (Critical Business Operations)
echo "Creating Priority 1 module branches..."
modules_p1=("nonconformance" "correctiveAction")

for module in "${modules_p1[@]}"; do
    branch_name="migrate-$module"
    echo "Creating branch: $branch_name"
    git checkout $BASE_BRANCH
    git checkout -b $branch_name
    # Create branch on remote
    git push -u origin $branch_name || echo "Branch $branch_name already exists on remote"
done

# Priority 2 Modules (Supporting Operations)
echo "Creating Priority 2 module branches..."
modules_p2=("documentManagement" "changeManagement" "complaintHandling")

for module in "${modules_p2[@]}"; do
    branch_name="migrate-$module"
    echo "Creating branch: $branch_name"
    git checkout $BASE_BRANCH
    git checkout -b $branch_name
    git push -u origin $branch_name || echo "Branch $branch_name already exists on remote"
done

# Priority 3 Modules (Operational)
echo "Creating Priority 3 module branches..."
modules_p3=("shopFloorExecution" "ipInspect" "supplierManagement")

for module in "${modules_p3[@]}"; do
    branch_name="migrate-$module"
    echo "Creating branch: $branch_name"
    git checkout $BASE_BRANCH
    git checkout -b $branch_name
    git push -u origin $branch_name || echo "Branch $branch_name already exists on remote"
done

# Priority 4 Modules (Administrative)
echo "Creating Priority 4 module branches..."
modules_p4=("trainingManagement" "codeMaintenance")

for module in "${modules_p4[@]}"; do
    branch_name="migrate-$module"
    echo "Creating branch: $branch_name"
    git checkout $BASE_BRANCH
    git checkout -b $branch_name
    git push -u origin $branch_name || echo "Branch $branch_name already exists on remote"
done

# Return to base branch
git checkout $BASE_BRANCH

echo "✅ Module branch setup complete!"
echo ""
echo "Created branches:"
echo "Priority 1: migrate-nonconformance, migrate-correctiveAction"
echo "Priority 2: migrate-documentManagement, migrate-changeManagement, migrate-complaintHandling"
echo "Priority 3: migrate-shopFloorExecution, migrate-ipInspect, migrate-supplierManagement"  
echo "Priority 4: migrate-trainingManagement, migrate-codeMaintenance"
echo ""
echo "Use 'git branch -r' to see all remote branches"
echo "Use 'git checkout migrate-[MODULE_NAME]' to start working on a specific module"