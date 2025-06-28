# Instructions for Claude

This file contains instructions for Claude on how to use the available tools and integrations.

# SQL Query Execution with MCP

To execute SQL queries:

1. Use the MCP SQL integration:
   ```
   @sql execute_sql
   SELECT * FROM YourTable
   ```

2. If the above doesn't work, use the run_simple_sql.sh script directly:
   ```bash
   cd /Users/shakunvohra/IdeaProjects/TIPGit/TIP
   ./run_simple_sql.sh "YOUR SQL QUERY"
   ```

## SQL MCP Important Notes

- The SQL connection works correctly even if Claude shows "Connection failed" or "Connection closed" messages
- Use the simple_sql.py script via run_simple_sql.sh for the most reliable results
- Keep it simple and use the working scripts directly
- Do not try to implement complex MCP protocol handling from scratch
