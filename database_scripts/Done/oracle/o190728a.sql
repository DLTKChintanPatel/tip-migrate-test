/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/28/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: Add NC Type settings for custom email notifications
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o190728a';
  res := update_begin_step(filename, '7.10.10');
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
		'ALTER TABLE NC_TYPE_EXT ADD NOTI_TEMPLT_WARN_USER VARCHAR2(100 CHAR) DEFAULT(''Default NC Notification Template'')';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE NC_TYPE_EXT ADD NOTI_TEMPLT_ESCALATION VARCHAR2(100 CHAR) DEFAULT(''Default NC Escalation Template'')';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE NC_TYPE_EXT ADD NOTI_TEMPLT_ASSIGNED VARCHAR2(100 CHAR) DEFAULT(''Default NC Escalation Template'')';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE NC_TYPE_EXT ADD NOTI_TEMPLT_APPROVED VARCHAR2(100 CHAR) DEFAULT(''Default NC Escalation Template'')';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE NC_TYPE_EXT ADD NOTI_TEMPLT_TASK_COMPLETED VARCHAR2(100 CHAR) DEFAULT(''Default NC Escalation Template'')';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE NC_TYPE_EXT ADD USE_EMAIL_FOR_NC VARCHAR2(1 CHAR) DEFAULT(''T'')';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE NC_TYPE_EXT ADD USE_EMAIL_FOR_APPROVED VARCHAR2(1 CHAR) DEFAULT(''T'')';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE NC_TYPE_EXT ADD USE_EMAIL_FOR_TASK_COMPLETED VARCHAR2(1 CHAR) DEFAULT(''T'')';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE NC_TYPE_EXT_HIST ADD NOTI_TEMPLT_WARN_USER VARCHAR2(100 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE NC_TYPE_EXT_HIST ADD NOTI_TEMPLT_ESCALATION VARCHAR2(100 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE NC_TYPE_EXT_HIST ADD NOTI_TEMPLT_ASSIGNED VARCHAR2(100 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE NC_TYPE_EXT_HIST ADD NOTI_TEMPLT_APPROVED VARCHAR2(100 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE NC_TYPE_EXT_HIST ADD NOTI_TEMPLT_TASK_COMPLETED VARCHAR2(100 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE NC_TYPE_EXT_HIST ADD USE_EMAIL_FOR_NC VARCHAR2(1 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE NC_TYPE_EXT_HIST ADD USE_EMAIL_FOR_APPROVED VARCHAR2(1 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE NC_TYPE_EXT_HIST ADD USE_EMAIL_FOR_TASK_COMPLETED VARCHAR2(1 CHAR)';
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
