/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/14/2021
   versions: 10.0.0.16
      issue: TWJ-2322
       desc: Added INSPECTION_TYPE, UOM_TYPE fields to G_CHAR_MANAGEMENT and G_CHARMANAGEMENT_HIST
 New Fields: INSPECTION_TYPE
             UOM_TYPE
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o211014a';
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
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT ADD INSPECTION_TYPE VARCHAR2(2 CHAR)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD INSPECTION_TYPE VARCHAR2(2 CHAR)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;


	  BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT ADD UOM_TYPE VARCHAR2(1 CHAR)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD UOM_TYPE VARCHAR2(1 CHAR)';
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
