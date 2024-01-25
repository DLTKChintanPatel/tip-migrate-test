/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/30/2020
   versions: 10.0.0.14
      issue: TWJ-92
       desc: Added DATE_MODIFIED and WHO_MODIFIED to G_UI_ASSET_SPEC_DATA table
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200730b';
  res := update_begin_step(filename, '10.0.0.14');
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
        Execute Immediate 'ALTER TABLE G_UI_ASSET_SPEC_DATA ADD WHO_MODIFIED VARCHAR2(8 CHAR)';
        EXCEPTION
        WHEN column_exists THEN
            NULL;
        END;

        BEGIN
        Execute Immediate 'ALTER TABLE G_UI_ASSET_SPEC_DATA ADD DATE_MODIFIED DATE';
        EXCEPTION
        WHEN column_exists THEN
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