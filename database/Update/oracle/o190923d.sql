/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/22/2019
   versions: WEB
      issue: 
       desc: Add new column for G_OPERATION_EXT as constraint
 New Fields: OPERATION_EXT_ID
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190923d';
  res := update_begin_step(filename, '10.0.0.06');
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
	  Execute Immediate
	  'ALTER TABLE G_OPERATION_EXT ADD OPERATION_EXT_ID number(10,0)';
	  
	  Execute Immediate
	  'UPDATE G_OPERATION_EXT SET OPERATION_EXT_ID = rownum';
	  
	  Execute Immediate
	  'ALTER TABLE G_OPERATION_EXT ADD constraint G_OPERATION_EXT_PK Primary Key(OPERATION_EXT_ID)';
	  
	  Execute Immediate
	  'CREATE SEQUENCE G_OPERATION_EXT_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
	  
	  Execute Immediate
	  'CREATE OR REPLACE TRIGGER G_OPERATION_EXT_TRG BEFORE INSERT ON G_OPERATION_EXT FOR EACH ROW WHEN ((NEW.OPERATION_EXT_ID IS NULL) OR (NEW.OPERATION_EXT_ID = 0)) BEGIN :NEW.OPERATION_EXT_ID := G_OPERATION_EXT_SEQ.NEXTVAL; END;';
	  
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