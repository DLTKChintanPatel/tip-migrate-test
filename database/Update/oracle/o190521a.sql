/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/21/2019
   versions: 
      issue: 36709
       desc: Request maximum description text limit be increased to 80 characters for all fields listed in the ticket
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190521a';
  res := update_begin_step(filename, '7.10.9');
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
	  'ALTER TABLE G_CAUSE_CODES MODIFY CAUSE_LONG_DESC VARCHAR2(80 CHAR)';
	  
	  Execute Immediate
	  'ALTER TABLE G_CA_CODE MODIFY CORRECT_LONG_DESC VARCHAR2(80 CHAR)';
	  
	  Execute Immediate
	  'ALTER TABLE G_PROCESS_CODES MODIFY PROCESS_DESC VARCHAR2(80 CHAR)';
	  
	  Execute Immediate
	  'ALTER TABLE G_DISP_CODES MODIFY DIS_LONG_DESC VARCHAR2(80 CHAR)';
	  
	  Execute Immediate
	  'ALTER TABLE G_DEFECT_CODES MODIFY DEF_LONG_DESC VARCHAR2(80 CHAR)';
	  	  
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