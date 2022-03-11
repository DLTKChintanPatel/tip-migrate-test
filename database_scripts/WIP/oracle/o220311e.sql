/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 03/11/2022
   versions: 10.0.0.17
      issue: TWJ-7641
       desc: Drop PART_NUMBER and PART_REVISION column from G_CHAR_MANAGEMENT and G_CHAR_MANAGEMENT_HIST table
             Drop index G_CHAR_MANAGEMENT001 and G_CHAR_MANAGEMENT_HIST001 from G_CHAR_MANAGEMENT and G_CHAR_MANAGEMENT_HIST table
             Create new index G_CHAR_MANAGEMENT001 and G_CHAR_MANAGEMENT_HIST001 in G_CHAR_MANAGEMENT and G_CHAR_MANAGEMENT_HIST table
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  object_exists EXCEPTION;
  object_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
BEGIN
  filename := 'o220311e';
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
        Execute Immediate 'DROP INDEX G_CHAR_MANAGEMENT001';
      EXCEPTION
	    WHEN object_not_exists THEN
	      NULL;
      END;

    BEGIN
        Execute Immediate 'DROP INDEX G_CHAR_MANAGEMENT_HIST001';
      EXCEPTION
	    WHEN object_not_exists THEN
	      NULL;
      END;
        
      BEGIN
        Execute Immediate 'CREATE UNIQUE INDEX G_CHAR_MANAGEMENT001 ON G_CHAR_MANAGEMENT (DRAWING_NO, DRAWING_REV, BUSINESS_UNIT)';
      EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;
     BEGIN
        Execute Immediate 'CREATE UNIQUE INDEX G_CHAR_MANAGEMENT_HIST001 ON G_CHAR_MANAGEMENT_HIST (DRAWING_NO, DRAWING_REV, BUSINESS_UNIT, REVISION)';
      EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;

	  BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT DROP COLUMN PART_NUMBER';
	  EXCEPTION
	    WHEN column_not_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT_HIST DROP COLUMN PART_NUMBER';
	  EXCEPTION
	    WHEN column_not_exists THEN
		  NULL;
	  END;
	  
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT DROP COLUMN PART_REVISION';
	  EXCEPTION
	    WHEN column_not_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT_HIST DROP COLUMN PART_REVISION';
	  EXCEPTION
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
