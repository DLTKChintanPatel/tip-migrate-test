/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: enosis
       date: 04/11/2022
    versions: 10.0.0.17
      issue: TWJ-7708
       desc: Add R_STATUS to G_CHAR_MNGMNT_PART_NUM_REL
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o220411a';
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
		'ALTER TABLE G_CHAR_MNGMNT_PART_NUM_REL ADD R_STATUS VARCHAR2(1 char) DEFAULT ''A'' NOT NULL';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
      UPDATE G_CHAR_MNGMNT_PART_NUM_REL SET R_STATUS = 'I' 
      WHERE G_CHAR_MANAGEMENT_PK 
      IN (SELECT G_CHAR_MANAGEMENT_PK FROM G_CHAR_MANAGEMENT WHERE R_STATUS = 'I');
	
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