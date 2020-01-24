/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj J Patel
       date: 12/10/2019
   versions: 10.0.0.08
      issue: 38789
       desc: Need ability to capture data per serial
 New Fields: SN_TRANS_HIST_SNSN	, SERIAL_NUM
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o191210a';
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
    	where upper(column_name) = 'SN_TRANS_HIST_SNSN'
    		and upper(table_name) = 'SN_CUST_DATA_CALC_HIST';
    if (v_column_exists = 0) then
    	Execute Immediate 'ALTER TABLE SN_CUST_DATA_CALC_HIST ADD SN_TRANS_HIST_SNSN number(10, 0)';
    end if;
    
    Select count(*) into v_column_exists
    	from user_tab_cols
    	where upper(column_name) = 'SERIAL_NUM'
    		and upper(table_name) = 'SN_CUST_DATA_CALC_HIST';
    if (v_column_exists = 0) then
    	Execute Immediate 'ALTER TABLE SN_CUST_DATA_CALC_HIST ADD SERIAL_NUM varchar2(40 char)';
    end if;
    

		Execute Immediate
		'UPDATE SN_CUST_DATA_CALC_HIST SET SN_TRANS_HIST_SNSN = 0';
		Execute Immediate
		'ALTER TABLE SN_CUST_DATA_CALC_HIST modify (SN_TRANS_HIST_SNSN not null)';
		
		
		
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