-- Smart Search Integration Enhancements
-- SQL Server migration script to enhance NLS tables for optimal Smart Search integration
-- 
-- This script adds enhancements to the existing NLS schema to ensure
-- optimal performance and functionality for the Smart Search feature.

-- ============================================================================
-- 1. ADD SMART SEARCH SPECIFIC INDEXES
-- ============================================================================

PRINT 'Applying Smart Search integration enhancements...';

-- Additional index for faster user-specific history lookups with module filtering
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'idx_nls_history_user_module_date')
BEGIN
    CREATE INDEX idx_nls_history_user_module_date 
    ON nls_history(user_id, module_type, log_date DESC)
    INCLUDE (question, query_params, ai_model);
    
    PRINT '✓ Created composite index for user history queries';
END

-- Index for cost analysis and reporting
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'idx_nls_history_cost_analysis')
BEGIN
    CREATE INDEX idx_nls_history_cost_analysis 
    ON nls_history(log_date, ai_model, cost)
    WHERE cost IS NOT NULL;
    
    PRINT '✓ Created index for cost analysis queries';
END

-- Index for prompt management
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'idx_nls_prompts_management')
BEGIN
    CREATE INDEX idx_nls_prompts_management 
    ON nls_prompts(is_active, modified_at DESC)
    INCLUDE (module_type, created_by, modified_by);
    
    PRINT '✓ Created index for prompt management';
END

-- ============================================================================
-- 2. ADD SMART SEARCH SPECIFIC PROMPTS FOR ALL MODULES
-- ============================================================================

PRINT 'Adding Smart Search prompts for all supported modules...';

-- Insert prompts for each module if they don't exist
-- IP (In-Process Inspection) Module
IF NOT EXISTS (SELECT * FROM nls_prompts WHERE module_type = 'IP' AND is_active = 1)
BEGIN
    INSERT INTO nls_prompts (module_type, prompt_text, is_active, created_at, created_by) VALUES (
        'IP',
        'You are an AI assistant that translates natural language queries about in-process inspection (IP) records into structured query parameters for the TIP system.

### Available Query Fields:
- Record Number (ipNumber): Human-readable IP number
- Status (ipStatus): Status of the inspection (NEW, INP, CMP, APR, REJ)
- Part Number (ip_pn): Part number being inspected
- Operation Code (operationCode): Operation where inspection occurs
- Inspector (ipInspector): Person performing the inspection
- Date Created (ip_date_creat): Date when inspection was created
- Date Completed (ip_date_comp): Date when inspection was completed
- Work Order (workOrder): Associated work order
- Quantity Inspected (ipQtyInsp): Quantity inspected
- Pass/Fail Status (passFailStatus): Inspection result
- Setup (setupCode): Setup code for the inspection
- Criteria (criteriaCode): Inspection criteria code

### Response Format:
Return ONLY a JSON object containing the query parameters. For example:
{
  "ipStatus": "NEW",
  "ipInspector": "jsmith"
}

Current user ID: {{userId}}
Current business unit: {{businessUnit}}',
        1,
        GETDATE(),
        1
    );
    PRINT '✓ Added IP module prompt';
END

-- DM (Document Management) Module
IF NOT EXISTS (SELECT * FROM nls_prompts WHERE module_type = 'DM' AND is_active = 1)
BEGIN
    INSERT INTO nls_prompts (module_type, prompt_text, is_active, created_at, created_by) VALUES (
        'DM',
        'You are an AI assistant that translates natural language queries about document management (DM) records into structured query parameters for the TIP system.

### Available Query Fields:
- Document Number (dmNumber): Document identifier
- Status (dmStatus): Document status (DRAFT, REVIEW, APPROVED, OBSOLETE)
- Title (dmTitle): Document title
- Author (dmAuthor): Document author
- Document Type (dmType): Type of document
- Created Date (dm_date_creat): Creation date
- Modified Date (dm_date_mod): Last modification date
- Approved Date (dm_date_appr): Approval date
- Version (dmVersion): Document version
- Category (dmCategory): Document category

### Response Format:
Return ONLY a JSON object containing the query parameters. For example:
{
  "dmStatus": "APPROVED",
  "dmAuthor": "jsmith"
}

Current user ID: {{userId}}
Current business unit: {{businessUnit}}',
        1,
        GETDATE(),
        1
    );
    PRINT '✓ Added DM module prompt';
END

-- CA (Corrective Action) Module
IF NOT EXISTS (SELECT * FROM nls_prompts WHERE module_type = 'CA' AND is_active = 1)
BEGIN
    INSERT INTO nls_prompts (module_type, prompt_text, is_active, created_at, created_by) VALUES (
        'CA',
        'You are an AI assistant that translates natural language queries about corrective action (CA) records into structured query parameters for the TIP system.

### Available Query Fields:
- CA Number (caNumber): Corrective action number
- Status (caStatus): Status (NEW, INP, CMP, CLS, APR)
- Priority (caPriority): Priority level (HIGH, MEDIUM, LOW)
- Type (caType): Type of corrective action
- Root Cause (caRootCause): Root cause description
- Assigned To (caAssignedTo): Person responsible
- Created Date (ca_date_creat): Creation date
- Due Date (caDueDate): Due date for completion
- Completed Date (ca_date_comp): Completion date
- Source (caSource): Source that triggered the CA

### Response Format:
Return ONLY a JSON object containing the query parameters. For example:
{
  "caStatus": "NEW",
  "caPriority": "HIGH"
}

Current user ID: {{userId}}
Current business unit: {{businessUnit}}',
        1,
        GETDATE(),
        1
    );
    PRINT '✓ Added CA module prompt';
END

-- AM (Audit Management) Module
IF NOT EXISTS (SELECT * FROM nls_prompts WHERE module_type = 'AM' AND is_active = 1)
BEGIN
    INSERT INTO nls_prompts (module_type, prompt_text, is_active, created_at, created_by) VALUES (
        'AM',
        'You are an AI assistant that translates natural language queries about audit management (AM) records into structured query parameters for the TIP system.

### Available Query Fields:
- Audit Number (amNumber): Audit identifier
- Status (amStatus): Audit status (PLANNED, INP, CMP, RPT)
- Type (amType): Type of audit
- Auditor (amAuditor): Lead auditor
- Auditee (amAuditee): Person/area being audited
- Scheduled Date (am_date_sched): Scheduled audit date
- Start Date (am_date_start): Actual start date
- End Date (am_date_end): Completion date
- Scope (amScope): Audit scope
- Findings Count (findingsCount): Number of findings

### Response Format:
Return ONLY a JSON object containing the query parameters. For example:
{
  "amStatus": "CMP",
  "amAuditor": "jsmith"
}

Current user ID: {{userId}}
Current business unit: {{businessUnit}}',
        1,
        GETDATE(),
        1
    );
    PRINT '✓ Added AM module prompt';
END

-- ============================================================================
-- 3. ADD SMART SEARCH SPECIFIC SETTINGS
-- ============================================================================

PRINT 'Adding Smart Search specific settings...';

-- Smart Search specific settings
INSERT INTO nls_settings (name, value, description, modified_at, modified_by) 
SELECT 'smartsearch.enabled', 'true', 'Enable Smart Search functionality', GETDATE(), 1
WHERE NOT EXISTS (SELECT * FROM nls_settings WHERE name = 'smartsearch.enabled');

INSERT INTO nls_settings (name, value, description, modified_at, modified_by) 
SELECT 'smartsearch.max_results', '100', 'Maximum number of results returned by Smart Search', GETDATE(), 1
WHERE NOT EXISTS (SELECT * FROM nls_settings WHERE name = 'smartsearch.max_results');

INSERT INTO nls_settings (name, value, description, modified_at, modified_by) 
SELECT 'smartsearch.cache_ttl_minutes', '30', 'Smart Search cache time-to-live in minutes', GETDATE(), 1
WHERE NOT EXISTS (SELECT * FROM nls_settings WHERE name = 'smartsearch.cache_ttl_minutes');

INSERT INTO nls_settings (name, value, description, modified_at, modified_by) 
SELECT 'smartsearch.example_queries_limit', '5', 'Maximum number of example queries to display', GETDATE(), 1
WHERE NOT EXISTS (SELECT * FROM nls_settings WHERE name = 'smartsearch.example_queries_limit');

PRINT '✓ Added Smart Search specific settings';

-- ============================================================================
-- 4. CREATE SMART SEARCH MONITORING VIEWS
-- ============================================================================

PRINT 'Creating Smart Search monitoring views...';

-- View for Smart Search usage statistics
IF NOT EXISTS (SELECT * FROM sys.views WHERE name = 'v_smart_search_usage_stats')
BEGIN
    EXEC('CREATE VIEW v_smart_search_usage_stats AS
    SELECT 
        module_type,
        COUNT(*) as total_queries,
        COUNT(DISTINCT user_id) as unique_users,
        AVG(CAST(prompt_tokens AS FLOAT)) as avg_prompt_tokens,
        AVG(CAST(completion_tokens AS FLOAT)) as avg_completion_tokens,
        SUM(ISNULL(cost, 0)) as total_cost,
        MIN(log_date) as first_query_date,
        MAX(log_date) as last_query_date
    FROM nls_history 
    WHERE log_date >= DATEADD(day, -30, GETDATE())
    GROUP BY module_type');
    
    PRINT '✓ Created Smart Search usage statistics view';
END

-- View for recent Smart Search activity
IF NOT EXISTS (SELECT * FROM sys.views WHERE name = 'v_smart_search_recent_activity')
BEGIN
    EXEC('CREATE VIEW v_smart_search_recent_activity AS
    SELECT TOP 1000
        h.history_id,
        h.user_id,
        h.module_type,
        h.question,
        h.log_date,
        h.ai_model,
        h.prompt_tokens,
        h.completion_tokens,
        h.cost,
        CASE 
            WHEN h.query_params IS NOT NULL THEN ''Success''
            ELSE ''Failed''
        END as status
    FROM nls_history h
    WHERE h.log_date >= DATEADD(day, -7, GETDATE())
    ORDER BY h.log_date DESC');
    
    PRINT '✓ Created Smart Search recent activity view';
END

-- ============================================================================
-- 5. ADD PERFORMANCE OPTIMIZATION
-- ============================================================================

PRINT 'Applying performance optimizations...';

-- Update statistics on NLS tables
UPDATE STATISTICS nls_history;
UPDATE STATISTICS nls_prompts;
UPDATE STATISTICS nls_settings;

PRINT '✓ Updated table statistics for optimal query performance';

-- ============================================================================
-- 6. VALIDATION AND SUMMARY
-- ============================================================================

PRINT '';
PRINT 'Smart Search Integration Enhancement Summary';
PRINT '==========================================';

-- Count new indexes added
DECLARE @index_count INT;
SELECT @index_count = COUNT(*)
FROM sys.indexes i
INNER JOIN sys.tables t ON i.object_id = t.object_id
WHERE t.name IN ('nls_prompts', 'nls_history', 'nls_settings')
    AND i.name LIKE 'idx_nls_%';

PRINT 'Performance Enhancements:';
PRINT '- Total NLS indexes: ' + CAST(@index_count AS VARCHAR);

-- Count prompts available
DECLARE @prompt_count INT;
SELECT @prompt_count = COUNT(*)
FROM nls_prompts
WHERE is_active = 1;

PRINT '- Active module prompts: ' + CAST(@prompt_count AS VARCHAR);

-- Count settings
DECLARE @settings_count INT;
SELECT @settings_count = COUNT(*)
FROM nls_settings;

PRINT '- Configuration settings: ' + CAST(@settings_count AS VARCHAR);

-- Count views
DECLARE @view_count INT;
SELECT @view_count = COUNT(*)
FROM sys.views
WHERE name LIKE 'v_smart_search_%';

PRINT '- Monitoring views: ' + CAST(@view_count AS VARCHAR);

PRINT '';
PRINT '✅ Smart Search integration enhancements applied successfully';
PRINT '   Database is now optimized for Smart Search functionality';
PRINT '   All modules have appropriate prompts and configurations';
PRINT '   Performance monitoring views are available';
PRINT '';
PRINT 'Smart Search is ready for production use.';