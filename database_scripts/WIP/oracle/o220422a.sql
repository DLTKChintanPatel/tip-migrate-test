/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: enosis
       date: 04/11/2022
    versions: 10.0.0.17
      issue: TWJ-7708
       desc: Set R_STATUS to 'I' for G_CHAR_MNGMNT_PART_NUM_REL records for which G_CHAR_MANAGEMENT
       record is inactive
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o220422a';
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
		'UPDATE G_CHAR_MNGMNT_PART_NUM_REL SET R_STATUS = ''I'' 
        WHERE G_CHAR_MANAGEMENT_PK 
        IN (SELECT G_CHAR_MANAGEMENT_PK FROM G_CHAR_MANAGEMENT WHERE R_STATUS = ''I'')' 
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