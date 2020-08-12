/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 12/08/2020
   versions: 10.0.0.14
      issue: TWJ-606
       desc: Add new column NOTI_TEMPLT_ASSIGNED in tables CA_TYPE_EXT and CA_TYPE_EXT_HIST
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200812a';
  res := update_begin_step(filename, '10.0.0.14');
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
		'ALTER TABLE CA_TYPE_EXT ADD NOTI_TEMPLT_ASSIGNED VARCHAR2(100 char) DEFAULT(''Default CA Escalation Template'')';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

	  BEGIN
		Execute Immediate
		'ALTER TABLE CA_TYPE_EXT_HIST ADD NOTI_TEMPLT_ASSIGNED VARCHAR2(100 char) DEFAULT(''Default CA Escalation Template'')';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      Execute Immediate
	  'UPDATE CA_TYPE_EXT SET NOTI_TEMPLT_ASSIGNED = ''Default CA Escalation Template'' WHERE NOTI_TEMPLT_ASSIGNED IS NULL';

      Execute Immediate
	  'UPDATE CA_TYPE_EXT_HIST SET NOTI_TEMPLT_ASSIGNED = ''Default CA Escalation Template'' WHERE NOTI_TEMPLT_ASSIGNED IS NULL';
	  
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  
    end;
  End If;	 
END;
/