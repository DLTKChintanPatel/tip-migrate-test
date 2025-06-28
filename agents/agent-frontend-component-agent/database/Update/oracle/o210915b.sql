/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 09/15/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Create new table G_ITEM_MASTER_REL_SEGMENT
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
	PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210915b';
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
        'CREATE TABLE G_ITEM_MASTER_REL_SEGMENT (
			G_ITEM_MASTER_REL_SEGMENT_PK NUMBER(10,0) NOT NULL,
			PART_NUMBER VARCHAR2(50 CHAR) NOT NULL,
 			BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
			ELEMENT_ID NUMBER(10, 0) NOT NULL,
 			ORIG_BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
			R_STATUS VARCHAR2(1 CHAR) DEFAULT ''A'' NOT NULL,
			INTERVAL_HOURS NUMBER(10, 0) DEFAULT 0 NOT NULL,
			INTERVAL_HOURS_WARN NUMBER(10, 0) DEFAULT 0 NOT NULL,
			LIFE_LIMIT_HOURS NUMBER(10, 0) DEFAULT 0 NOT NULL,
			LIFE_HOURS_WARN NUMBER(10, 0) DEFAULT 0 NOT NULL,
			INTERVAL_USE NUMBER(10, 0) DEFAULT 0 NOT NULL,
			INTERVAL_USE_WARN NUMBER(10, 0) DEFAULT 0 NOT NULL,
			LIFE_LIMIT_USE NUMBER(10, 0) DEFAULT 0 NOT NULL,
			LIFE_USE_WARN NUMBER(10, 0) DEFAULT 0 NOT NULL,
			LIFE_USE NUMBER(10, 0) DEFAULT 0 NOT NULL,
			WHO_MODIFIED VARCHAR2(8 CHAR) NOT NULL,
			DATE_MODIFIED DATE NOT NULL,
			CONSTRAINT G_ITEM_MASTER_REL_SEGMENT_PK PRIMARY KEY (G_ITEM_MASTER_REL_SEGMENT_PK)
		)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
        
        BEGIN
          Execute Immediate 'CREATE UNIQUE INDEX G_ITEM_MASTER_REL_SEGMENT001 ON G_ITEM_MASTER_REL_SEGMENT (PART_NUMBER, BUSINESS_UNIT, ELEMENT_ID, ORIG_BUSINESS_UNIT)';
        EXCEPTION
          WHEN object_exists THEN
                NULL;
        END;

        BEGIN
          Execute Immediate 'CREATE SEQUENCE G_ITEM_MASTER_REL_SEGMENT_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
        EXCEPTION
          WHEN object_exists THEN
                NULL;
        END;

        BEGIN
          Execute Immediate
                'CREATE OR REPLACE TRIGGER G_ITEM_MASTER_REL_SEGMENT_TRG
                 BEFORE INSERT ON G_ITEM_MASTER_REL_SEGMENT
                 FOR EACH ROW 
                   WHEN ((NEW.G_ITEM_MASTER_REL_SEGMENT_PK IS NULL) OR (NEW.G_ITEM_MASTER_REL_SEGMENT_PK < 1)) BEGIN
                     :NEW.G_ITEM_MASTER_REL_SEGMENT_PK := G_ITEM_MASTER_REL_SEGMENT_SEQ.NEXTVAL;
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
