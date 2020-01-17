/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 12/19/2019
   versions: 10.0.0.09
      issue: 39039
       desc: add pm_due_date to gt master query
 New Fields: --
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o191220a';
  res := update_begin_step(filename, '10.0.0.09');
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
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (883, ''PM_DUE_DATE'', ''GT_MASTER_GROUP'', ''date'', ''GT_PREVENT_MAINTENANCE.PM_DUE_DATE'')';
		
		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 43, 883)';
		
		Execute Immediate
		'insert into q_join (JOIN_TABLE, Q_TYPE, JOIN_TEXT, JOIN_LEVEL) values (''GT_PREVENT_MAINTENANCE'', ''GT_MS'', ''JOIN GT_PREVENT_MAINTENANCE ON GT_PREVENT_MAINTENANCE.TOOL_NUM = GT_MASTER.TOOL_NUM AND GT_PREVENT_MAINTENANCE.BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT AND GT_PREVENT_MAINTENANCE.PM_COMPLETE = ''''F'''''', 1)';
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

