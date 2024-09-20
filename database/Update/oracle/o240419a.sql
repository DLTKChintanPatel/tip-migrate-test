/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 04/19/2024
   versions: 10.19
      issue: 2119467
       desc: Added 6 new columns(CHANGE_EVENT_PARENT_WORK_ORDER, BLD_INVT_ABBRV, BLD_PROJ_ABBRV, SASY_INVT_ABBRV, RM_INVT_ABBRV, CS_INVT_ABBRV) to G_WORK_ORDERS_AUDIT table.
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o240419a';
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
	  Execute Immediate 'ALTER TABLE G_WORK_ORDERS_AUDIT ADD CHANGE_EVENT_PARENT_WORK_ORDER VARCHAR2(50 CHAR)';
	EXCEPTION
	  WHEN column_exists THEN
	    NULL;
	END;	

	BEGIN
	  Execute Immediate 'ALTER TABLE G_WORK_ORDERS_AUDIT ADD BLD_INVT_ABBRV VARCHAR2(20 CHAR)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'ALTER TABLE G_WORK_ORDERS_AUDIT ADD BLD_PROJ_ABBRV VARCHAR2(6 CHAR)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'ALTER TABLE G_WORK_ORDERS_AUDIT ADD SASY_INVT_ABBRV VARCHAR2(20 CHAR)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'ALTER TABLE G_WORK_ORDERS_AUDIT ADD RM_INVT_ABBRV VARCHAR2(20 CHAR)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'ALTER TABLE G_WORK_ORDERS_AUDIT ADD CS_INVT_ABBRV VARCHAR2(20 CHAR)';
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