/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-6084
       desc: Add MAT_HANDLING_LIFE_EXP_DATE and REM_HANDLING_LIFE_MIN_CURE in IM_MATERIAL_ALLOCATION
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o211124e';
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
		Execute Immediate 'ALTER TABLE IM_MATERIAL_ALLOCATION ADD MAT_HANDLING_LIFE_EXP_DATE DATE NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE IM_MATERIAL_ALLOCATION ADD REM_HANDLING_LIFE_MIN_CURE NUMBER(10,0) NULL';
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
