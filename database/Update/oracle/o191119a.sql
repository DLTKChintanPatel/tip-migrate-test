/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 11/19/2019
   versions: 10.0.0.08
      issue: 38765
       desc: Update TOOL_FAMILY column in all tables.
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o191119a';
  res := update_begin_step(filename, '10.0.0.08');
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
		'ALTER TABLE GT_MASTER MODIFY TOOL_FAMILY VARCHAR2(80 CHAR)';
		Execute Immediate
		'ALTER TABLE GT_MASTER_HIST MODIFY TOOL_FAMILY VARCHAR2(80 CHAR)';
		Execute Immediate
		'ALTER TABLE GT_RR_HEADER MODIFY TOOL_FAMILY VARCHAR2(80 CHAR)';
		Execute Immediate
		'ALTER TABLE GT_TOOL_FAMILY MODIFY TOOL_FAMILY VARCHAR2(80 CHAR)';
		Execute Immediate
		'ALTER TABLE GT_TOOL_FAMILY MODIFY TOOL_FAMILY_DESC VARCHAR2(120 CHAR)';
		Execute Immediate
		'ALTER TABLE GT_TYPE MODIFY TOOL_FAMILY VARCHAR2(80 CHAR)';
		Execute Immediate
		'ALTER TABLE GT_TYPE_HIST MODIFY TOOL_FAMILY VARCHAR2(80 CHAR)';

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