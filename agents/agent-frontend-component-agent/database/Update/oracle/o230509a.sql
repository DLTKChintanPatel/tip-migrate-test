/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Noah Ratzburg
       date: 05/09/2023
   versions: WEB
      issue: Add PK column to SR_VENDOR_RATE_ACTIVITY and SR_VENDOR_RATE_QM tables.
       desc: Add PK column to SR_VENDOR_RATE_ACTIVITY and SR_VENDOR_RATE_QM tables. Creates sequence and trigger for each table as well.
 New Fields: SR_VENDOR_RATE_ACTIVITY_PK
		     SR_VENDOR_RATE_QM_PK
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  vNumber NUMBER;
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o230509a';
  res := update_begin_step(filename, '10.0.0.17');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
	  
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE SR_VENDOR_RATE_ACTIVITY ADD SR_VENDOR_RATE_ACTIVITY_PK number(10,0)';
		EXCEPTION
		WHEN column_exists THEN
			NULL;
		END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE SR_VENDOR_RATE_QM ADD SR_VENDOR_RATE_QM_PK number(10,0)';
		EXCEPTION
		WHEN column_exists THEN
			NULL;
		END;
		
		Execute IMMEDIATE 'UPDATE SR_VENDOR_RATE_ACTIVITY SET SR_VENDOR_RATE_ACTIVITY_PK = rownum';
		Execute IMMEDIATE 'UPDATE SR_VENDOR_RATE_QM SET SR_VENDOR_RATE_QM_PK = rownum';
		
		/* Add primary key if none exists */
		SELECT COUNT(*) INTO vNumber FROM USER_CONSTRAINTS WHERE CONSTRAINT_NAME='SR_VENDOR_RATE_ACTIVITY_PK';
		IF vNumber = 0 THEN
			Execute IMMEDIATE 'ALTER TABLE SR_VENDOR_RATE_ACTIVITY ADD Constraint SR_VENDOR_RATE_ACTIVITY_PK Primary Key(SR_VENDOR_RATE_ACTIVITY_PK)';
		END IF;
		SELECT COUNT(*) INTO vNumber FROM USER_CONSTRAINTS WHERE CONSTRAINT_NAME='SR_VENDOR_RATE_QM_PK';
		IF vNumber = 0 THEN
			Execute IMMEDIATE 'ALTER TABLE SR_VENDOR_RATE_QM ADD Constraint SR_VENDOR_RATE_QM_PK Primary Key(SR_VENDOR_RATE_QM_PK)';
		END IF;
		/* End add primary key */
		
		/* Begin add sequences if none exists */
		SELECT COUNT(*) INTO vNumber FROM USER_SEQUENCES WHERE SEQUENCE_NAME = 'SR_VENDOR_RATE_ACTIVITY_SEQ';
		IF vNumber = 0 THEN
			EXECUTE IMMEDIATE
			'BEGIN DECLARE seqval NUMBER; BEGIN SELECT (NVL(MAX(SR_VENDOR_RATE_ACTIVITY_PK),0) + 1) INTO seqval FROM SR_VENDOR_RATE_ACTIVITY; execute immediate(''CREATE SEQUENCE SR_VENDOR_RATE_ACTIVITY_SEQ MINVALUE 0 START WITH ''||seqval||''INCREMENT BY 1 CACHE 20''); END; END;';
		END IF;
		SELECT COUNT(*) INTO vNumber FROM USER_SEQUENCES WHERE SEQUENCE_NAME = 'SR_VENDOR_RATE_QM_SEQ';
		IF vNumber = 0 THEN
			EXECUTE IMMEDIATE
			'BEGIN DECLARE seqval NUMBER; BEGIN SELECT (NVL(MAX(SR_VENDOR_RATE_QM_PK),0) + 1) INTO seqval FROM SR_VENDOR_RATE_QM; execute immediate(''CREATE SEQUENCE SR_VENDOR_RATE_QM_SEQ MINVALUE 0 START WITH ''||seqval||''INCREMENT BY 1 CACHE 20''); END; END;';
		END IF;
		/* End add sequences*/
		
		BEGIN
			Execute Immediate
			'CREATE OR REPLACE TRIGGER SR_VENDOR_RATE_ACTIVITY_TRG BEFORE INSERT ON SR_VENDOR_RATE_ACTIVITY FOR EACH ROW WHEN ((NEW.SR_VENDOR_RATE_ACTIVITY_PK IS NULL) OR (NEW.SR_VENDOR_RATE_ACTIVITY_PK = 0)) BEGIN :NEW.SR_VENDOR_RATE_ACTIVITY_PK := SR_VENDOR_RATE_ACTIVITY_SEQ.NEXTVAL; END;';
	    EXCEPTION
			WHEN editionable_error THEN NULL;
		END;
		
		BEGIN
			Execute Immediate
			'CREATE OR REPLACE TRIGGER SR_VENDOR_RATE_QM_TRG BEFORE INSERT ON SR_VENDOR_RATE_QM FOR EACH ROW WHEN ((NEW.SR_VENDOR_RATE_QM_PK IS NULL) OR (NEW.SR_VENDOR_RATE_QM_PK = 0)) BEGIN :NEW.SR_VENDOR_RATE_QM_PK := SR_VENDOR_RATE_QM_SEQ.NEXTVAL; END;';
		EXCEPTION
			WHEN editionable_error THEN NULL;
		END;
		
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  
    end;
  End If;	 
END;
/

Exit;