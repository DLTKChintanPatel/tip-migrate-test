/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/11/2020
   versions: 10.0.0.15
      issue: TWJ-246
       desc: Change Label_Ip_Insp table's Accepted_qty to Qty_accepted.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  
BEGIN
  filename := 'o201111d';
  res := update_begin_step(filename, '10.0.0.15');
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
		where upper(column_name) = 'ACCEPTED_QTY'
		  and upper(table_name) = 'LABEL_IP_INSP';
	  
	  if (v_column_exists > 0) then
		  Execute Immediate 'ALTER TABLE LABEL_IP_INSP RENAME COLUMN ACCEPTED_QTY TO QTY_ACCEPTED';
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