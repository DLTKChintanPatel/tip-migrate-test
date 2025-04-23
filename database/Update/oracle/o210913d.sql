/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/13/2021
   versions: 10.0.0.16
      issue: TWJ-2291
       desc: New Table CM_PWADMIN
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210913d';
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
		'CREATE TABLE CM_PWADMIN (
      SECURITY_GROUP VARCHAR2(10 CHAR)   NOT NULL,
      BUSINESS_UNIT VARCHAR2(3 CHAR)   NOT NULL,
      MOD_SPECIFIC_MOTD VARCHAR2(1 CHAR)   NOT NULL,
      ALLOW_DOCUMENT_CREATION VARCHAR2(1 CHAR)   NOT NULL,
	  ALLOW_CA_DOCUMENT_CREATION VARCHAR2(1 CHAR)   NOT NULL,
      ALW_APPR_GROUP_ADD VARCHAR2(1 CHAR)   NOT NULL,
      APPR_OVERRIDE VARCHAR2(1 CHAR)   NOT NULL,
      ALW_REASSIGN VARCHAR2(1 CHAR)   NOT NULL,
      ALW_RVRS_RVS_OTHER VARCHAR2(1 CHAR)   NOT NULL,
      ALW_RVRS_RVS_CLS VARCHAR2(1 CHAR)   NOT NULL,
      ALLOW_PROC_NEW VARCHAR2(1 CHAR)   NOT NULL,
      ALLOW_PROC_WP VARCHAR2(1 CHAR)   NOT NULL,
      ALLOW_PROC_WCL VARCHAR2(1 CHAR)   NOT NULL,
      ALLOW_SUBSCRIBE_OWN_LOGIN VARCHAR2(1 CHAR)   NOT NULL,
      ALLOW_SUBSCRIBE_ALL_LOGIN VARCHAR2(1 CHAR)   NOT NULL,
      CM_PWADMIN_PK NUMBER(10,0) NOT NULL,
      CONSTRAINT CM_PWADMIN_PK PRIMARY KEY (CM_PWADMIN_PK)
    )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	BEGIN
	  Execute Immediate
		'CREATE  UNIQUE INDEX CM_PWADMIN001 ON CM_PWADMIN (  SECURITY_GROUP , BUSINESS_UNIT  )';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;

	
	BEGIN
	  Execute Immediate 'CREATE SEQUENCE CM_PWADMIN_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';
	EXCEPTION
	  WHEN object_exists THEN
		NULL;
	END;
	
	BEGIN
	  Execute Immediate
		'CREATE OR REPLACE TRIGGER CM_PWADMIN_TRG BEFORE INSERT ON CM_PWADMIN FOR EACH ROW 
		WHEN ((NEW.CM_PWADMIN_PK IS NULL) OR (NEW.CM_PWADMIN_PK < 1)) BEGIN :NEW.CM_PWADMIN_PK := CM_PWADMIN_SEQ.NEXTVAL; END;';
	EXCEPTION
	  WHEN object_exists THEN NULL;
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