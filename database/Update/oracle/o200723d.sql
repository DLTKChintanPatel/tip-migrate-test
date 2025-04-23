/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/23/2020
   versions: 10.0.0.14
      issue: TWJ-362
       desc: Create STG_ALT_ITEM table
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o200723d';
  res := update_begin_step(filename, '10.0.0.14');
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
			Execute Immediate
				'CREATE TABLE STG_ALT_ITEM(    
					STG_ALT_ITEM_ID NUMBER(10,0) NOT NULL,
					BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL, 
					R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A'' NOT NULL,
					TRANS_TYPE VARCHAR2(1 CHAR) DEFAULT ''A'' NOT NULL,
					PART_NUMBER VARCHAR2(50 CHAR) NOT NULL,
					ALT_PART_SEQ_NO NUMBER(10,0) NOT NULL,
					PREFERRED_PART VARCHAR2(1 CHAR) DEFAULT ''T'' NOT NULL,
					SUPPLIER VARCHAR2(30 CHAR) NULL,
					SUPPLIER_PART_NUMBER VARCHAR2(50 CHAR) NULL,
					SUPPLIER_PART_REV VARCHAR2(10 CHAR) NULL,
					MANUFACTURER VARCHAR2(25 CHAR) NULL,
					MFG_PART_NUMBER VARCHAR2(50 CHAR) NULL,
					MFG_PART_REV VARCHAR2(10 CHAR) NULL,
					ERROR_CODE NUMBER(1,0) NULL,
					ERROR_MSG CLOB NULL,
					HOST_LAST_IMPORT_DATE DATE DEFAULT SYSDATE NOT NULL,
					HOST_MRP_TYPE VARCHAR2(20 CHAR) DEFAULT ''TIPQA'' NOT NULL,
					HOST_LAST_MODIFIED_DATE DATE,
					HOST_ORGANIZATION VARCHAR2(10 CHAR),
					CONSTRAINT STG_ALT_ITEM_ID PRIMARY KEY (STG_ALT_ITEM_ID)
				)';
			EXCEPTION
			  WHEN object_exists THEN
				NULL;
		END;
		
		BEGIN
			Execute Immediate 'CREATE SEQUENCE STG_ALT_ITEM_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
		execute immediate
		'CREATE OR REPLACE TRIGGER STG_ALT_ITEM_TRG BEFORE INSERT ON STG_ALT_ITEM FOR EACH ROW 
		WHEN ((NEW.STG_ALT_ITEM_ID IS NULL) OR (NEW.STG_ALT_ITEM_ID < 1)) BEGIN :NEW.STG_ALT_ITEM_ID := STG_ALT_ITEM_SEQ.NEXTVAL; END;';		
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