/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 03/11/2022
   versions: 10.0.0.17
      issue: TWJ-7641
       desc: Added MAPPED_FIELD_REL_PK to G_CHAR_MNGMNT_BUBBLES and G_CHAR_MNGMNT_BUBBLES_HIST
 New Fields: MAPPED_FIELD_REL_PK
			 
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o220311b';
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
		Execute Immediate 'ALTER TABLE G_CHAR_MNGMNT_BUBBLES ADD MAPPED_FIELD_REL_PK NUMBER(10,0) DEFAULT 0 NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;

	  BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MNGMNT_BUBBLES_HIST ADD MAPPED_FIELD_REL_PK NUMBER(10,0) DEFAULT 0 NOT NULL';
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
