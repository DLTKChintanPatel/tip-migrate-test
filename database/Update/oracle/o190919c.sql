/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/19/2019
   versions: WEB
      issue: 
       desc: Changed dataType to numeric from varchar for columns PROJECT_ID, TASK_ID
 New Fields: 	
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190919c';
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
	  'ALTER TABLE STG_SN_TRANSACTIONS MODIFY PROJECT_ID NUMBER(10,0)';
	  
	  Execute Immediate
	  'ALTER TABLE STG_LOT_TRANSACTIONS MODIFY PROJECT_ID NUMBER(10,0)';
	  
	  Execute Immediate
	  'ALTER TABLE G_LOT_TRANSACTIONS MODIFY PROJECT_ID NUMBER(10,0)';
	  
	  Execute Immediate
	  'ALTER TABLE G_SN_TRANSACTIONS MODIFY PROJECT_ID NUMBER(10,0)';
	  
	  Execute Immediate
	  'ALTER TABLE STG_SN_TRANSACTIONS MODIFY TASK_ID NUMBER(10,0)';
	  
	  Execute Immediate
	  'ALTER TABLE STG_LOT_TRANSACTIONS MODIFY TASK_ID NUMBER(10,0)';
	  
	  Execute Immediate
	  'ALTER TABLE G_LOT_TRANSACTIONS MODIFY TASK_ID NUMBER(10,0)';
	  
	  Execute Immediate
	  'ALTER TABLE G_SN_TRANSACTIONS MODIFY TASK_ID NUMBER(10,0)';
	  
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