/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 09/04/2024
   versions: 10.19
      issue: 2062796
       desc: Add columns SEND_EMAIL_AT_STATUS_WAITING and ACTIVATE_PARALLEL_EMAIL to G_PLANNING_APPROVAL_TYPE table.
*/


DECLARE
filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o240904a';
  res := update_begin_step(filename, '10.19');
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
            'ALTER TABLE G_PLANNING_APPROVAL_TYPE ADD SEND_EMAIL_AT_STATUS_WAITING VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
              NULL;
        END;

        BEGIN
        Execute Immediate
            'ALTER TABLE G_PLANNING_APPROVAL_TYPE ADD ACTIVATE_PARALLEL_EMAIL VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
        EXCEPTION
            WHEN column_exists THEN
              NULL;
        END;
		
		BEGIN
		Execute Immediate
			'ALTER TABLE G_PLANNING_APPROVAL_TYPE ADD MFG_PLAN_NOTI_TEMPLT VARCHAR2(100 CHAR) DEFAULT(''Default Mfg. Plan Template'')';  
		EXCEPTION
			WHEN column_exists THEN
				NULL;
		END;
		
		BEGIN
		Execute Immediate
			'ALTER TABLE G_PLANNING_APPROVAL_TYPE ADD WORK_ORDER_NOTI_TEMPLT VARCHAR2(100 CHAR) DEFAULT(''Default Work Order Template'')';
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