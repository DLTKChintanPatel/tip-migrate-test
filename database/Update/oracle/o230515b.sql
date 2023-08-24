/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: mwi
       date: 04/05/2023
   versions: 10.0.0.17
      issue: TWJ-8671
       desc: Add new fields SUPPRESS_HOST_DEALLOCATION and REASON_CODE
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  
BEGIN
  filename := 'o230515b';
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
            
      BEGIN
		Execute Immediate
		'ALTER TABLE TCM_ALLOC_STAT ADD SUPPRESS_HOST_DEALLOCATION VARCHAR2(1 CHAR) DEFAULT(''F'') NOT NULL';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE IM_MATERIAL_ALLOCATION ADD REASON_CODE VARCHAR2(100 CHAR)';  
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