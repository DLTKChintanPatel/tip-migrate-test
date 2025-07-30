SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;

begin
  dbms_output.put_line('Adding version tracking columns to existing tables');
end;
/

-- Add version tracking columns to NONCONFORM table
DECLARE
    column_exists NUMBER;
BEGIN
    -- Check if RECORD_VERSION column exists
    SELECT COUNT(*) INTO column_exists
    FROM user_tab_columns 
    WHERE table_name = 'NONCONFORM' AND column_name = 'RECORD_VERSION';
    
    IF column_exists = 0 THEN
        EXECUTE IMMEDIATE 'ALTER TABLE NONCONFORM ADD (
            RECORD_VERSION      NUMBER(19) DEFAULT 1 NOT NULL,
            VERSION_UPDATED_BY  VARCHAR2(50) DEFAULT USER NOT NULL,
            VERSION_UPDATED_DATE DATE DEFAULT SYSDATE NOT NULL
        )';
        dbms_output.put_line('Added version tracking columns to NONCONFORM table');
        
        -- Add comments
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN NONCONFORM.RECORD_VERSION IS ''Version number for optimistic locking - incremented on each update''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN NONCONFORM.VERSION_UPDATED_BY IS ''User who last updated the record version''';
        EXECUTE IMMEDIATE 'COMMENT ON COLUMN NONCONFORM.VERSION_UPDATED_DATE IS ''Date when the record version was last updated''';
        
        -- Create index on version column for performance
        EXECUTE IMMEDIATE 'CREATE INDEX IX_NONCONFORM_VERSION ON NONCONFORM (NCSN, RECORD_VERSION)';
        
    ELSE
        dbms_output.put_line('Version tracking columns already exist in NONCONFORM table');
    END IF;
END;
/

-- Add version tracking to other key tables that might be locked
-- CALINE (Corrective Action Line items)
DECLARE
    table_exists NUMBER;
    column_exists NUMBER;
BEGIN
    SELECT COUNT(*) INTO table_exists FROM user_tables WHERE table_name = 'CALINE';
    
    IF table_exists > 0 THEN
        SELECT COUNT(*) INTO column_exists
        FROM user_tab_columns 
        WHERE table_name = 'CALINE' AND column_name = 'RECORD_VERSION';
        
        IF column_exists = 0 THEN
            EXECUTE IMMEDIATE 'ALTER TABLE CALINE ADD (
                RECORD_VERSION      NUMBER(19) DEFAULT 1 NOT NULL,
                VERSION_UPDATED_BY  VARCHAR2(50) DEFAULT USER NOT NULL,
                VERSION_UPDATED_DATE DATE DEFAULT SYSDATE NOT NULL
            )';
            dbms_output.put_line('Added version tracking columns to CALINE table');
            
            EXECUTE IMMEDIATE 'COMMENT ON COLUMN CALINE.RECORD_VERSION IS ''Version number for optimistic locking''';
            EXECUTE IMMEDIATE 'CREATE INDEX IX_CALINE_VERSION ON CALINE (CASN, RECORD_VERSION)';
        END IF;
    END IF;
END;
/

-- Add version tracking to CH_COMPLAINT table (if exists)
DECLARE
    table_exists NUMBER;
    column_exists NUMBER;
BEGIN
    SELECT COUNT(*) INTO table_exists FROM user_tables WHERE table_name = 'CH_COMPLAINT';
    
    IF table_exists > 0 THEN
        SELECT COUNT(*) INTO column_exists
        FROM user_tab_columns 
        WHERE table_name = 'CH_COMPLAINT' AND column_name = 'RECORD_VERSION';
        
        IF column_exists = 0 THEN
            EXECUTE IMMEDIATE 'ALTER TABLE CH_COMPLAINT ADD (
                RECORD_VERSION      NUMBER(19) DEFAULT 1 NOT NULL,
                VERSION_UPDATED_BY  VARCHAR2(50) DEFAULT USER NOT NULL,
                VERSION_UPDATED_DATE DATE DEFAULT SYSDATE NOT NULL
            )';
            dbms_output.put_line('Added version tracking columns to CH_COMPLAINT table');
            
            EXECUTE IMMEDIATE 'COMMENT ON COLUMN CH_COMPLAINT.RECORD_VERSION IS ''Version number for optimistic locking''';
            EXECUTE IMMEDIATE 'CREATE INDEX IX_CH_COMPLAINT_VERSION ON CH_COMPLAINT (CHSN, RECORD_VERSION)';
        END IF;
    END IF;
END;
/

-- Add version tracking to IP_RECORD table (if exists)
DECLARE
    table_exists NUMBER;
    column_exists NUMBER;
BEGIN
    SELECT COUNT(*) INTO table_exists FROM user_tables WHERE table_name = 'IP_RECORD';
    
    IF table_exists > 0 THEN
        SELECT COUNT(*) INTO column_exists
        FROM user_tab_columns 
        WHERE table_name = 'IP_RECORD' AND column_name = 'RECORD_VERSION';
        
        IF column_exists = 0 THEN
            EXECUTE IMMEDIATE 'ALTER TABLE IP_RECORD ADD (
                RECORD_VERSION      NUMBER(19) DEFAULT 1 NOT NULL,
                VERSION_UPDATED_BY  VARCHAR2(50) DEFAULT USER NOT NULL,
                VERSION_UPDATED_DATE DATE DEFAULT SYSDATE NOT NULL
            )';
            dbms_output.put_line('Added version tracking columns to IP_RECORD table');
            
            EXECUTE IMMEDIATE 'COMMENT ON COLUMN IP_RECORD.RECORD_VERSION IS ''Version number for optimistic locking''';
            EXECUTE IMMEDIATE 'CREATE INDEX IX_IP_RECORD_VERSION ON IP_RECORD (IPSN, RECORD_VERSION)';
        END IF;
    END IF;
END;
/

-- Add version tracking to RI_RECORD table (if exists)
DECLARE
    table_exists NUMBER;
    column_exists NUMBER;
BEGIN
    SELECT COUNT(*) INTO table_exists FROM user_tables WHERE table_name = 'RI_RECORD';
    
    IF table_exists > 0 THEN
        SELECT COUNT(*) INTO column_exists
        FROM user_tab_columns 
        WHERE table_name = 'RI_RECORD' AND column_name = 'RECORD_VERSION';
        
        IF column_exists = 0 THEN
            EXECUTE IMMEDIATE 'ALTER TABLE RI_RECORD ADD (
                RECORD_VERSION      NUMBER(19) DEFAULT 1 NOT NULL,
                VERSION_UPDATED_BY  VARCHAR2(50) DEFAULT USER NOT NULL,
                VERSION_UPDATED_DATE DATE DEFAULT SYSDATE NOT NULL
            )';
            dbms_output.put_line('Added version tracking columns to RI_RECORD table');
            
            EXECUTE IMMEDIATE 'COMMENT ON COLUMN RI_RECORD.RECORD_VERSION IS ''Version number for optimistic locking''';
            EXECUTE IMMEDIATE 'CREATE INDEX IX_RI_RECORD_VERSION ON RI_RECORD (RISN, RECORD_VERSION)';
        END IF;
    END IF;
END;
/

-- Create a global sequence for version numbers
DECLARE
    seq_exists NUMBER;
BEGIN
    SELECT COUNT(*) INTO seq_exists
    FROM user_sequences 
    WHERE sequence_name = 'SEQ_RECORD_VERSION';
    
    IF seq_exists = 0 THEN
        EXECUTE IMMEDIATE 'CREATE SEQUENCE SEQ_RECORD_VERSION
            START WITH 1
            INCREMENT BY 1
            NOCACHE
            NOMAXVALUE';
        dbms_output.put_line('Created SEQ_RECORD_VERSION sequence');
    ELSE
        dbms_output.put_line('SEQ_RECORD_VERSION sequence already exists');
    END IF;
END;
/

dbms_output.put_line('Version tracking columns setup completed');

/