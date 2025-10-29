/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/16/2019
   versions: 7.10.10
      issue: 
       desc: 
 New Fields: 
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o190716a';
  res := update_begin_step(filename, '7.10.10');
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
		  Execute Immediate 'ALTER TABLE STG_PROJECT DROP COLUMN APPLIES_TO_FRACAS';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
	  
	  BEGIN
		Execute Immediate
		'alter table G_AGENT_LOG_DETAIL add AGENT_LOG_DETAIL_ID number(10,0)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  Execute Immediate
	  'update G_AGENT_LOG_DETAIL set AGENT_LOG_DETAIL_ID = rownum';
	  
	  Execute Immediate
	  'alter table G_AGENT_LOG_DETAIL add constraint G_AGENT_LOG_DETAIL_PK Primary Key(AGENT_LOG_DETAIL_ID)';
	  
	  Execute Immediate
	  'CREATE SEQUENCE G_AGENT_LOG_DETAIL_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
	  
	  BEGIN 
      Execute Immediate
      'CREATE OR REPLACE TRIGGER G_AGENT_LOG_DETAIL_TRG BEFORE INSERT ON G_AGENT_LOG_DETAIL FOR EACH ROW WHEN ((NEW.AGENT_LOG_DETAIL_ID IS NULL) OR (NEW.AGENT_LOG_DETAIL_ID = 0)) BEGIN :NEW.AGENT_LOG_DETAIL_ID := G_AGENT_LOG_DETAIL_SEQ.NEXTVAL; END;';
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
