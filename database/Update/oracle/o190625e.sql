/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/19/2019
   versions: WEB
      issue: 
       desc:
 New Fields: RANGE_9_SUCC_IN_ZONE_C, XBAR_9_SUCC_IN_ZONE_C	
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190625e';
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
		Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'RANGE_9_SUCC_IN_ZONE_C'
		and upper(table_name) = 'SPC_WECO_RESULT';
		  
		if (v_column_exists = 0) then
			Execute Immediate 'alter table SPC_WECO_RESULT add RANGE_9_SUCC_IN_ZONE_C varchar2(1 char)';	  
		end if;
		
		
		Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'XBAR_9_SUCC_IN_ZONE_C'
		and upper(table_name) = 'SPC_WECO_RESULT';
		  
		if (v_column_exists = 0) then
			Execute Immediate 'alter table SPC_WECO_RESULT add XBAR_9_SUCC_IN_ZONE_C varchar2(1 char)';	  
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