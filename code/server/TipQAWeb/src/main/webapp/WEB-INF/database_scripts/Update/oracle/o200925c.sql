/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/25/2020
   versions: WEB
      issue: TWJ-1060
       desc: Add new column DATE_EFFECTIVENESS_DUE,DFLT_EFFECTIVENESS_DAYS,USE_DATE_EFFECTIVENSS_DUE in table CORRECT, CORRECT_HIST, CA_TYPE_EXT, CA_TYPE_EXT_HIST
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200925c';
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
			Execute Immediate 'ALTER TABLE CORRECT ADD DATE_EFFECTIVENESS_DUE DATE';
		EXCEPTION
		WHEN column_exists THEN
			NULL;
		END;	

		BEGIN
			Execute Immediate'ALTER TABLE CORRECT_HIST ADD DATE_EFFECTIVENESS_DUE DATE';
		EXCEPTION
		WHEN column_exists THEN
			NULL;
		END;	

		BEGIN
			Execute Immediate 'ALTER TABLE CA_TYPE_EXT ADD DFLT_EFFECTIVENESS_DAYS NUMBER(10,0)';
		EXCEPTION
		WHEN column_exists THEN
			NULL;
		END;	

		BEGIN
			Execute Immediate 'ALTER TABLE CA_TYPE_EXT_HIST ADD DFLT_EFFECTIVENESS_DAYS NUMBER(10,0)';
		EXCEPTION
		WHEN column_exists THEN
			NULL;
		END;	

		BEGIN
			Execute Immediate 'ALTER TABLE CA_TYPE_EXT ADD USE_DATE_EFFECTIVENSS_DUE VARCHAR2(1)';
		EXCEPTION
		WHEN column_exists THEN
			NULL;
		END;	

		BEGIN
			Execute Immediate 'ALTER TABLE CA_TYPE_EXT_HIST ADD USE_DATE_EFFECTIVENSS_DUE VARCHAR2(1)';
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