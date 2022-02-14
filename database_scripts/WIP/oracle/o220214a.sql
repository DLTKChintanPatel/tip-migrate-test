/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 02/14/2022
   versions: 10.0.0.17
      issue: TWJ-6397
       desc: New column LOCK_PROGRAM_FLD in Table DM_TYPE_EXT and DM_TYPE_EXT_HIST and
	   		 New column PROGRAM_VALIDATE in Table G_UI_ELEMENTS and
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o220214a';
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
		Execute Immediate 'ALTER TABLE DM_TYPE_EXT ADD LOCK_PROGRAM_FLD VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE DM_TYPE_EXT_HIST ADD LOCK_PROGRAM_FLD VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE DM_TYPE_EXT ADD PROGRAM_VALIDATE VARCHAR2(1 CHAR) DEFAULT ''O'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE DM_TYPE_EXT_HIST ADD PROGRAM_VALIDATE VARCHAR2(1 CHAR) DEFAULT ''O'' NOT NULL';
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
