/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: AI Agent 2 - Database Lock Schema Agent
       date: 07/30/2025
   versions: 8.0.0
      issue: 2224393
       desc: Implement NC record locking stored procedures and functions
 New Objects: SP_ACQUIRE_NC_LOCK, SP_RELEASE_NC_LOCK, SP_UPDATE_LOCK_HEARTBEAT, FN_IS_NC_LOCKED, FN_GET_NC_LOCK_INFO
*/

PRINT 'Execute s250730b.sql - NC Record Locking Stored Procedures and Functions'

-- Create SP_ACQUIRE_NC_LOCK procedure
IF EXISTS (SELECT * FROM sys.procedures WHERE name = 'SP_ACQUIRE_NC_LOCK')
BEGIN
    DROP PROCEDURE [SP_ACQUIRE_NC_LOCK]
    PRINT 'Dropped existing SP_ACQUIRE_NC_LOCK procedure'
END

CREATE PROCEDURE [SP_ACQUIRE_NC_LOCK]
    @p_nc_id         NUMERIC(10,0),
    @p_user_id       NVARCHAR(50),
    @p_session_id    NVARCHAR(100),
    @p_server_id     NVARCHAR(50) = NULL,
    @p_lock_type     NVARCHAR(10) = 'EDIT',
    @p_result        INT OUTPUT,
    @p_message       NVARCHAR(500) OUTPUT,
    @p_lock_id       NUMERIC(10,0) OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    
    DECLARE @v_existing_lock_count   INT;
    DECLARE @v_existing_user_id      NVARCHAR(50);
    DECLARE @v_existing_session_id   NVARCHAR(100);
    
    SET @p_result = 0;
    SET @p_message = '';
    SET @p_lock_id = NULL;
    
    BEGIN TRY
        BEGIN TRANSACTION;
        
        -- Check if NC exists
        SELECT @v_existing_lock_count = COUNT(*) 
        FROM [NONCONFORM] 
        WHERE [NCSN] = @p_nc_id;
        
        IF @v_existing_lock_count = 0
        BEGIN
            SET @p_result = -1;
            SET @p_message = 'NC record does not exist';
            ROLLBACK TRANSACTION;
            RETURN;
        END
        
        -- Clean up any expired locks first
        UPDATE [NC_LOCKS] 
        SET [STATUS] = 'EXPIRED'
        WHERE [STATUS] = 'ACTIVE' 
          AND [EXPIRES_AT] < GETDATE();
        
        -- Check for existing active locks on this NC
        SELECT 
            @v_existing_lock_count = COUNT(*),
            @v_existing_user_id = MAX([USER_ID]),
            @v_existing_session_id = MAX([SESSION_ID])
        FROM [NC_LOCKS] 
        WHERE [NC_ID] = @p_nc_id 
          AND [STATUS] = 'ACTIVE'
          AND [EXPIRES_AT] > GETDATE();
        
        -- If lock exists and it's not by the same user/session
        IF @v_existing_lock_count > 0
        BEGIN
            IF @v_existing_user_id != @p_user_id OR @v_existing_session_id != @p_session_id
            BEGIN
                SET @p_result = -2;
                SET @p_message = 'NC is locked by user: ' + @v_existing_user_id;
                ROLLBACK TRANSACTION;
                RETURN;
            END
            ELSE
            BEGIN
                -- Same user/session - update the existing lock
                UPDATE [NC_LOCKS] 
                SET [LOCK_TIMESTAMP] = GETDATE(),
                    [LAST_HEARTBEAT] = GETDATE(),
                    [SERVER_ID] = @p_server_id,
                    [LOCK_TYPE] = @p_lock_type
                WHERE [NC_ID] = @p_nc_id 
                  AND [USER_ID] = @p_user_id 
                  AND [SESSION_ID] = @p_session_id
                  AND [STATUS] = 'ACTIVE';
                
                SELECT @p_lock_id = [LOCK_ID]
                FROM [NC_LOCKS]
                WHERE [NC_ID] = @p_nc_id 
                  AND [USER_ID] = @p_user_id 
                  AND [SESSION_ID] = @p_session_id
                  AND [STATUS] = 'ACTIVE';
                
                SET @p_result = 1;
                SET @p_message = 'Lock renewed successfully';
                COMMIT TRANSACTION;
                RETURN;
            END
        END
        
        -- Create new lock
        INSERT INTO [NC_LOCKS] (
            [NC_ID], [USER_ID], [SESSION_ID], [LOCK_TIMESTAMP], [SERVER_ID],
            [LOCK_TYPE], [CREATED_BY], [CREATED_DATE], [LAST_HEARTBEAT], [STATUS]
        ) VALUES (
            @p_nc_id, @p_user_id, @p_session_id, GETDATE(), @p_server_id,
            @p_lock_type, @p_user_id, GETDATE(), GETDATE(), 'ACTIVE'
        );
        
        SET @p_lock_id = SCOPE_IDENTITY();
        SET @p_result = 1;
        SET @p_message = 'Lock acquired successfully';
        
        COMMIT TRANSACTION;
        
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION;
            
        SET @p_result = -999;
        SET @p_message = 'Error acquiring lock: ' + ERROR_MESSAGE();
        SET @p_lock_id = NULL;
    END CATCH
END;
GO

PRINT 'SP_ACQUIRE_NC_LOCK procedure created successfully'

-- Create SP_RELEASE_NC_LOCK procedure
IF EXISTS (SELECT * FROM sys.procedures WHERE name = 'SP_RELEASE_NC_LOCK')
BEGIN
    DROP PROCEDURE [SP_RELEASE_NC_LOCK]
    PRINT 'Dropped existing SP_RELEASE_NC_LOCK procedure'
END

CREATE PROCEDURE [SP_RELEASE_NC_LOCK]
    @p_nc_id         NUMERIC(10,0),
    @p_user_id       NVARCHAR(50),
    @p_session_id    NVARCHAR(100) = NULL,
    @p_lock_id       NUMERIC(10,0) = NULL,
    @p_result        INT OUTPUT,
    @p_message       NVARCHAR(500) OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    
    DECLARE @v_lock_count INT;
    
    SET @p_result = 0;
    SET @p_message = '';
    
    BEGIN TRY
        BEGIN TRANSACTION;
        
        -- Release lock by specific lock ID
        IF @p_lock_id IS NOT NULL
        BEGIN
            UPDATE [NC_LOCKS] 
            SET [STATUS] = 'RELEASED'
            WHERE [LOCK_ID] = @p_lock_id
              AND [USER_ID] = @p_user_id
              AND [STATUS] = 'ACTIVE';
            
            SET @v_lock_count = @@ROWCOUNT;
        END
        ELSE
        BEGIN
            -- Release lock by NC_ID, USER_ID, and optionally SESSION_ID
            IF @p_session_id IS NOT NULL
            BEGIN
                UPDATE [NC_LOCKS] 
                SET [STATUS] = 'RELEASED'
                WHERE [NC_ID] = @p_nc_id
                  AND [USER_ID] = @p_user_id
                  AND [SESSION_ID] = @p_session_id
                  AND [STATUS] = 'ACTIVE';
            END
            ELSE
            BEGIN
                UPDATE [NC_LOCKS] 
                SET [STATUS] = 'RELEASED'
                WHERE [NC_ID] = @p_nc_id
                  AND [USER_ID] = @p_user_id
                  AND [STATUS] = 'ACTIVE';
            END
            
            SET @v_lock_count = @@ROWCOUNT;
        END
        
        IF @v_lock_count > 0
        BEGIN
            SET @p_result = 1;
            SET @p_message = 'Lock released successfully';
        END
        ELSE
        BEGIN
            SET @p_result = 0;
            SET @p_message = 'No active lock found to release';
        END
        
        COMMIT TRANSACTION;
        
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION;
            
        SET @p_result = -999;
        SET @p_message = 'Error releasing lock: ' + ERROR_MESSAGE();
    END CATCH
END;
GO

PRINT 'SP_RELEASE_NC_LOCK procedure created successfully'

-- Create SP_UPDATE_LOCK_HEARTBEAT procedure
IF EXISTS (SELECT * FROM sys.procedures WHERE name = 'SP_UPDATE_LOCK_HEARTBEAT')
BEGIN
    DROP PROCEDURE [SP_UPDATE_LOCK_HEARTBEAT]
    PRINT 'Dropped existing SP_UPDATE_LOCK_HEARTBEAT procedure'
END

CREATE PROCEDURE [SP_UPDATE_LOCK_HEARTBEAT]
    @p_lock_id       NUMERIC(10,0),
    @p_user_id       NVARCHAR(50),
    @p_result        INT OUTPUT,
    @p_message       NVARCHAR(500) OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    
    DECLARE @v_lock_count INT;
    
    SET @p_result = 0;
    SET @p_message = '';
    
    BEGIN TRY
        BEGIN TRANSACTION;
        
        -- Update heartbeat for active lock
        UPDATE [NC_LOCKS] 
        SET [LAST_HEARTBEAT] = GETDATE()
        WHERE [LOCK_ID] = @p_lock_id
          AND [USER_ID] = @p_user_id
          AND [STATUS] = 'ACTIVE'
          AND [EXPIRES_AT] > GETDATE();
        
        SET @v_lock_count = @@ROWCOUNT;
        
        IF @v_lock_count > 0
        BEGIN
            SET @p_result = 1;
            SET @p_message = 'Heartbeat updated successfully';
        END
        ELSE
        BEGIN
            SET @p_result = 0;
            SET @p_message = 'No active lock found or lock expired';
        END
        
        COMMIT TRANSACTION;
        
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION;
            
        SET @p_result = -999;
        SET @p_message = 'Error updating heartbeat: ' + ERROR_MESSAGE();
    END CATCH
END;
GO

PRINT 'SP_UPDATE_LOCK_HEARTBEAT procedure created successfully'

-- Create FN_IS_NC_LOCKED function
IF EXISTS (SELECT * FROM sys.objects WHERE name = 'FN_IS_NC_LOCKED' AND type = 'FN')
BEGIN
    DROP FUNCTION [FN_IS_NC_LOCKED]
    PRINT 'Dropped existing FN_IS_NC_LOCKED function'
END

CREATE FUNCTION [FN_IS_NC_LOCKED] (@p_nc_id NUMERIC(10,0))
RETURNS INT
AS
BEGIN
    DECLARE @v_lock_count INT;
    
    -- Check for active locks (expired locks are handled by triggers/cleanup)
    SELECT @v_lock_count = COUNT(*)
    FROM [NC_LOCKS]
    WHERE [NC_ID] = @p_nc_id
      AND [STATUS] = 'ACTIVE'
      AND [EXPIRES_AT] > GETDATE();
    
    RETURN ISNULL(@v_lock_count, 0);
END;
GO

PRINT 'FN_IS_NC_LOCKED function created successfully'

-- Create FN_GET_NC_LOCK_INFO function
IF EXISTS (SELECT * FROM sys.objects WHERE name = 'FN_GET_NC_LOCK_INFO' AND type = 'FN')
BEGIN
    DROP FUNCTION [FN_GET_NC_LOCK_INFO]
    PRINT 'Dropped existing FN_GET_NC_LOCK_INFO function'
END

CREATE FUNCTION [FN_GET_NC_LOCK_INFO] (@p_nc_id NUMERIC(10,0))
RETURNS NVARCHAR(4000)
AS
BEGIN
    DECLARE @v_lock_info NVARCHAR(4000);
    
    -- Get lock information
    SELECT TOP 1
        @v_lock_info = 
            'USER_ID=' + [USER_ID] + 
            ';SESSION_ID=' + [SESSION_ID] + 
            ';LOCK_TYPE=' + [LOCK_TYPE] + 
            ';EXPIRES_AT=' + CONVERT(NVARCHAR(19), [EXPIRES_AT], 120) +
            ';SERVER_ID=' + ISNULL([SERVER_ID], 'NULL')
    FROM [NC_LOCKS]
    WHERE [NC_ID] = @p_nc_id
      AND [STATUS] = 'ACTIVE'
      AND [EXPIRES_AT] > GETDATE()
    ORDER BY [LOCK_TIMESTAMP] DESC;
    
    RETURN @v_lock_info;
END;
GO

PRINT 'FN_GET_NC_LOCK_INFO function created successfully'

PRINT 'NC Record Locking Stored Procedures and Functions completed successfully'