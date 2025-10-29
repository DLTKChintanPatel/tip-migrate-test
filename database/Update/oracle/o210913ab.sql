/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 09/13/2021
   versions: 10.0.0.16
      issue: TWJ-4719
      desc: Create new table G_ITEM_MASTER_INT_CONTROL
*/


DECLARE
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
	PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210913ab';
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
        'CREATE TABLE G_ITEM_MASTER_INT_CONTROL (
			G_ITEM_MASTER_INT_CONTROL_PK NUMERIC(10,0) NOT NULL,
			PART_NUMBER VARCHAR2(50 CHAR) NOT NULL,
 			BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
			CONTROL_TYPE VARCHAR2(5 CHAR) NOT NULL,
			INTERVAL NUMBER(10, 0) NULL,
			WARN_AT NUMBER(10, 0) NULL,
			LIFE_LIMITED VARCHAR2(1 CHAR) NOT NULL,
			LIFE_LIMIT NUMBER(10, 0) NULL,
			LIFE_LIMIT_WARN_AT NUMBER(10, 0) NULL,
			CONSTRAINT G_ITEM_MASTER_INT_CONTROL_PK PRIMARY KEY (G_ITEM_MASTER_INT_CONTROL_PK))';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
        
        BEGIN
          Execute Immediate 'CREATE UNIQUE INDEX G_ITEM_MASTER_INT_CONTROL001 ON G_ITEM_MASTER_INT_CONTROL (PART_NUMBER, BUSINESS_UNIT, CONTROL_TYPE)';
        EXCEPTION
          WHEN object_exists THEN
                NULL;
        END;

        BEGIN
          Execute Immediate 'CREATE SEQUENCE G_ITEM_MASTER_INT_CONTROL_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
        EXCEPTION
          WHEN object_exists THEN
                NULL;
        END;

        BEGIN
          Execute Immediate
                'CREATE OR REPLACE TRIGGER G_ITEM_MASTER_INT_CONTROL_TRG
                 BEFORE INSERT ON G_ITEM_MASTER_INT_CONTROL
                 FOR EACH ROW 
                   WHEN ((NEW.G_ITEM_MASTER_INT_CONTROL_PK IS NULL) OR (NEW.G_ITEM_MASTER_INT_CONTROL_PK < 1)) BEGIN
                     :NEW.G_ITEM_MASTER_INT_CONTROL_PK := G_ITEM_MASTER_INT_CONTROL_SEQ.NEXTVAL;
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
