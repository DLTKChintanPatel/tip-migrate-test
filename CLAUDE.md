# Azure DevOps/TFS Integration

### Authentication
- Base URL: `https://tfs.deltek.com/tfs/Deltek`
- Project: `TIP`
- Authentication uses the `AZURE_DEVOPS_PAT` environment variable

### WSL TFS Connectivity Issue
**IMPORTANT:** Due to corporate SSL/certificate filtering, WSL curl cannot connect to TFS servers. Use Windows curl instead:

bash
# Use Windows curl for all TFS API calls (replace WSL curl commands)
/mnt/c/Windows/System32/curl.exe -u ":$AZURE_DEVOPS_PAT" -H "Content-Type: application/json" "https://tfs.deltek.com/..."

### Common TFS Operations
- List work items: `/mnt/c/Windows/System32/curl.exe -u ":$AZURE_DEVOPS_PAT" -H "Content-Type: application/json" "https://tfs.deltek.com/tfs/Deltek/TIP/_apis/wit/wiql?api-version=6.0" -d '{"query": "SELECT [System.Id], [System.Title], [System.State] FROM WorkItems WHERE [System.TeamProject] = @project AND [System.WorkItemType] = \"Bug\" ORDER BY [System.Id] DESC"}'`
- View work item: `/mnt/c/Windows/System32/curl.exe -u ":$AZURE_DEVOPS_PAT" -H "Content-Type: application/json" "https://tfs.deltek.com/tfs/Deltek/TIP/_apis/wit/workitems/123?api-version=6.0"`
- List changesets: `/mnt/c/Windows/System32/curl.exe -u ":$AZURE_DEVOPS_PAT" -H "Content-Type: application/json" "https://tfs.deltek.com/tfs/Deltek/TIP/_apis/tfvc/changesets?api-version=6.0&$top=10"`
- View changeset: `/mnt/c/Windows/System32/curl.exe -u ":$AZURE_DEVOPS_PAT" -H "Content-Type: application/json" "https://tfs.deltek.com/tfs/Deltek/TIP/_apis/tfvc/changesets/123?api-version=6.0"`
- Get changeset changes: `/mnt/c/Windows/System32/curl.exe -u ":$AZURE_DEVOPS_PAT" -H "Content-Type: application/json" "https://tfs.deltek.com/tfs/Deltek/TIP/_apis/tfvc/changesets/123/changes?api-version=6.0"`
- List repositories: `/mnt/c/Windows/System32/curl.exe -u ":$AZURE_DEVOPS_PAT" -H "Content-Type: application/json" "https://tfs.deltek.com/tfs/Deltek/_apis/projects?api-version=6.0"`