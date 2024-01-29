/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 02/14/2022
   versions: 10.0.0.17
      issue: TWJ-7542
       desc: Added APPROVAL_MTSN and ATTACH_GRP_APPR G_WORK_ORDERS and G_WORK_ORDERS_AUDIT.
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
	  Execute Immediate 'ALTER TABLE G_WORK_ORDERS ADD APPROVAL_MTSN NUMBER(10, 0)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'ALTER TABLE G_WORK_ORDERS ADD ATTACH_GRP_APPR NUMBER(10, 0)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'ALTER TABLE G_WORK_ORDERS_AUDIT ADD APPROVAL_MTSN NUMBER(10, 0)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'ALTER TABLE G_WORK_ORDERS_AUDIT ADD ATTACH_GRP_APPR NUMBER(10, 0)';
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