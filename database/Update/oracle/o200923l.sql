/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/23/2020
   versions: WEB
      issue: TWJ-1803
       desc: Add APQ_PROCESS_REPORT Table
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_list_indexed EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_list_indexed, -1408);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o200923l';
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
	  Execute Immediate
		'CREATE TABLE APQ_PROCESS_REPORT (
            APQ_RPT_TYPE VARCHAR2(20 char) NOT NULL,
            APQ_RPT_TYPE_ORDER NUMBER(10,0) NOT NULL,
            SHOW_PROCESSING VARCHAR2(1 char) NOT NULL,
            SHOW_APPROVALS VARCHAR2(1 char) NOT NULL,
            SHOW_CLOSURE VARCHAR2(1 char) NOT NULL,
            SHOW_ACTION_HIST VARCHAR2(1 char) NOT NULL,
            DFLT_LINES_HEADER NUMBER(10,0),
            DFLT_LINES_BODY NUMBER(10,0),
            DFLT_LINES_FOOTER NUMBER(10,0),
            ATTENTION VARCHAR2(30 char),
            SHOW_ATTENTION VARCHAR2(1 char) NOT NULL,
            REPORT_TITLE VARCHAR2(60 char),
            SHOW_REPORT_TITLE VARCHAR2(1 char) NOT NULL,
            INTRO_MTSN NUMBER(10,0),
            SHOW_INTRO_MTSN VARCHAR2(1 char) NOT NULL,
            CLOSE_MTSN NUMBER(10,0),
            SHOW_CLOSE_MTSN VARCHAR2(1 char) NOT NULL,
            AUTHOR VARCHAR2(40 char),
            SHOW_AUTHOR VARCHAR2(1 char) NOT NULL,
            AUTH_TITLE VARCHAR2(60 char),
            SHOW_AUTH_TITLE VARCHAR2(1 char) NOT NULL,
            BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
            SHOW_BLANK_APPROVAL VARCHAR2(1 char) NOT NULL,
            SHOW_BLANK_CLOSURE VARCHAR2(1 char) NOT NULL,
            PAGE_HEADER_MTSN NUMBER(10,0),
            PAGE_FOOTER_MTSN NUMBER(10,0),
            ADD_PAGE_HEADER VARCHAR2(1 char) NOT NULL,
            ADD_PAGE_FOOTER VARCHAR2(1 char) NOT NULL,
            APQ_PROCESS_REPORT_PK NUMBER(10,0) NOT NULL,
            CONSTRAINT APQ_PROCESS_REPORT_PK PRIMARY KEY (APQ_PROCESS_REPORT_PK)
        )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'CREATE UNIQUE INDEX APQ_PROCESS_REPORT1 ON APQ_PROCESS_REPORT (APQ_RPT_TYPE, BUSINESS_UNIT)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
    WHEN column_list_indexed THEN
    NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE  "APQ_PROCESS_REPORT_SEQ"  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER APQ_PROCESS_REPORT_TRG
			BEFORE INSERT ON APQ_PROCESS_REPORT
			FOR EACH ROW
			 WHEN ((NEW.APQ_PROCESS_REPORT_PK IS NULL) OR (NEW.APQ_PROCESS_REPORT_PK < 1)) BEGIN
			  :NEW.APQ_PROCESS_REPORT_PK := APQ_PROCESS_REPORT_SEQ.NEXTVAL;
			END;';
	EXCEPTION
	  WHEN editionable_error THEN NULL;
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