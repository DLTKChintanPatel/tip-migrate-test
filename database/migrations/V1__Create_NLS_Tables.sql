-- Natural Language Search (NLS) Database Schema
-- SQL Server Migration Script for TIP Smart Search Feature
-- 
-- This script creates the database infrastructure needed for the Smart Search feature
-- including system prompts, query history, and configuration settings.

-- ============================================================================
-- 1. NLS_PROMPTS TABLE
-- Stores AI system prompts for different modules
-- ============================================================================

CREATE TABLE nls_prompts (
    prompt_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    module_type VARCHAR(10) NOT NULL,                     -- 'NC', 'IP', 'DM', etc.
    prompt_text NVARCHAR(MAX) NOT NULL,                   -- AI system prompt content
    is_active BIT DEFAULT 1 NOT NULL,                     -- Active flag for version control
    created_at DATETIME2 DEFAULT GETDATE() NOT NULL,     -- Creation timestamp
    created_by BIGINT,                                    -- User ID who created
    modified_at DATETIME2,                               -- Last modification timestamp
    modified_by BIGINT,                                  -- User ID who last modified
    
    -- Constraint to ensure valid module types
    CONSTRAINT ck_nls_prompts_module_type CHECK (
        module_type IN ('NC', 'IP', 'DM', 'CA', 'AM', 'CM', 'RM', 'SM', 'GT', 'TM', 'RI', 'WI', 'SPC', 'SFE', 'TC', 'CH', 'FAI')
    )
);

-- ============================================================================
-- 2. NLS_HISTORY TABLE  
-- Stores user query history, caching, and AI metrics
-- ============================================================================

CREATE TABLE nls_history (
    history_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    user_id BIGINT NOT NULL,                             -- User who made the query
    module_type VARCHAR(10) NOT NULL,                    -- Module being searched
    question NVARCHAR(MAX) NOT NULL,                     -- Original natural language query
    question_hash VARCHAR(64) NOT NULL,                  -- SHA256 hash for caching
    query_params NVARCHAR(MAX),                          -- Generated query parameters (JSON)
    log_date DATETIME2 DEFAULT GETDATE() NOT NULL,       -- Query timestamp
    ai_model VARCHAR(50),                                -- AI model used (e.g., 'gpt-35-turbo')
    prompt_tokens INT,                                   -- Number of prompt tokens used
    completion_tokens INT,                               -- Number of completion tokens used
    cost DECIMAL(10,4),                                  -- Cost in USD for the AI request
    
    -- Constraint to ensure valid module types
    CONSTRAINT ck_nls_history_module_type CHECK (
        module_type IN ('NC', 'IP', 'DM', 'CA', 'AM', 'CM', 'RM', 'SM', 'GT', 'TM', 'RI', 'WI', 'SPC', 'SFE', 'TC', 'CH', 'FAI')
    )
);

-- ============================================================================
-- 3. NLS_SETTINGS TABLE
-- Configuration settings for the NLS system
-- ============================================================================

CREATE TABLE nls_settings (
    setting_id BIGINT IDENTITY(1,1) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,                          -- Setting name (e.g., 'ai.max_tokens')
    value NVARCHAR(MAX) NOT NULL,                        -- Setting value
    module_type VARCHAR(10),                             -- NULL for global settings, specific module for module settings
    description NVARCHAR(500),                          -- Human-readable description
    modified_at DATETIME2 DEFAULT GETDATE() NOT NULL,    -- Last modification timestamp
    modified_by BIGINT,                                  -- User ID who last modified
    
    -- Unique constraint to prevent duplicate settings per module
    CONSTRAINT uq_nls_settings_name_module UNIQUE (name, module_type)
);

-- ============================================================================
-- 4. PERFORMANCE INDEXES
-- Optimized indexes for common query patterns
-- ============================================================================

-- Index for finding active prompts by module
CREATE INDEX idx_nls_prompts_module_active 
ON nls_prompts(module_type, is_active)
WHERE is_active = 1;

-- Index for user query history lookups
CREATE INDEX idx_nls_history_user_module 
ON nls_history(user_id, module_type);

-- Index for question hash lookups (caching)
CREATE INDEX idx_nls_history_hash 
ON nls_history(question_hash);

-- Index for date-based queries (recent history)
CREATE INDEX idx_nls_history_date 
ON nls_history(log_date DESC);

-- Index for settings lookups
CREATE INDEX idx_nls_settings_name 
ON nls_settings(name);

-- Index for module-specific settings
CREATE INDEX idx_nls_settings_module 
ON nls_settings(module_type);

-- ============================================================================
-- 5. DEFAULT DATA INSERTION
-- Insert initial system prompt for NC module and global settings
-- ============================================================================

-- Insert default NC system prompt
INSERT INTO nls_prompts (module_type, prompt_text, is_active, created_at, created_by) VALUES (
    'NC',
    'You are an AI assistant that translates natural language queries about nonconformance (NC) records into structured query parameters for the TIP system.

### Available Query Fields:
- NC Number (ncNumber): Human-readable NC number
- Status (ncStatus): Status of the NC (NEW, WCL, CLS, INP, APR, REJ)
- Type (ncType): Type code for the NC
- Part Number (nc_pn): Part number associated with the NC
- Summary (ncSummary): Description of the NC
- Date Created (nc_date_creat): Date when NC was created
- Date Closed (nc_date_cls): Date when NC was closed
- Assigned To (ncWhoResp): Person responsible for the NC
- Author/Inspector (ncInspector): Person who created the NC
- Priority (ncPriority): Priority rating (HIGH, MEDIUM, LOW)
- Supplier (ncSupplier): Supplier associated with the NC
- Site Code (siteCode): Site code for the NC
- Work Order (workOrder): Work order associated with the NC
- Operation Code (operationCode): Operation code associated with the NC
- Work Center (workCenter): Work center where the NC occurred
- Quantity NC (ncQtyNc): Quantity of nonconforming parts
- Lot Quantity (ncLotQty): Lot quantity
- Buyer (ncBuyer): Buyer associated with the NC
- Due Date (dueDate): Due date for the NC
- Next Escalation Date (nextEscDate): Date for next escalation
- Checked Status (checkedStatus): Physical accountability status
- Physical Accountability (physicalAccountability): Physical accountability flag
- Released By (releasedBy): Person who released the NC
- Checked In By (checkedInBy): Person who checked in the NC
- Checked Out By (checkedOutBy): Person who checked out the NC

### Search Options:
- Show Line Detail (showLine): Boolean to show line details
- Show Traceability (showTrace): Boolean to show traceability
- Limit to Level One (limitToLevelOne): Boolean to limit to level one

### Your Task:
1. Analyze the user''s natural language query about NC records
2. Extract search criteria from the query
3. Return a JSON object with the appropriate query parameters
4. Include any relevant search options (showLine, showTrace, limitToLevelOne)

### Response Format:
Return ONLY a JSON object containing the query parameters, without any explanation. For example:
{
  "ncStatus": "NEW",
  "ncPriority": "HIGH"
}

### Examples:

User: "Show me all high priority NCs created last week"
{
  "ncPriority": "HIGH",
  "nc_date_creat": {"operator": ">=", "value": "LAST_WEEK"}
}

User: "Find NCs assigned to jsmith with status NEW"
{
  "ncWhoResp": "jsmith",
  "ncStatus": "NEW"
}

User: "What NCs are there for part number A12345?"
{
  "nc_pn": "A12345"
}

User: "Show open NCs with due date in the next 3 days"
{
  "ncStatus": {"operator": "!=", "value": "CLS"},
  "dueDate": {"operator": "<=", "value": "TODAY+3"}
}

User: "Find all NCs with traceability information"
{
  "showTrace": true
}

Current user ID: {{userId}}
Current business unit: {{businessUnit}}',
    1,
    GETDATE(),
    1
);

-- Insert default global settings
INSERT INTO nls_settings (name, value, description, modified_at, modified_by) VALUES 
('ai.max_tokens', '1000', 'Maximum tokens for AI responses', GETDATE(), 1),
('ai.temperature', '0.7', 'AI response temperature setting (0.0-1.0)', GETDATE(), 1),
('ai.timeout_seconds', '30', 'Timeout for AI service calls in seconds', GETDATE(), 1),
('cache.enabled', 'true', 'Enable query result caching', GETDATE(), 1),
('cache.ttl_hours', '24', 'Cache time-to-live in hours', GETDATE(), 1),
('security.max_query_length', '500', 'Maximum natural language query length', GETDATE(), 1),
('security.enabled', 'true', 'Enable security validation for AI responses', GETDATE(), 1),
('audit.enabled', 'true', 'Enable audit logging for all NLS operations', GETDATE(), 1);

-- ============================================================================
-- 6. DATA VERIFICATION
-- Simple verification queries to ensure tables were created correctly
-- ============================================================================

-- Verify tables exist and have correct structure
SELECT 
    TABLE_NAME, 
    COLUMN_NAME, 
    DATA_TYPE, 
    IS_NULLABLE, 
    COLUMN_DEFAULT
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_NAME IN ('nls_prompts', 'nls_history', 'nls_settings')
ORDER BY TABLE_NAME, ORDINAL_POSITION;

-- Verify indexes were created
SELECT 
    i.name AS index_name,
    t.name AS table_name,
    c.name AS column_name
FROM sys.indexes i
INNER JOIN sys.index_columns ic ON i.object_id = ic.object_id AND i.index_id = ic.index_id
INNER JOIN sys.columns c ON ic.object_id = c.object_id AND ic.column_id = c.column_id
INNER JOIN sys.tables t ON i.object_id = t.object_id
WHERE t.name IN ('nls_prompts', 'nls_history', 'nls_settings')
    AND i.name LIKE 'idx_nls_%'
ORDER BY t.name, i.name;

-- Verify default data was inserted
SELECT 'nls_prompts' AS table_name, COUNT(*) AS record_count FROM nls_prompts
UNION ALL
SELECT 'nls_settings' AS table_name, COUNT(*) AS record_count FROM nls_settings;

PRINT 'NLS database schema creation completed successfully.';