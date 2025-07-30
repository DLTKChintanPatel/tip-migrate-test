# Database Schema Enhancement Design for Optimistic Locking

## Overview
This document outlines the database schema enhancements to the G_LOCK_FILE table and related structures to support optimistic locking with version numbers and last modified timestamps. This will solve the concurrent user editing problem described in ticket 2224393.

## Problem Statement
Multiple users can simultaneously edit the same NC (Non-Conformance) record, resulting in lost updates when one user's changes overwrite another's. This occurs when:
1. User 1 opens and modifies an NC record
2. User 2 opens the same NC and makes changes
3. User 1 saves their changes 
4. User 2 saves, overwriting User 1's changes

## Solution: Optimistic Locking Enhancement

### Schema Changes to G_LOCK_FILE Table

#### New Columns to Add:

1. **VERSION_NUMBER**
   - Type: NUMBER(10,0) (Oracle) / BIGINT (SQL Server)
   - Default: 1
   - NOT NULL
   - Purpose: Track version for optimistic locking conflict detection
   - Auto-incremented on each update

2. **LAST_MODIFIED_DATE**
   - Type: TIMESTAMP (Oracle) / DATETIME2 (SQL Server)
   - Default: CURRENT_TIMESTAMP
   - NOT NULL
   - Purpose: Track when the record was last modified
   - Auto-updated on each change

3. **LAST_MODIFIED_BY**
   - Type: VARCHAR2(8 CHAR) (Oracle) / NVARCHAR(8) (SQL Server)
   - Purpose: Track who last modified the record
   - References the user who made the change

#### Enhanced Table Structure:

```sql
-- Current G_LOCK_FILE structure + new columns
G_LOCK_FILE (
  G_LOCK_FILE_PK       NUMBER(10,0) PRIMARY KEY,    -- Existing
  LOCK_SN              NUMBER(10,0),                -- Existing
  LOCK_BY              VARCHAR2(8 CHAR),            -- Existing
  LOCK_DATE            TIMESTAMP(7),                -- Existing
  MODULE_CODE          VARCHAR2(3 CHAR),            -- Existing
  RECORD_LOCKED        VARCHAR2(1 CHAR) NOT NULL,   -- Existing
  BUSINESS_UNIT        VARCHAR2(3 CHAR) NOT NULL,   -- Existing
  LOCKED_FOR_OFFLINE   VARCHAR2(1 CHAR) NOT NULL,   -- Existing
  LOCK_VALUE           VARCHAR2(50 CHAR),           -- Existing
  SESSION_ID           VARCHAR2(100 CHAR),          -- Existing (added 2020)
  
  -- NEW OPTIMISTIC LOCKING COLUMNS
  VERSION_NUMBER       NUMBER(10,0) DEFAULT 1 NOT NULL,
  LAST_MODIFIED_DATE   TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  LAST_MODIFIED_BY     VARCHAR2(8 CHAR)
);
```

### Database Triggers

#### Oracle Trigger for Version Management:
```sql
CREATE OR REPLACE TRIGGER G_LOCK_FILE_VERSION_TRG
  BEFORE UPDATE ON G_LOCK_FILE
  FOR EACH ROW
BEGIN
  -- Increment version number on update
  :NEW.VERSION_NUMBER := :OLD.VERSION_NUMBER + 1;
  -- Update last modified timestamp
  :NEW.LAST_MODIFIED_DATE := CURRENT_TIMESTAMP;
  -- Set last modified by if not explicitly set
  IF :NEW.LAST_MODIFIED_BY IS NULL THEN
    :NEW.LAST_MODIFIED_BY := :NEW.LOCK_BY;
  END IF;
END;
```

#### SQL Server Trigger for Version Management:
```sql
CREATE OR ALTER TRIGGER G_LOCK_FILE_VERSION_TRG
  ON G_LOCK_FILE
  AFTER UPDATE
AS
BEGIN
  SET NOCOUNT ON;
  
  UPDATE G_LOCK_FILE 
  SET 
    VERSION_NUMBER = VERSION_NUMBER + 1,
    LAST_MODIFIED_DATE = GETDATE(),
    LAST_MODIFIED_BY = COALESCE(i.LAST_MODIFIED_BY, i.LOCK_BY)
  FROM G_LOCK_FILE g
  INNER JOIN inserted i ON g.G_LOCK_FILE_PK = i.G_LOCK_FILE_PK;
END;
```

### Stored Procedures for Lock Conflict Detection

#### Oracle Stored Procedure:
```sql
CREATE OR REPLACE FUNCTION CHECK_LOCK_VERSION_CONFLICT(
  p_lock_pk IN NUMBER,
  p_expected_version IN NUMBER
) RETURN NUMBER
IS
  v_current_version NUMBER;
  v_count NUMBER := 0;
BEGIN
  -- Get current version
  SELECT VERSION_NUMBER INTO v_current_version
  FROM G_LOCK_FILE 
  WHERE G_LOCK_FILE_PK = p_lock_pk;
  
  -- Return 1 if conflict detected, 0 if no conflict
  IF v_current_version != p_expected_version THEN
    RETURN 1; -- Conflict detected
  ELSE
    RETURN 0; -- No conflict
  END IF;
  
EXCEPTION
  WHEN NO_DATA_FOUND THEN
    RETURN -1; -- Record not found
END;
```

#### SQL Server Stored Procedure:
```sql
CREATE OR ALTER FUNCTION dbo.CHECK_LOCK_VERSION_CONFLICT(
  @lock_pk BIGINT,
  @expected_version BIGINT
) RETURNS INT
AS
BEGIN
  DECLARE @current_version BIGINT;
  DECLARE @result INT;
  
  -- Get current version
  SELECT @current_version = VERSION_NUMBER
  FROM G_LOCK_FILE 
  WHERE G_LOCK_FILE_PK = @lock_pk;
  
  -- Return result
  IF @current_version IS NULL
    SET @result = -1; -- Record not found
  ELSE IF @current_version != @expected_version
    SET @result = 1;  -- Conflict detected
  ELSE
    SET @result = 0;  -- No conflict
  
  RETURN @result;
END;
```

### Updated Query Patterns

#### Before Update - Check Version:
```sql
-- Oracle & SQL Server compatible
SELECT VERSION_NUMBER, LAST_MODIFIED_DATE, LAST_MODIFIED_BY
FROM G_LOCK_FILE 
WHERE G_LOCK_FILE_PK = ?;
```

#### Update with Version Check:
```sql
-- Oracle & SQL Server compatible
UPDATE G_LOCK_FILE 
SET 
  LOCK_BY = ?,
  LOCK_DATE = ?,
  RECORD_LOCKED = ?,
  LAST_MODIFIED_BY = ?
WHERE G_LOCK_FILE_PK = ? 
  AND VERSION_NUMBER = ?;  -- Critical: Only update if version matches
```

### Implementation Strategy

1. **Phase 1**: Add new columns with backward compatibility
2. **Phase 2**: Update application code to use version checking
3. **Phase 3**: Implement triggers and stored procedures
4. **Phase 4**: Update existing queries to include version validation

### Backward Compatibility

- All new columns have default values
- Existing applications will continue to work
- New version checking is opt-in initially
- Gradual migration of modules to use optimistic locking

### Testing Strategy

1. **Unit Tests**: Test version increment logic
2. **Integration Tests**: Test concurrent access scenarios
3. **Performance Tests**: Ensure minimal impact on existing queries
4. **Regression Tests**: Verify existing functionality remains intact

## Benefits

1. **Prevents Lost Updates**: Version conflicts are detected before save
2. **User-Friendly**: Clear conflict notification with options to refresh/merge
3. **Audit Trail**: Track who made changes and when
4. **Scalable**: Works across multiple application servers
5. **Database Agnostic**: Compatible with both Oracle and SQL Server