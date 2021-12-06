/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/06/2021
   versions: 10.0.0.16
      issue: TWJ-6284
       desc: Added 5 new columns(BLD_INVT_ABBRV, BLD_PROJ_ABBRV, SASY_INVT_ABBRV, RM_INVT_ABBRV, CS_INVT_ABBRV) to STG_WORK_ORDER and G_WORK_ORDERS.
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o211206g';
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
	  Execute Immediate 'ALTER TABLE STG_WORK_ORDER ADD BLD_INVT_ABBRV VARCHAR2(20 CHAR)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'ALTER TABLE STG_WORK_ORDER ADD BLD_PROJ_ABBRV VARCHAR2(6 CHAR)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'ALTER TABLE STG_WORK_ORDER ADD SASY_INVT_ABBRV VARCHAR2(20 CHAR)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'ALTER TABLE STG_WORK_ORDER ADD RM_INVT_ABBRV VARCHAR2(20 CHAR)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'ALTER TABLE STG_WORK_ORDER ADD CS_INVT_ABBRV VARCHAR2(20 CHAR)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
	
	
	BEGIN
	  Execute Immediate 'ALTER TABLE G_WORK_ORDERS ADD BLD_INVT_ABBRV VARCHAR2(20 CHAR)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'ALTER TABLE G_WORK_ORDERS ADD BLD_PROJ_ABBRV VARCHAR2(6 CHAR)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'ALTER TABLE G_WORK_ORDERS ADD SASY_INVT_ABBRV VARCHAR2(20 CHAR)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'ALTER TABLE G_WORK_ORDERS ADD RM_INVT_ABBRV VARCHAR2(20 CHAR)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'ALTER TABLE G_WORK_ORDERS ADD CS_INVT_ABBRV VARCHAR2(20 CHAR)';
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