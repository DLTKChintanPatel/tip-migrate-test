/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/06/2020
   versions: 10.0.0.11
      issue: TQ-1631
       desc: remove mtsn fields and add text fields in STG_NC_DETAIL
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o200312a';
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
		  Execute Immediate 'ALTER TABLE STG_NC_DETAIL DROP COLUMN NCLINE_MTSN';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_NC_DETAIL DROP COLUMN CORRECT_MTSN';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_NC_DETAIL DROP COLUMN CAUSE_MTSN';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_NC_DETAIL DROP COLUMN DISP_MTSN';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_NC_DETAIL DROP COLUMN CLOSE_MTSN';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_NC_DETAIL ADD NC_DESC CLOB';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_NC_DETAIL ADD NC_DESC CLOB';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_NC_DETAIL ADD NC_DESC CLOB';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_NC_DETAIL ADD NC_DESC CLOB';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_NC_DETAIL ADD NC_DESC CLOB';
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