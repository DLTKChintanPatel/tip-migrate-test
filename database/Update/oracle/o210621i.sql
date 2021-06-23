/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Selva
       date: 06/21/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: Rename Columns RISK_MANAGEMENT to FAILURE_MODE,RSK_REQUIRED TO CA_REQUIRED, RSKNUMBER TO CANUMBER
*/

set serveroutput on;

DECLARE
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  v_column_exists1 number := 0;
   v_column_exists2 number := 0;

  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);

BEGIN
  filename := 'o210621i';
  res := update_begin_step(filename, '10.0.0.16');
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
		where upper(column_name) = 'RISK_MANAGEMENT'
		  and upper(table_name) = 'RSK_TASK_PLAN';

	  if (v_column_exists > 0) then
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN RENAME COLUMN RISK_MANAGEMENT TO FAILURE_MODE';
	  end if;


    Select count(*) into v_column_exists1
		from user_tab_cols
		where upper(column_name) = 'RSK_REQUIRED'
		  and upper(table_name) = 'RSK_TASK_PLAN';

	  if (v_column_exists1 > 0) then
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN RENAME COLUMN RSK_REQUIRED TO CA_REQUIRED';
	  end if;


    Select count(*) into v_column_exists2
		from user_tab_cols
		where upper(column_name) = 'RSKNUMBER'
		  and upper(table_name) = 'RSK_TASK_PLAN';

	  if (v_column_exists2 > 0) then
		  Execute Immediate 'ALTER TABLE RSK_TASK_PLAN RENAME COLUMN RSKNUMBER TO CANUMBER';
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