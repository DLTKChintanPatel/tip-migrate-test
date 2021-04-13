/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 01/15/2021
   versions: 10.0.0.15
   issue: TWJ-3254
   desc: Increase Personnel ID to 50 character
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  
BEGIN
  filename := 'o210115b';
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
		Execute Immediate 'ALTER TABLE AC_IDS MODIFY PERSONNEL_ID VARCHAR2(50 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;
	 
    BEGIN
		Execute Immediate 'ALTER TABLE AC_IDS_AUDIT MODIFY PERSONNEL_ID VARCHAR2(50 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;

    BEGIN
      Execute Immediate 'ALTER TABLE CA_ENVIRONMENT_POPUP MODIFY PERSONNEL_ID VARCHAR2(50 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;
	   
		BEGIN
      Execute Immediate 'ALTER TABLE CA_ENVIRONMENT_WITNESS MODIFY PERSONNEL_ID VARCHAR2(50 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;

		BEGIN
      Execute Immediate 'ALTER TABLE STG_PERSONNEL MODIFY PERSONNEL_ID VARCHAR2(50 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;
	 	  
		BEGIN
      Execute Immediate 'ALTER TABLE STG_PERSONNEL_BUM MODIFY PERSONNEL_ID VARCHAR2(50 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;
		
		BEGIN
      Execute Immediate 'ALTER TABLE STG_PERSONNEL_BUM_JOB MODIFY PERSONNEL_ID VARCHAR2(50)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;
		
		BEGIN
      Execute Immediate 'ALTER TABLE G_HOST_TRANS MODIFY PERSONNEL_ID VARCHAR2(50)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;
		
		BEGIN
      Execute Immediate 'ALTER TABLE TM_CLASS_SCHEDULE MODIFY PERSONNEL_ID VARCHAR2(50 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;

    BEGIN
      Execute Immediate 'ALTER TABLE TM_CLASS_SCHEDULE_HIST MODIFY PERSONNEL_ID VARCHAR2(50 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;

		BEGIN
      Execute Immediate 'ALTER TABLE TM_PERSONNEL MODIFY PERSONNEL_ID VARCHAR2(50 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;
        
		BEGIN
      Execute Immediate 'ALTER TABLE TM_PERSONNEL_AUDIT MODIFY PERSONNEL_ID VARCHAR2(50 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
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