/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 09/11/2020
   versions: 10.0.0.15
      issue: TWJ-969
       desc: Add date capture and alpha-numeric data capture columns to IP_CRITERIA, IP_CRITERIA_HIST, and IP_NUM_RESULT tables
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200911b';
  res := update_begin_step(filename, '10.0.0.15');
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
      EXECUTE IMMEDIATE 'ALTER TABLE IP_CRITERIA ADD VALIDATE_ALPHANUM_VAL VARCHAR2(1 CHAR) NULL';
    EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
    
    BEGIN
      EXECUTE IMMEDIATE 'ALTER TABLE IP_CRITERIA ADD ALPHA_NUMERIC_TARGET VARCHAR2(50 CHAR) NULL';
    EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
    
    BEGIN
      EXECUTE IMMEDIATE 'ALTER TABLE IP_CRITERIA ADD CONFIGURATION_REPORTABLE VARCHAR2(1 CHAR) NULL';
    EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
    
    BEGIN
      EXECUTE IMMEDIATE 'ALTER TABLE IP_CRITERIA_HIST ADD VALIDATE_ALPHANUM_VAL VARCHAR2(1 CHAR) NULL';
    EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
    
    BEGIN
      EXECUTE IMMEDIATE 'ALTER TABLE IP_CRITERIA_HIST ADD ALPHA_NUMERIC_TARGET VARCHAR2(50 CHAR) NULL';
    EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
    
    BEGIN
      EXECUTE IMMEDIATE 'ALTER TABLE IP_CRITERIA_HIST ADD CONFIGURATION_REPORTABLE VARCHAR2(1 CHAR) NULL';
    EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
    
    BEGIN
      EXECUTE IMMEDIATE 'ALTER TABLE IP_NUM_RESULT ADD DATE_CAPTURE DATE NULL';
    EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
    
    BEGIN
      EXECUTE IMMEDIATE 'ALTER TABLE IP_NUM_RESULT ADD DATA_COLLECTION VARCHAR2(50 CHAR) NULL';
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
