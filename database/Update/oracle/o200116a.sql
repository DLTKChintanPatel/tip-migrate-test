/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Chintan
       date: 01/16/2020
    versions: 10.0.0.09
      issue: 39045
       desc: Add ALW_RVRS_RVS_CAL and ALW_RVRS_RVS_PM  to the GT_PWADMIN table and allow user to Reverse/Revise Calibration and Preventive Maintenance with a Status of 'S' Started.
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o200116a';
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
		Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ALW_RVRS_RVS_CAL'
		  and upper(table_name) = 'GT_PWADMIN';
	  
	    if (v_column_exists = 0) then
		  Execute Immediate 'ALTER TABLE GT_PWADMIN ADD ALW_RVRS_RVS_CAL VARCHAR2(1 char)';	  
	    end if;
		
		Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ALW_RVRS_RVS_PM'
		  and upper(table_name) = 'GT_PWADMIN';
	  
	    if (v_column_exists = 0) then
		  Execute Immediate 'ALTER TABLE GT_PWADMIN ADD ALW_RVRS_RVS_PM VARCHAR2(1 char)';	  
	    end if;

		Execute Immediate
		'UPDATE GT_PWADMIN SET ALW_RVRS_RVS_CAL = ''F'' WHERE ALW_RVRS_RVS_CAL IS NULL';

		Execute Immediate
		'UPDATE GT_PWADMIN SET ALW_RVRS_RVS_PM = ''F'' WHERE ALW_RVRS_RVS_PM IS NULL';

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