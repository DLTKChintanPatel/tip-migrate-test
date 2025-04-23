/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/26/2020
   versions: 10.0.0.11
      issue: TQ-1846
       desc: Create STG_RECEIVER_STOCK table
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o200226a';
  res := update_begin_step(filename, '10.0.0.11');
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
	  Begin
		execute immediate
		'CREATE TABLE STG_RECEIVER_STOCK (
			STG_RECEIVER_STOCK_ID number(10,0) NOT NULL,
			BUSINESS_UNIT varchar2(3 char) NOT NULL,
			RECEIVER_NUM varchar2(50 char) NOT NULL,
			QTY_STOCKED number(14,4) NOT NULL,
			TRANS_TYPE varchar2(1 char) NOT NULL,
			R_STATUS varchar2(1 char) DEFAULT ''A'' NOT NULL,
			ERROR_CODE number(1,0),
			ERROR_MSG CLOB,
			HOST_LAST_MODIFIED_DATE date,
			HOST_LAST_IMPORT_DATE date default sysdate not null,
			HOST_MRP_TYPE varchar2(20 char) default ''TIPQA'' not null,
			HOST_ORGANIZATION varchar2(10 char)
		)';
		
		execute immediate
		'ALTER TABLE STG_RECEIVER_STOCK ADD CONSTRAINT STG_RECEIVER_STOCK_PK PRIMARY KEY (STG_RECEIVER_STOCK_ID)';
		
		execute immediate
		'CREATE SEQUENCE STG_RECEIVER_STOCK_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		BEGIN
			execute immediate
			'CREATE OR REPLACE TRIGGER STG_RECEIVER_STOCK_TRG BEFORE INSERT ON STG_RECEIVER_STOCK FOR EACH ROW WHEN ((NEW.STG_RECEIVER_STOCK_ID IS NULL) OR (NEW.STG_RECEIVER_STOCK_ID < 1)) BEGIN :NEW.STG_RECEIVER_STOCK_ID := STG_RECEIVER_STOCK_SEQ.NEXTVAL; END;';
			EXCEPTION
              WHEN editionable_error THEN NULL;
		END;
	  EXCEPTION
	    WHEN already_exists THEN
		  NULL; 
	  end;	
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