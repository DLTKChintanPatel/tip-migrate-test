/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj J Patel
       date: 08/08/2019
   versions: 10.0.0-TIPWEB.04
      issue: 37188
       desc: Identify element if data can be carry forward to next screen or not
 New Fields: N/A
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190808d';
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
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'CARRY_FORWARD_DATA'
		  and upper(table_name) = 'G_UI_ELEMENTS';
	  if (v_column_exists = 0) then
		Execute Immediate 'alter table G_UI_ELEMENTS add CARRY_FORWARD_DATA varchar2(1 char)';
	  end if;
	  
	  Execute Immediate
	  'update G_UI_ELEMENTS set CARRY_FORWARD_DATA = ''F''';
	  
	  Execute Immediate
	  'alter table G_UI_ELEMENTS modify (CARRY_FORWARD_DATA varchar2(1 char))';
	  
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