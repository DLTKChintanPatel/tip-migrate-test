/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/19/2021
   versions: 10.0.0.16
      issue: TWJ-5850
       desc: Change datatype of REF_DOC_REV column 
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
  filename := 'o211019a';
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
		Execute Immediate 'ALTER TABLE CM_RECORD MODIFY REF_DOC_REV VARCHAR2(5 CHAR)';
    EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
		Execute Immediate 'ALTER TABLE CM_RECORD_HIST MODIFY REF_DOC_REV VARCHAR2(5 CHAR)';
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