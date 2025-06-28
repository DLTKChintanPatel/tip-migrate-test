/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Chintan
    date: 09/02/2021
   versions: 10.0.0.16
   issue: TWJ-5892
   desc: Updated Default value of SOFTWARE_TYPE in STG_BOM_LOWER 
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
  filename := 'o210902d';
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

		
		BEGIN
            Execute Immediate 'ALTER TABLE STG_BOM_LOWER MODIFY SOFTWARE_TYPE DEFAULT ''N''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        END;
		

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