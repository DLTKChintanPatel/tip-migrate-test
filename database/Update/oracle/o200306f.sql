/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 03/06/2019
   versions: WEB
      issue: TQ-1936
       desc: Add BATCH_NUMBER field in SN_TRANS_HIST, SN_CUSTOM_DATA, SN_CUST_DATA_CALC_HIST and SN_TRANS_HIST_AUDIT
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200306f';
  res := update_begin_step(filename, '10.0.0.11');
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
	  Execute Immediate 'ALTER TABLE SN_TRANS_HIST ADD BATCH_NUMBER VARCHAR2(3 CHAR)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'ALTER TABLE SN_CUSTOM_DATA ADD BATCH_NUMBER VARCHAR2(3 CHAR)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'ALTER TABLE SN_CUST_DATA_CALC_HIST ADD BATCH_NUMBER VARCHAR2(3 CHAR)';
	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'ALTER TABLE SN_TRANS_HIST_AUDIT ADD BATCH_NUMBER VARCHAR2(3 CHAR)';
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