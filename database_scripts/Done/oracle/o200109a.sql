/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 01/09/2020
   versions: 
      issue: TQ-1654
       desc: Add MACHINE_DATA_TEST_NAME column
 New Fields: 
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200109a';
  
  res := update_begin_step(filename, '10.0.0.09');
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
          'ALTER TABLE IP_COMM_CRIT ADD MACHINE_DATA_TEST_NAME VARCHAR2(40 char)';
        EXCEPTION
        WHEN column_exists THEN
          NULL;
        END;
		
		BEGIN
		  Execute Immediate
		  'ALTER TABLE IP_COMM_CRIT_HIST ADD MACHINE_DATA_TEST_NAME VARCHAR2(40 char)';
        EXCEPTION
        WHEN column_exists THEN
          NULL;
        END;
		
		BEGIN
		  Execute Immediate
          'ALTER TABLE IP_CRITERIA ADD MACHINE_DATA_TEST_NAME VARCHAR2(40 char)';
        EXCEPTION
        WHEN column_exists THEN
          NULL;
        END;
		
		BEGIN
		  Execute Immediate
          'ALTER TABLE IP_CRITERIA_HIST ADD MACHINE_DATA_TEST_NAME VARCHAR2(40 char)';
        EXCEPTION
        WHEN column_exists THEN
          NULL;
        END;
		
		BEGIN
		  Execute Immediate
          'ALTER TABLE RI_COMM_CRIT ADD MACHINE_DATA_TEST_NAME VARCHAR2(40 char)';
        EXCEPTION
        WHEN column_exists THEN
          NULL;
        END;
		
		BEGIN
		  Execute Immediate
          'ALTER TABLE RI_COMM_CRIT_HIST ADD MACHINE_DATA_TEST_NAME VARCHAR2(40 char)';
        EXCEPTION
        WHEN column_exists THEN
          NULL;
        END;
		
		BEGIN
		  Execute Immediate
          'ALTER TABLE RI_CRITERIA ADD MACHINE_DATA_TEST_NAME VARCHAR2(40 char)';
        EXCEPTION
        WHEN column_exists THEN
          NULL;
        END;
		
		BEGIN
		  Execute Immediate
          'ALTER TABLE G_UI_ELEMENTS ADD MACHINE_DATA_TEST_NAME VARCHAR2(40 char)';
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
