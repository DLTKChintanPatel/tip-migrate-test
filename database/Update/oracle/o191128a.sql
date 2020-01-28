/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/25/2019
   versions: WEB
      issue: TQ-1530
       desc: Add ALLOW_PROCESS_PRERELEASE_TCM column for G_OPERATION_EXT table
 New Fields: PLAN_APPROVAL_STATUS
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o191128a';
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
        
    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'ALLOW_PROCESS_PRERELEASE_TCM'
        and upper(table_name) = 'G_OPERATION_EXT';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_OPERATION_EXT ADD ALLOW_PROCESS_PRERELEASE_TCM VARCHAR2(1 CHAR)';
    end if;
		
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




