/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 02/23/2022
   versions: 10.0.0.17
      issue: TWJ-6079
       desc: Change G_Operation_Ext table's INSPECT_EMAIL_TEMPLT to ACTION_ITEM_EMAIL_TEMPLT.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  
BEGIN
  filename := 'o220223a';
  res := update_begin_step(filename, '10.0.0.17');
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
		where upper(column_name) = 'INSPECT_EMAIL_TEMPLT'
		  and upper(table_name) = 'G_OPERATION_EXT';
	  
	  if (v_column_exists > 0) then
		  Execute Immediate 'ALTER TABLE G_OPERATION_EXT RENAME COLUMN INSPECT_EMAIL_TEMPLT TO ACTION_ITEM_EMAIL_TEMPLT';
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