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

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE
    v_count NUMBER;
BEGIN
    dbms_output.put_line('Creating G_LOCK_RECORD table for server-side lock management');
    
    -- Check if table already exists
    SELECT COUNT(*) INTO v_count
    FROM user_tables 
    WHERE table_name = 'G_LOCK_RECORD';
    
    IF v_count = 0 THEN
        EXECUTE IMMEDIATE '
            CREATE TABLE G_LOCK_RECORD (
                LOCK_PK NUMBER(10,0) NOT NULL,
                MODULE_CODE NVARCHAR2(3) NOT NULL,
                RECORD_SN NUMBER(10,0) NOT NULL,
                BUSINESS_UNIT NVARCHAR2(10) NOT NULL,
                LOCK_STATUS NVARCHAR2(10) NOT NULL,
                LOGIN_ID NVARCHAR2(30) NOT NULL,
                NODE_ID NVARCHAR2(100),
                SESSION_ID NVARCHAR2(100),
                LOCK_TIMESTAMP DATE NOT NULL,
                LAST_HEARTBEAT DATE,
                LOCK_TIMEOUT_MINUTES NUMBER(10,0) DEFAULT 30,
                LOCK_TYPE NVARCHAR2(10) DEFAULT ''EXCLUSIVE'',
                LOCK_ACQUIRED_COUNT NUMBER(10,0) DEFAULT 1,
                CLIENT_INFO NVARCHAR2(200),
                USER_AGENT NVARCHAR2(500),
                WHO_MODIFIED NVARCHAR2(30),
                DATE_MODIFIED DATE,
                CONSTRAINT G_LOCK_RECORD_PK PRIMARY KEY (LOCK_PK),
                CONSTRAINT G_LOCK_RECORD_UNIQUE UNIQUE (MODULE_CODE, RECORD_SN, BUSINESS_UNIT)
            )';
        
        dbms_output.put_line('G_LOCK_RECORD table created successfully');
        
        -- Create indexes for performance
        EXECUTE IMMEDIATE 'CREATE INDEX G_LOCK_RECORD_IDX_STATUS ON G_LOCK_RECORD (LOCK_STATUS)';
        EXECUTE IMMEDIATE 'CREATE INDEX G_LOCK_RECORD_IDX_LOGIN ON G_LOCK_RECORD (LOGIN_ID, BUSINESS_UNIT)';
        EXECUTE IMMEDIATE 'CREATE INDEX G_LOCK_RECORD_IDX_TIMEOUT ON G_LOCK_RECORD (LOCK_TIMESTAMP, LOCK_TIMEOUT_MINUTES)';
        EXECUTE IMMEDIATE 'CREATE INDEX G_LOCK_RECORD_IDX_NODE ON G_LOCK_RECORD (NODE_ID)';
        
        dbms_output.put_line('Indexes created successfully');
        
        -- Create sequence for primary key
        EXECUTE IMMEDIATE 'CREATE SEQUENCE G_LOCK_RECORD_SEQ START WITH 1 INCREMENT BY 1 NOCACHE';
        
        dbms_output.put_line('Sequence G_LOCK_RECORD_SEQ created successfully');
        
    ELSE
        dbms_output.put_line('G_LOCK_RECORD table already exists - skipping creation');
    END IF;
    
    -- Check if history table exists
    SELECT COUNT(*) INTO v_count
    FROM user_tables 
    WHERE table_name = 'G_LOCK_RECORD_HIST';
    
    IF v_count = 0 THEN
        EXECUTE IMMEDIATE '
            CREATE TABLE G_LOCK_RECORD_HIST (
                LOCK_HIST_PK NUMBER(10,0) NOT NULL,
                LOCK_PK NUMBER(10,0) NOT NULL,
                MODULE_CODE NVARCHAR2(3) NOT NULL,
                RECORD_SN NUMBER(10,0) NOT NULL,
                BUSINESS_UNIT NVARCHAR2(10) NOT NULL,
                LOCK_STATUS NVARCHAR2(10) NOT NULL,
                LOGIN_ID NVARCHAR2(30) NOT NULL,
                NODE_ID NVARCHAR2(100),
                SESSION_ID NVARCHAR2(100),
                LOCK_TIMESTAMP DATE NOT NULL,
                LAST_HEARTBEAT DATE,
                LOCK_TIMEOUT_MINUTES NUMBER(10,0),
                LOCK_TYPE NVARCHAR2(10),
                LOCK_ACQUIRED_COUNT NUMBER(10,0),
                CLIENT_INFO NVARCHAR2(200),
                USER_AGENT NVARCHAR2(500),
                ACTION_TYPE NVARCHAR2(20) NOT NULL,
                WHO_MODIFIED NVARCHAR2(30),
                DATE_MODIFIED DATE,
                CONSTRAINT G_LOCK_RECORD_HIST_PK PRIMARY KEY (LOCK_HIST_PK)
            )';
        
        dbms_output.put_line('G_LOCK_RECORD_HIST table created successfully');
        
        -- Create indexes for history table
        EXECUTE IMMEDIATE 'CREATE INDEX G_LOCK_RECORD_HIST_IDX_LOCK ON G_LOCK_RECORD_HIST (LOCK_PK)';
        EXECUTE IMMEDIATE 'CREATE INDEX G_LOCK_RECORD_HIST_IDX_RECORD ON G_LOCK_RECORD_HIST (MODULE_CODE, RECORD_SN, BUSINESS_UNIT)';
        EXECUTE IMMEDIATE 'CREATE INDEX G_LOCK_RECORD_HIST_IDX_ACTION ON G_LOCK_RECORD_HIST (ACTION_TYPE, DATE_MODIFIED)';
        
        -- Create sequence for history table
        EXECUTE IMMEDIATE 'CREATE SEQUENCE G_LOCK_RECORD_HIST_SEQ START WITH 1 INCREMENT BY 1 NOCACHE';
        
        dbms_output.put_line('History table and sequence created successfully');
        
    ELSE
        dbms_output.put_line('G_LOCK_RECORD_HIST table already exists - skipping creation');
    END IF;
    
END;
/

-- Insert initial module codes for lock management
INSERT INTO G_MODULE_CODE (MODULE_CODE, MODULE_DESC, MODULE_ACTIVE) 
SELECT 'NC', 'Non-Conformance Lock Management', 'Y' FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM G_MODULE_CODE WHERE MODULE_CODE = 'NC');

INSERT INTO G_MODULE_CODE (MODULE_CODE, MODULE_DESC, MODULE_ACTIVE) 
SELECT 'CA', 'Corrective Action Lock Management', 'Y' FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM G_MODULE_CODE WHERE MODULE_CODE = 'CA');

INSERT INTO G_MODULE_CODE (MODULE_CODE, MODULE_DESC, MODULE_ACTIVE) 
SELECT 'IP', 'In-Process Inspection Lock Management', 'Y' FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM G_MODULE_CODE WHERE MODULE_CODE = 'IP');

INSERT INTO G_MODULE_CODE (MODULE_CODE, MODULE_DESC, MODULE_ACTIVE) 
SELECT 'RI', 'Receiving Inspection Lock Management', 'Y' FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM G_MODULE_CODE WHERE MODULE_CODE = 'RI');

COMMIT;

DBMS_OUTPUT.PUT_LINE('G_LOCK_RECORD implementation completed successfully');

EXIT;