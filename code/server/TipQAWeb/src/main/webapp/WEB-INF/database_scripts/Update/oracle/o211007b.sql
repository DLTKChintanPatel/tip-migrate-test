/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 10/07/2021
   versions: 10.0.0.16
      issue: TWJ-2291
       desc: New column SEND_TASK_EMAIL_APPROVED, USE_EMAIL_FOR_CM and USING_CA_TRACE in Table CM_TYPE and CM_TYPE_HIST
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o211007b';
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
		Execute Immediate 'ALTER TABLE CM_TYPE ADD SEND_TASK_EMAIL_APPROVED VARCHAR2(1 CHAR) DEFAULT ''T'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE CM_TYPE_HIST ADD SEND_TASK_EMAIL_APPROVED VARCHAR2(1 CHAR) DEFAULT ''T'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE CM_TYPE ADD USE_EMAIL_FOR_CM VARCHAR2(1 CHAR) DEFAULT ''T'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE CM_TYPE_HIST ADD USE_EMAIL_FOR_CM VARCHAR2(1 CHAR) DEFAULT ''T'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;

	  BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE CM_TYPE ADD USING_CA_TRACE VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE CM_TYPE_HIST ADD USING_CA_TRACE VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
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
