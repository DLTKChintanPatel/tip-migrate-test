/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 11/17/2020
   versions: 10.0.0.15
      issue: TWJ-2047
       desc: TIPQA WEB: Ability to exclude NC letters from an As-Built Report
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o201117a';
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
		  Execute Immediate 'ALTER TABLE NCLINE_D ADD CUSTOMER_REPORTABLE VARCHAR2(1 char) DEFAULT ''T''';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		Execute Immediate 'UPDATE NCLINE_D SET CUSTOMER_REPORTABLE = ''T''';
		
		BEGIN
		  Execute Immediate 'ALTER TABLE NCLINE_D_HIST ADD CUSTOMER_REPORTABLE VARCHAR2(1 char) DEFAULT ''T''';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		Execute Immediate 'UPDATE NCLINE_D_HIST SET CUSTOMER_REPORTABLE = ''T''';
		
		BEGIN
		  Execute Immediate 'ALTER TABLE NC_TYPE ADD EDIT_REPORTABLE_ON_DISP_TAB VARCHAR2(1 char) DEFAULT ''F''';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		Execute Immediate 'UPDATE NC_TYPE SET EDIT_REPORTABLE_ON_DISP_TAB = ''F''';
		
		BEGIN
		  Execute Immediate 'ALTER TABLE NC_TYPE_HIST ADD EDIT_REPORTABLE_ON_DISP_TAB VARCHAR2(1 char) DEFAULT ''F''';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		Execute Immediate 'UPDATE NC_TYPE_HIST SET EDIT_REPORTABLE_ON_DISP_TAB = ''F''';
		
		BEGIN
		  Execute Immediate 'ALTER TABLE NC_PROCESS_REPORT ADD DFLT_CUSTOMER_REPORTABLE VARCHAR2(1 char) DEFAULT ''F''';
		EXCEPTION
		  WHEN column_exists THEN
			NULL;
		END;
		
		Execute Immediate 'UPDATE NC_PROCESS_REPORT SET DFLT_CUSTOMER_REPORTABLE = ''F''';
		
        BEGIN
		  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES (961, 'CUSTOMER_REPORTABLE', 'NC_LINE_GROUP', 'trueFalse', 'NCLINE_D.CUSTOMER_REPORTABLE');
	    EXCEPTION
		  WHEN DUP_VAL_ON_INDEX THEN
			NULL;
		END;

        BEGIN
		  INSERT INTO Q_TYPE_FIELDS ( Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME) VALUES ('NC', 961, 65, 'trueFalse');
        EXCEPTION
		  WHEN DUP_VAL_ON_INDEX THEN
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