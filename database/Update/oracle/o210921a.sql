/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 09/21/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Create new table SN_EVENT_SEGMENT_REL
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210921a';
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
        'CREATE TABLE SN_EVENT_SEGMENT_REL (
			SN_EVENT_SEGMENT_REL_PK NUMBER(10,0) NOT NULL,
			EVENT_TYPE VARCHAR2(50 CHAR) NOT NULL,
 			BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
			ELEMENT_ID NUMBER(10,0) NOT NULL,
 			ORIG_BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
			R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A'' NOT NULL,
			WHO_MODIFIED VARCHAR2(8 CHAR) NOT NULL,
			DATE_MODIFIED DATE NOT NULL,
			APPLIES_TO_EVENT VARCHAR2(1 CHAR) DEFAULT ''T'' NOT NULL,
			CONSTRAINT SN_EVENT_SEGMENT_REL_PK PRIMARY KEY (SN_EVENT_SEGMENT_REL_PK)
		)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
        
        BEGIN
          Execute Immediate 'CREATE UNIQUE INDEX SN_EVENT_SEGMENT_REL001 ON SN_EVENT_SEGMENT_REL (EVENT_TYPE, BUSINESS_UNIT, ELEMENT_ID, ORIG_BUSINESS_UNIT)';
        EXCEPTION
          WHEN object_exists THEN
                NULL;
        END;

        BEGIN
          Execute Immediate 'CREATE SEQUENCE SN_EVENT_SEGMENT_REL_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
        EXCEPTION
          WHEN object_exists THEN
                NULL;
        END;

        BEGIN
          Execute Immediate
                'CREATE OR REPLACE TRIGGER SN_EVENT_SEGMENT_REL_TRG
                 BEFORE INSERT ON SN_EVENT_SEGMENT_REL
                 FOR EACH ROW 
                   WHEN ((NEW.SN_EVENT_SEGMENT_REL_PK IS NULL) OR (NEW.SN_EVENT_SEGMENT_REL_PK < 1)) BEGIN
                     :NEW.SN_EVENT_SEGMENT_REL_PK := SN_EVENT_SEGMENT_REL_SEQ.NEXTVAL;
                 END;';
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
    commit;

    end;
  End If;
END;
/
Exit;
