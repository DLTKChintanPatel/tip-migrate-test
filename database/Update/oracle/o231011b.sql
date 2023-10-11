/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/11/2023
   versions: 10.17.1
      issue: 2019372
       desc: Setting default value to column in GT_CAL_RESULT and G_ROUTE_CODE tables;
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
  filename := 'o231011b';
  res := update_begin_step(filename, '10.17.1');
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
      	
	    -- TABLE: GT_CAL_RESULT, Setting default value to column IS_TEXT_REVISED
       	
      BEGIN
			Execute IMMEDIATE 'ALTER TABLE GT_CAL_RESULT MODIFY IS_TEXT_REVISED DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
      END;
      
      -- TABLE: G_ROUTE_CODE, Setting default value to column SUPERSEDE_PREV
      BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_ROUTE_CODE MODIFY SUPERSEDE_PREV DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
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