/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/12/2019
    versions: 10.0.0.09
      issue: TQ-1574
       desc: N/A
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o191230a';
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
	  Begin
			Execute Immediate
			'CREATE TABLE AC_ID_ASSOCIATION (
				LOGINID varchar2(8 char) NOT NULL,
				ASSOCIATION varchar2(8 char) NOT NULL,
				ASSOCIATION_TYPE varchar2(12 char) NOT NULL,
				AC_ID_ASSOCIATION_PK number(10,0) NOT NULL,
				DATE_MODIFIED date,
				WHO_MODIFIED varchar2(8 char),
				CONSTRAINT AC_ID_ASSOCIATION_PK PRIMARY KEY (AC_ID_ASSOCIATION_PK)
			)';

			Execute Immediate
			'CREATE UNIQUE INDEX AC_ID_ASSOCIATION001 ON AC_ID_ASSOCIATION (ASSOCIATION, ASSOCIATION_TYPE)';

			Execute Immediate
			'CREATE SEQUENCE AC_ID_ASSOCIATION_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';

			Execute Immediate
			'CREATE OR REPLACE TRIGGER AC_ID_ASSOCIATION_SEQ_TR BEFORE INSERT ON AC_ID_ASSOCIATION FOR EACH ROW WHEN ((NEW.AC_ID_ASSOCIATION_PK IS NULL) OR (NEW.AC_ID_ASSOCIATION_PK < 1)) BEGIN :NEW.AC_ID_ASSOCIATION_PK := AC_ID_ASSOCIATION_SEQ.NEXTVAL; END;';
		exception
		  WHEN already_exists THEN
			NULL;
		end;

		Begin
			Execute Immediate
			'CREATE TABLE AC_ID_ASSOCIATION_AUDIT (
				LOGINID varchar2(8 char) NOT NULL,
				ASSOCIATION varchar2(8 char) NOT NULL,
				ASSOCIATION_TYPE varchar2(12 char) NOT NULL,
				AC_ID_ASSOCIATION_AUDIT_PK number(10,0) NOT NULL,
				DATE_MODIFIED date,
				WHO_MODIFIED varchar2(8 char),
				RECORD_STATUS varchar2(10 char),
				CONSTRAINT AC_ID_ASSOCIATION_AUDIT_PK PRIMARY KEY (AC_ID_ASSOCIATION_AUDIT_PK)
			)';

			Execute Immediate
			'CREATE SEQUENCE AC_ID_ASSOCIATION_AUDIT_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';

			Execute Immediate
			'CREATE OR REPLACE TRIGGER AC_ID_ASSOCIATION_AUDIT_SEQ_TR BEFORE INSERT ON AC_ID_ASSOCIATION_AUDIT FOR EACH ROW WHEN ((NEW.AC_ID_ASSOCIATION_AUDIT_PK IS NULL) OR (NEW.AC_ID_ASSOCIATION_AUDIT_PK < 1)) BEGIN :NEW.AC_ID_ASSOCIATION_AUDIT_PK := AC_ID_ASSOCIATION_AUDIT_SEQ.NEXTVAL; END;';
		exception
		  WHEN already_exists THEN
			NULL;
		end;

		Execute Immediate
		'INSERT INTO AC_ID_ASSOCIATION (LOGINID, ASSOCIATION, ASSOCIATION_TYPE, DATE_MODIFIED, WHO_MODIFIED) SELECT LOGINID, PART_BUYER, ''BUYER'', DATE_MODIFIED, WHO_MODIFIED FROM AC_IDS WHERE PART_BUYER IS NOT NULL';

		Execute Immediate
		'INSERT INTO AC_ID_ASSOCIATION (LOGINID, ASSOCIATION, ASSOCIATION_TYPE, DATE_MODIFIED, WHO_MODIFIED) SELECT LOGINID, PART_ENGINEER, ''ENGINEER'', DATE_MODIFIED, WHO_MODIFIED FROM AC_IDS WHERE PART_ENGINEER IS NOT NULL';

		Execute Immediate
		'INSERT INTO AC_ID_ASSOCIATION (LOGINID, ASSOCIATION, ASSOCIATION_TYPE, DATE_MODIFIED, WHO_MODIFIED) SELECT LOGINID, PART_PLANNER, ''PLANNER'', DATE_MODIFIED, WHO_MODIFIED FROM AC_IDS WHERE PART_PLANNER IS NOT NULL';

		Execute Immediate
		'INSERT INTO AC_ID_ASSOCIATION_AUDIT (LOGINID, ASSOCIATION, ASSOCIATION_TYPE, DATE_MODIFIED, WHO_MODIFIED, RECORD_STATUS) SELECT LOGINID, ASSOCIATION, ASSOCIATION_TYPE, DATE_MODIFIED, WHO_MODIFIED, ''ADDED'' FROM AC_ID_ASSOCIATION';
	  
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

