/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Agent 3 - Server-Side Lock Management Implementation
    date: 7/30/2025
    versions: 10.19
    issue: 2224393
    desc: Create G_LOCK_RECORD table for server-side lock management system
    note: Implements record locking to prevent concurrent user overwrites
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;

SELECT @filename = 'm250730a';
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename;
	RETURN;
END;

ELSE
BEGIN
	PRINT 'execute ' + @filename;
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	
    BEGIN
        SET @ex = dbo.tableExists('G_LOCK_RECORD');
        IF @ex < 1
            BEGIN
                CREATE TABLE G_LOCK_RECORD (
                    LOCK_PK NUMERIC(10, 0) IDENTITY(1, 1) NOT NULL,
                    MODULE_CODE NVARCHAR(3) NOT NULL,
                    RECORD_SN NUMERIC(10, 0) NOT NULL,
                    BUSINESS_UNIT NVARCHAR(10) NOT NULL,
                    LOCK_STATUS NVARCHAR(10) NOT NULL,
                    LOGIN_ID NVARCHAR(30) NOT NULL,
                    NODE_ID NVARCHAR(100),
                    SESSION_ID NVARCHAR(100),
                    LOCK_TIMESTAMP DATETIME NOT NULL DEFAULT GETDATE(),
                    LAST_HEARTBEAT DATETIME,
                    LOCK_TIMEOUT_MINUTES NUMERIC(10, 0) DEFAULT 30,
                    LOCK_TYPE NVARCHAR(10) DEFAULT 'EXCLUSIVE',
                    LOCK_ACQUIRED_COUNT NUMERIC(10, 0) DEFAULT 1,
                    CLIENT_INFO NVARCHAR(200),
                    USER_AGENT NVARCHAR(500),
                    WHO_MODIFIED NVARCHAR(30),
                    DATE_MODIFIED DATETIME,

                    CONSTRAINT G_LOCK_RECORD_PK PRIMARY KEY (LOCK_PK),
                    CONSTRAINT G_LOCK_RECORD_UNIQUE UNIQUE (MODULE_CODE, RECORD_SN, BUSINESS_UNIT)
                );
                PRINT 'G_LOCK_RECORD table created successfully';
            END;
    END;

    BEGIN
        SET @ex = dbo.indexExists('G_LOCK_RECORD', 'G_LOCK_RECORD_IDX_STATUS');
        IF @ex < 1
            BEGIN
                CREATE INDEX G_LOCK_RECORD_IDX_STATUS ON G_LOCK_RECORD (LOCK_STATUS);
            END;
    END;

    BEGIN
        SET @ex = dbo.indexExists('G_LOCK_RECORD', 'G_LOCK_RECORD_IDX_LOGIN');
        IF @ex < 1
            BEGIN
                CREATE INDEX G_LOCK_RECORD_IDX_LOGIN ON G_LOCK_RECORD (LOGIN_ID, BUSINESS_UNIT);
            END;
    END;

    BEGIN
        SET @ex = dbo.indexExists('G_LOCK_RECORD', 'G_LOCK_RECORD_IDX_TIMEOUT');
        IF @ex < 1
            BEGIN
                CREATE INDEX G_LOCK_RECORD_IDX_TIMEOUT ON G_LOCK_RECORD (LOCK_TIMESTAMP, LOCK_TIMEOUT_MINUTES);
            END;
    END;

    BEGIN
        SET @ex = dbo.indexExists('G_LOCK_RECORD', 'G_LOCK_RECORD_IDX_NODE');
        IF @ex < 1
            BEGIN
                CREATE INDEX G_LOCK_RECORD_IDX_NODE ON G_LOCK_RECORD (NODE_ID);
            END;
    END;

    BEGIN
        SET @ex = dbo.tableExists('G_LOCK_RECORD_HIST');
        IF @ex < 1
            BEGIN
                CREATE TABLE G_LOCK_RECORD_HIST (
                    LOCK_HIST_PK NUMERIC(10, 0) IDENTITY(1, 1) NOT NULL,
                    LOCK_PK NUMERIC(10, 0) NOT NULL,
                    MODULE_CODE NVARCHAR(3) NOT NULL,
                    RECORD_SN NUMERIC(10, 0) NOT NULL,
                    BUSINESS_UNIT NVARCHAR(10) NOT NULL,
                    LOCK_STATUS NVARCHAR(10) NOT NULL,
                    LOGIN_ID NVARCHAR(30) NOT NULL,
                    NODE_ID NVARCHAR(100),
                    SESSION_ID NVARCHAR(100),
                    LOCK_TIMESTAMP DATETIME NOT NULL,
                    LAST_HEARTBEAT DATETIME,
                    LOCK_TIMEOUT_MINUTES NUMERIC(10, 0),
                    LOCK_TYPE NVARCHAR(10),
                    LOCK_ACQUIRED_COUNT NUMERIC(10, 0),
                    CLIENT_INFO NVARCHAR(200),
                    USER_AGENT NVARCHAR(500),
                    ACTION_TYPE NVARCHAR(20) NOT NULL,
                    WHO_MODIFIED NVARCHAR(30),
                    DATE_MODIFIED DATETIME DEFAULT GETDATE(),

                    CONSTRAINT G_LOCK_RECORD_HIST_PK PRIMARY KEY (LOCK_HIST_PK)
                );
                PRINT 'G_LOCK_RECORD_HIST table created successfully';
            END;
    END;

    BEGIN
        SET @ex = dbo.indexExists('G_LOCK_RECORD_HIST', 'G_LOCK_RECORD_HIST_IDX_LOCK');
        IF @ex < 1
            BEGIN
                CREATE INDEX G_LOCK_RECORD_HIST_IDX_LOCK ON G_LOCK_RECORD_HIST (LOCK_PK);
            END;
    END;

    BEGIN
        SET @ex = dbo.indexExists('G_LOCK_RECORD_HIST', 'G_LOCK_RECORD_HIST_IDX_RECORD');
        IF @ex < 1
            BEGIN
                CREATE INDEX G_LOCK_RECORD_HIST_IDX_RECORD ON G_LOCK_RECORD_HIST (MODULE_CODE, RECORD_SN, BUSINESS_UNIT);
            END;
    END;

    BEGIN
        SET @ex = dbo.indexExists('G_LOCK_RECORD_HIST', 'G_LOCK_RECORD_HIST_IDX_ACTION');
        IF @ex < 1
            BEGIN
                CREATE INDEX G_LOCK_RECORD_HIST_IDX_ACTION ON G_LOCK_RECORD_HIST (ACTION_TYPE, DATE_MODIFIED);
            END;
    END;

    -- Insert module codes for lock management if they don't exist
    IF NOT EXISTS (SELECT 1 FROM G_MODULE_CODE WHERE MODULE_CODE = 'LM')
    BEGIN
        INSERT INTO G_MODULE_CODE (MODULE_CODE, MODULE_DESC, MODULE_ACTIVE) 
        VALUES ('LM', 'Lock Management System', 'Y');
        PRINT 'Added LM module code for lock management';
    END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO