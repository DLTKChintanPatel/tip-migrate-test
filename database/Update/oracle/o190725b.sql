/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/25/2019
   versions: WEB
      issue:  
       desc: 
 New Fields: Add G_NOTIFICATION_TEMPLATE table
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  trigger_does_not_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(trigger_does_not_exist, -4080);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o190725b';
  res := update_begin_step(filename, '7.10.10');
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
	  Execute Immediate 
	  'CREATE TABLE G_NOTIFICATION_TEMPLATE (
	    G_NOTIFICATION_TEMPLATE_PK NUMBER(10,0) NOT NULL,
	    DESCRIPTION VARCHAR2(100 CHAR) NOT NULL,
	    BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
	    MODULE_TYPE VARCHAR2(20 CHAR) NOT NULL,
	    SUBJECT VARCHAR2(255 CHAR),
	    FROM_EMAIL VARCHAR2(100 CHAR) NOT NULL,
	    CONTENT_MTSN NUMBER(10,0) NOT NULL,
	    REVISED_BY VARCHAR2(20 CHAR),
	    DATE_REVISED DATE
	  )'; 

	  Execute Immediate
	  'ALTER TABLE G_NOTIFICATION_TEMPLATE ADD CONSTRAINT G_NOTIFICATION_TEMPLATE_PK PRIMARY KEY (G_NOTIFICATION_TEMPLATE_PK)';
	  
	  Execute Immediate
	  'CREATE UNIQUE INDEX G_NOTIFICATION_TEMPLATE0001 ON G_NOTIFICATION_TEMPLATE (BUSINESS_UNIT,MODULE_TYPE,DESCRIPTION)';
	  
	  Execute Immediate 
	  'CREATE SEQUENCE G_NOTIFICATION_TEMPLATE_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20'; 

	  BEGIN
	  EXECUTE IMMEDIATE
		'DROP TRIGGER G_NOTIFICATION_TEMPLATE_TRG';
	  EXCEPTION 
		WHEN trigger_does_not_exist THEN NULL;
	  END;

	  BEGIN
		  Execute Immediate
		  'CREATE OR REPLACE TRIGGER G_NOTIFICATION_TEMPLATE_TRG BEFORE INSERT ON G_NOTIFICATION_TEMPLATE FOR EACH ROW WHEN ((NEW.G_NOTIFICATION_TEMPLATE_PK IS NULL) OR (NEW.G_NOTIFICATION_TEMPLATE_PK = 0)) BEGIN :NEW.G_NOTIFICATION_TEMPLATE_PK := G_NOTIFICATION_TEMPLATE_SEQ.NEXTVAL; END;';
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