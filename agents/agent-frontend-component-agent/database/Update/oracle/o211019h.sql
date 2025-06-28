/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 10/19/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Add SN_LOG_EVENT_HIST Table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o211019h';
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
	  Execute Immediate
		'CREATE TABLE SN_LOG_EVENT_HIST (
            UUID varchar2(36 char) NOT NULL,
			PART_NUMBER varchar2(50 char) NOT NULL,
			SERIAL_NUMBER varchar2(40 char) NOT NULL,
			WORK_ORDER varchar2(50 char),
			EVENT_TYPE varchar2(50 char) NOT NULL,
			EVENT_REVISION number(10, 0) NOT NULL,
			EVENT_DATE date NOT NULL,
			INTERVAL_ITEM_HOURS number(10, 0) NOT NULL,
			INCR_INTERVAL_ITEM_USE varchar2(1 char) DEFAULT (''F'') NOT NULL,
			COMMENTS_MTSN number(10, 0),
			ATTACHMENT_GRP number(10, 0) DEFAULT (0) NOT NULL,
			R_STATUS varchar2(1 char) DEFAULT (''A'') NOT NULL,
			BUSINESS_UNIT varchar2(3 char) NOT NULL,
			WHO_MODIFIED varchar2(8 char) NOT NULL,
			DATE_MODIFIED date NOT NULL,
			REVISION number(10, 0) NOT NULL,
            SN_LOG_EVENT_PK number(10,0) NOT NULL,
            SN_LOG_EVENT_HIST_PK number(10,0) NOT NULL,
            CONSTRAINT SN_LOG_EVENT_HIST_PK PRIMARY KEY (SN_LOG_EVENT_HIST_PK)
        )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate 'CREATE INDEX SN_LOG_EVENT_HIST001 ON SN_LOG_EVENT_HIST (PART_NUMBER, SERIAL_NUMBER, WORK_ORDER, EVENT_TYPE, BUSINESS_UNIT, REVISION)';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE "SN_LOG_EVENT_HIST_SEQ"  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER SN_LOG_EVENT_HIST_TRG
			BEFORE INSERT ON SN_LOG_EVENT_HIST
			FOR EACH ROW
			 WHEN ((NEW.SN_LOG_EVENT_HIST_PK IS NULL) OR (NEW.SN_LOG_EVENT_HIST_PK < 1)) BEGIN
			  :NEW.SN_LOG_EVENT_HIST_PK := SN_LOG_EVENT_HIST_SEQ.NEXTVAL;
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