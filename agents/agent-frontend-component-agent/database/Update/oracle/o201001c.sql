/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 10/01/2020
   versions: 10.0.0.15
      issue: TWJ-1041
       desc: New table G_APPR_REJECT, updates to CA_TYPE_EXT and CA_TYPE_EXT_HIST, and new MD menu item access.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o201001c';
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
		'CREATE TABLE G_APPR_REJECT (
      APPR_REJECT_REASON varchar2(30 char) NOT NULL,
      APPR_REJECT_DESC varchar2(255 char),
      R_STATUS varchar2(1 char) NOT NULL,
      BUSINESS_UNIT varchar2(3 char) NOT NULL,
      APPLIES_TO_CA varchar2(1 char) NOT NULL,
		  APPLIES_TO_CH varchar2(1 char) NOT NULL,
		  APPLIES_TO_DM varchar2(1 char) NOT NULL,
		  APPLIES_TO_NC varchar2(1 char) NOT NULL,
		  REVISED_BY varchar2(8 char),
		  DATE_REVISED date,
		  G_APPR_REJECT_PK number(10,0) NOT NULL,
      CONSTRAINT G_APPR_REJECT_PK PRIMARY KEY (G_APPR_REJECT_PK)
    )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	BEGIN
	  Execute Immediate
		'CREATE UNIQUE INDEX "G_APPR_REJECT001" ON "G_APPR_REJECT" ("APPR_REJECT_REASON", "BUSINESS_UNIT")';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate 'CREATE SEQUENCE G_APPR_REJECT_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER G_APPR_REJECT_TRG BEFORE INSERT ON G_APPR_REJECT FOR EACH ROW 
		WHEN ((NEW.G_APPR_REJECT_PK IS NULL) OR (NEW.G_APPR_REJECT_PK < 1)) BEGIN :NEW.G_APPR_REJECT_PK := G_APPR_REJECT_SEQ.NEXTVAL; END;';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
    WHEN editionable_error THEN 
    NULL;
	END;
  
  BEGIN
    Execute Immediate 'ALTER TABLE CA_TYPE_EXT ADD REQ_APPR_REJECT_COMMENT VARCHAR2(1 CHAR) DEFAULT (''N'')';
  EXCEPTION
    WHEN column_exists THEN
    NULL;
  END;

  BEGIN
    Execute Immediate 'ALTER TABLE CA_TYPE_EXT ADD REQ_APPR_REJECT_REASON VARCHAR2(1 CHAR) DEFAULT (''N'')';
  EXCEPTION
    WHEN column_exists THEN
    NULL;
  END;

  BEGIN
    Execute Immediate 'ALTER TABLE CA_TYPE_EXT_HIST ADD REQ_APPR_REJECT_COMMENT VARCHAR2(1 CHAR) DEFAULT (''N'')';
  EXCEPTION
    WHEN column_exists THEN
    NULL;
  END;

  BEGIN
    Execute Immediate 'ALTER TABLE CA_TYPE_EXT_HIST ADD REQ_APPR_REJECT_REASON VARCHAR2(1 CHAR) DEFAULT (''N'')';
  EXCEPTION
    WHEN column_exists THEN
    NULL;
  END;
  
  BEGIN
    INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
    VALUES (1091, 'MD', 70, 953, 'F', 'frmApprReject', 'APPROVAL_REJECTION_REASON');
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