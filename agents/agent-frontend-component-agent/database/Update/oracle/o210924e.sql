/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/24/2021
   versions: 10.0.0.16
      issue: TWJ-4547
       desc: Add new table CONDTNL_FRMT_EMAIL_HIST
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	object_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(object_exists, -955);
	editionable_error EXCEPTION;
    PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210924e';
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
			execute immediate 
			'create table CONDTNL_FRMT_EMAIL_HIST (
				CONDTNL_FRMT_EMAIL_HIST_PK number(10,0) not null,
				CONDITIONAL_FORMAT_ID number(10,0) not null,
				REF_TABLE_NAME varchar2(30 char) not null,
				REF_TABLE_NAME_PK number(10,0) not null,
				PROCESSED_DATE date not null,
				CONSTRAINT CONDTNL_FRMT_EMAIL_HIST_PK PRIMARY KEY (CONDTNL_FRMT_EMAIL_HIST_PK)
			)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 'CREATE SEQUENCE CONDTNL_FRMT_EMAIL_HIST_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 'CREATE UNIQUE INDEX CONDTNL_FRMT_EMAIL_HIST001 ON CONDTNL_FRMT_EMAIL_HIST (CONDITIONAL_FORMAT_ID, REF_TABLE_NAME, REF_TABLE_NAME_PK)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 'CREATE OR REPLACE TRIGGER "CONDTNL_FRMT_EMAIL_HIST_TRG" BEFORE INSERT ON CONDTNL_FRMT_EMAIL_HIST FOR EACH ROW 
				WHEN ((NEW.CONDTNL_FRMT_EMAIL_HIST_PK IS NULL) OR (NEW.CONDTNL_FRMT_EMAIL_HIST_PK = 0)) 
				BEGIN :NEW.CONDTNL_FRMT_EMAIL_HIST_PK := CONDTNL_FRMT_EMAIL_HIST_SEQ.NEXTVAL; END;';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		  WHEN editionable_error THEN
            NULL;
		END;
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	  update_end_step(filename);
      COMMIT;
	  
    END;
  End If;
END;
/
Exit;