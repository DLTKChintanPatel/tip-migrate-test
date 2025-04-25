/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 06/01/2022
   versions: WEB
      issue: TWJ-8052
       desc: Create a temporary table G_SKILL_LEVEL_OVERRIDE_2 and move all G_SKILL_LEVEL_OVERRIDE table data to new table
	   		 Finally delete G_SKILL_LEVEL_OVERRIDE table and rename DM_CUSTOM_DATA_2 table as G_SKILL_LEVEL_OVERRIDE
			 We needed to do that because old table primary key column was not identity column
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  trigger_does_not_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(trigger_does_not_exist, -4080);


BEGIN
  filename := 'o220601b';
  res := update_begin_step(filename, '10.0.0.17');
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
		  EXECUTE IMMEDIATE
			'DROP TRIGGER G_SKILL_LEVEL_OVERRIDE_TRG';
		  EXCEPTION 
			WHEN trigger_does_not_exist THEN
				NULL;
		END;
		
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
      commit;
    end;
  End If;	 
END;
/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  trigger_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(trigger_exist, -4095);
  trigger_does_not_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(trigger_does_not_exist, -4080);
  sequence_dose_not_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(sequence_dose_not_exist, -2289);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o220601b';
  res := update_begin_step(filename, '10.0.0.17');
  if res = 0 then 
	
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
	BEGIN
		execute immediate 
		'CREATE TABLE G_SKILL_LEVEL_OVERRIDE_2 (
			SKILL_LEVEL_OVR_PK NUMBER(10,0) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
			DATE_APPROVED DATE NOT NULL,
			WHO_APPROVED VARCHAR2(8 CHAR) NOT NULL,
			OVERRIDDEN_FOR VARCHAR2(8 CHAR) NOT NULL,
			MOD_LINK_FROM VARCHAR2(20 CHAR) NOT NULL,
			MOD_LINK_PK NUMBER(10,0) NOT NULL,
			MOD_LINK_REV NUMBER(10,0) NULL,
			OVERRIDE_MTSN NUMBER(10,0) NOT NULL,
			OVERRIDE_ATTACHMENT_GRP NUMBER(10,0) NOT NULL,
			CONSTRAINT SKILL_LEVEL_OVR_PK PRIMARY KEY (SKILL_LEVEL_OVR_PK)
		)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
		Execute Immediate 
		'CREATE SEQUENCE G_SKILL_LEVEL_OVERRIDE_SEQ  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate
			'CREATE OR REPLACE TRIGGER G_SKILL_LEVEL_OVERRIDE_TRG BEFORE INSERT ON G_SKILL_LEVEL_OVERRIDE_2 FOR EACH ROW WHEN ((NEW.SKILL_LEVEL_OVR_PK IS NULL) OR (NEW.SKILL_LEVEL_OVR_PK < 1))  BEGIN :NEW.SKILL_LEVEL_OVR_PK :=  G_SKILL_LEVEL_OVERRIDE_SEQ.NEXTVAL;END;';
		  EXCEPTION
			  WHEN trigger_exist OR object_exists THEN NULL;
			  WHEN editionable_error THEN NULL;
		END;
		
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
      commit;
  End If;	 
END;
/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
  filename := 'o220601b';
  res := update_begin_step(filename, '10.0.0.17');
  if res = 0 then
    Begin
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
	BEGIN
		execute immediate 
		'INSERT INTO G_SKILL_LEVEL_OVERRIDE_2 (BUSINESS_UNIT, DATE_APPROVED, WHO_APPROVED, OVERRIDDEN_FOR, MOD_LINK_FROM, MOD_LINK_PK, MOD_LINK_REV, OVERRIDE_MTSN, OVERRIDE_ATTACHMENT_GRP)
		SELECT BUSINESS_UNIT, DATE_APPROVED, WHO_APPROVED, OVERRIDDEN_FOR, MOD_LINK_FROM, MOD_LINK_PK, MOD_LINK_REV, OVERRIDE_MTSN, OVERRIDE_ATTACHMENT_GRP
		FROM G_SKILL_LEVEL_OVERRIDE';
		EXCEPTION
		  WHEN table_not_exists THEN
			NULL;
		END;
		
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
      commit;
    end;
  End If;	 
END;
/



DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
  filename := 'o220601b';
  res := update_begin_step(filename, '10.0.0.17');
  if res = 0 then
    Begin
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
	BEGIN
		execute immediate 
		'DROP TABLE G_SKILL_LEVEL_OVERRIDE';
		EXCEPTION
		  WHEN table_not_exists THEN
			NULL;
		END;
		
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
      commit;
    end;
  End If;	 
END;
/


DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
  filename := 'o220601b';
  res := update_begin_step(filename, '10.0.0.17');
  if res = 0 then
    Begin
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
		BEGIN
		EXECUTE IMMEDIATE
			'alter table G_SKILL_LEVEL_OVERRIDE_2 rename to G_SKILL_LEVEL_OVERRIDE';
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