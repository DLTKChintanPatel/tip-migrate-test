# Query Update Examples for Optimistic Locking

## Overview
This document provides examples of how to update existing application queries to utilize the new optimistic locking columns in the G_LOCK_FILE table.

## Before and After Query Patterns

### 1. Reading Lock Information

#### Before (Original Query):
```sql
SELECT 
    G_LOCK_FILE_PK,
    LOCK_SN,
    LOCK_BY,
    LOCK_DATE,
    MODULE_CODE,
    RECORD_LOCKED,
    BUSINESS_UNIT,
    SESSION_ID
FROM G_LOCK_FILE 
WHERE LOCK_SN = ? 
  AND MODULE_CODE = ? 
  AND BUSINESS_UNIT = ?;
```

#### After (With Optimistic Locking):
```sql
SELECT 
    G_LOCK_FILE_PK,
    LOCK_SN,
    LOCK_BY,
    LOCK_DATE,
    MODULE_CODE,
    RECORD_LOCKED,
    BUSINESS_UNIT,
    SESSION_ID,
    -- NEW: Optimistic locking columns
    VERSION_NUMBER,
    LAST_MODIFIED_DATE,
    LAST_MODIFIED_BY
FROM G_LOCK_FILE 
WHERE LOCK_SN = ? 
  AND MODULE_CODE = ? 
  AND BUSINESS_UNIT = ?;
```

### 2. Creating a New Lock

#### Before (Original Query):
```sql
INSERT INTO G_LOCK_FILE (
    LOCK_SN,
    LOCK_BY,
    LOCK_DATE,
    MODULE_CODE,
    RECORD_LOCKED,
    BUSINESS_UNIT,
    SESSION_ID
) VALUES (?, ?, ?, ?, ?, ?, ?);
```

#### After (With Optimistic Locking):
```sql
INSERT INTO G_LOCK_FILE (
    LOCK_SN,
    LOCK_BY,
    LOCK_DATE,
    MODULE_CODE,
    RECORD_LOCKED,
    BUSINESS_UNIT,
    SESSION_ID,
    -- NEW: Optimistic locking columns (VERSION_NUMBER defaults to 1)
    LAST_MODIFIED_BY
) VALUES (?, ?, ?, ?, ?, ?, ?, ?);
```

### 3. Updating Lock Information (CRITICAL - Version Check Required)

#### Before (Original Query - UNSAFE):
```sql
UPDATE G_LOCK_FILE 
SET 
    LOCK_BY = ?,
    LOCK_DATE = ?,
    RECORD_LOCKED = ?,
    SESSION_ID = ?
WHERE G_LOCK_FILE_PK = ?;
```

#### After (With Optimistic Locking - SAFE):
```sql
UPDATE G_LOCK_FILE 
SET 
    LOCK_BY = ?,
    LOCK_DATE = ?,
    RECORD_LOCKED = ?,
    SESSION_ID = ?,
    LAST_MODIFIED_BY = ?
WHERE G_LOCK_FILE_PK = ? 
  AND VERSION_NUMBER = ?;  -- CRITICAL: Version check prevents conflicts

-- Check if update was successful
-- If @@ROWCOUNT (SQL Server) or SQL%ROWCOUNT (Oracle) = 0, 
-- then a version conflict occurred
```

### 4. Application-Level Conflict Detection

#### Java/Spring Example:
```java
// RecordLockingDAO.java enhancement
public boolean updateLockWithVersionCheck(GLockFile lockFile, long expectedVersion) {
    String sql = """
        UPDATE G_LOCK_FILE 
        SET LOCK_BY = ?, 
            LOCK_DATE = ?, 
            RECORD_LOCKED = ?,
            SESSION_ID = ?,
            LAST_MODIFIED_BY = ?
        WHERE G_LOCK_FILE_PK = ? 
          AND VERSION_NUMBER = ?
        """;
    
    int rowsUpdated = jdbcTemplate.update(sql,
        lockFile.getLockBy(),
        lockFile.getLockDate(),
        lockFile.getRecordLocked(),
        lockFile.getSessionId(),
        lockFile.getLastModifiedBy(),
        lockFile.getGLockFilePk(),
        expectedVersion
    );
    
    return rowsUpdated == 1; // true = success, false = conflict
}

public GLockFileVersionInfo getVersionInfo(long lockPk) {
    String sql = """
        SELECT VERSION_NUMBER, LAST_MODIFIED_DATE, LAST_MODIFIED_BY,
               LOCK_BY, SESSION_ID
        FROM G_LOCK_FILE 
        WHERE G_LOCK_FILE_PK = ?
        """;
    
    return jdbcTemplate.queryForObject(sql, 
        new GLockFileVersionInfoMapper(), lockPk);
}
```

#### C#/.NET Example:
```csharp
// RecordLockingService.cs enhancement
public async Task<bool> UpdateLockWithVersionCheckAsync(
    GLockFile lockFile, long expectedVersion)
{
    var sql = @"
        UPDATE G_LOCK_FILE 
        SET LOCK_BY = @LockBy, 
            LOCK_DATE = @LockDate, 
            RECORD_LOCKED = @RecordLocked,
            SESSION_ID = @SessionId,
            LAST_MODIFIED_BY = @LastModifiedBy
        WHERE G_LOCK_FILE_PK = @LockPk 
          AND VERSION_NUMBER = @ExpectedVersion";
    
    var parameters = new {
        LockBy = lockFile.LockBy,
        LockDate = lockFile.LockDate,
        RecordLocked = lockFile.RecordLocked,
        SessionId = lockFile.SessionId,
        LastModifiedBy = lockFile.LastModifiedBy,
        LockPk = lockFile.GLockFilePk,
        ExpectedVersion = expectedVersion
    };
    
    var rowsAffected = await connection.ExecuteAsync(sql, parameters);
    return rowsAffected == 1; // true = success, false = conflict
}
```

### 5. Using Stored Procedures for Complex Scenarios

#### Oracle Example:
```sql
-- Check for version conflict before attempting update
DECLARE
    v_conflict_result NUMBER;
    v_version_number NUMBER;
    v_last_modified_date TIMESTAMP;
    v_last_modified_by VARCHAR2(8);
    v_lock_by VARCHAR2(8);
    v_session_id VARCHAR2(100);
BEGIN
    -- Get current version info
    GET_LOCK_VERSION_INFO(
        p_lock_pk => :lock_pk,
        p_version_number => v_version_number,
        p_last_modified_date => v_last_modified_date,
        p_last_modified_by => v_last_modified_by,
        p_lock_by => v_lock_by,
        p_session_id => v_session_id
    );
    
    -- Check for conflict
    v_conflict_result := CHECK_LOCK_VERSION_CONFLICT(:lock_pk, :expected_version);
    
    IF v_conflict_result = 1 THEN
        -- Handle conflict - notify user
        :conflict_detected := 'Y';
        :current_version := v_version_number;
        :current_modified_by := v_last_modified_by;
        :current_modified_date := v_last_modified_date;
    ELSE
        -- Proceed with update
        :conflict_detected := 'N';
    END IF;
END;
```

#### SQL Server Example:
```sql
-- Use stored procedure for conflict resolution
DECLARE @result INT;
DECLARE @new_version BIGINT;
DECLARE @error_message NVARCHAR(500);

EXEC dbo.RESOLVE_LOCK_CONFLICT
    @lock_pk = @LockPk,
    @expected_version = @ExpectedVersion,
    @new_lock_by = @NewLockBy,
    @new_session_id = @NewSessionId,
    @conflict_resolution = 'NORMAL', -- or 'FORCE' to override
    @result = @result OUTPUT,
    @new_version = @new_version OUTPUT,
    @error_message = @error_message OUTPUT;

IF @result = 0
    PRINT 'Update successful. New version: ' + CAST(@new_version AS VARCHAR(10));
ELSE IF @result = 1
    PRINT 'Version conflict: ' + @error_message;
ELSE
    PRINT 'Error: ' + @error_message;
```

### 6. Client-Side Handling (TypeScript/Angular Example)

```typescript
// gLockFile.service.ts enhancement
interface GLockFileVersionInfo {
  versionNumber: number;
  lastModifiedDate: Date;
  lastModifiedBy: string;
  lockBy: string;
  sessionId: string;
}

interface UpdateResult {
  success: boolean;
  conflictDetected: boolean;
  newVersion?: number;
  conflictInfo?: GLockFileVersionInfo;
}

class GLockFileService {
  
  async updateLockWithVersionCheck(
    lockFile: GLockFile, 
    expectedVersion: number
  ): Promise<UpdateResult> {
    
    try {
      const response = await this.http.put<UpdateResult>(
        `/api/locks/${lockFile.gLockFilePk}`,
        {
          ...lockFile,
          expectedVersion: expectedVersion
        }
      ).toPromise();
      
      return response;
      
    } catch (error) {
      if (error.status === 409) { // Conflict status
        return {
          success: false,
          conflictDetected: true,
          conflictInfo: error.error.conflictInfo
        };
      }
      throw error;
    }
  }
  
  // Handle conflict resolution in UI
  async handleVersionConflict(
    originalLockFile: GLockFile,
    conflictInfo: GLockFileVersionInfo
  ): Promise<void> {
    
    const dialogResult = await this.showConflictDialog({
      message: `This record was modified by ${conflictInfo.lastModifiedBy} 
                at ${conflictInfo.lastModifiedDate}. 
                Your version is outdated.`,
      options: ['Refresh and Merge', 'Override Changes', 'Cancel']
    });
    
    switch (dialogResult) {
      case 'Refresh and Merge':
        // Reload current data and allow user to merge changes
        await this.refreshAndMerge(originalLockFile);
        break;
        
      case 'Override Changes':
        // Force update (use with caution)
        await this.forceUpdate(originalLockFile);
        break;
        
      case 'Cancel':
        // Do nothing, keep user's changes in UI
        break;
    }
  }
}
```

## Best Practices for Implementation

### 1. Gradual Migration Strategy
- Start with read queries to include version information
- Update critical update queries first (those most prone to conflicts)
- Implement conflict detection and user notification
- Monitor for conflicts and adjust UI workflows as needed

### 2. Error Handling
- Always check for version conflicts before critical updates
- Provide meaningful error messages to users
- Offer conflict resolution options (refresh, merge, override)
- Log version conflicts for monitoring and analysis

### 3. Performance Considerations
- Version checks add minimal overhead to UPDATE statements
- Consider indexing on VERSION_NUMBER for high-volume scenarios
- Monitor query performance after implementation

### 4. Testing Scenarios
- Test concurrent updates by multiple users
- Test session timeout scenarios
- Test network interruption during updates
- Verify trigger performance under load

### 5. User Experience
- Inform users when conflicts occur with clear messaging
- Provide options for conflict resolution
- Consider auto-refresh mechanisms for real-time collaboration
- Implement proper loading states during conflict resolution

## Migration Checklist

- [ ] Update all SELECT queries to include version columns
- [ ] Modify all UPDATE queries to include version checks
- [ ] Implement conflict detection in data access layer
- [ ] Add conflict resolution logic in business layer
- [ ] Update UI to handle version conflicts gracefully
- [ ] Add logging for version conflict monitoring
- [ ] Test all scenarios thoroughly
- [ ] Monitor performance impact
- [ ] Train users on new conflict resolution workflows