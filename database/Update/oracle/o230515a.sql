/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: mwi
       date: 04/05/2023
   versions: 10.0.0.17
      issue: TWJ-8671
       desc: Create script for TCM_ALLOC_STAT_REASON_CODE table
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o230515a';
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
        Execute Immediate
            'CREATE TABLE TCM_ALLOC_STAT_REASON_CODE (
                TCM_ALLOC_STAT_REASON_CODE_PK NUMBER(10,0) NOT NULL,
                REASON_CODE VARCHAR2(100 CHAR) NOT NULL,
                ALLOCATION_STATUS VARCHAR2(20 CHAR) NOT NULL,
                BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
                CONSTRAINT TCM_ALLOC_STAT_REASON_CODE_PK PRIMARY KEY (TCM_ALLOC_STAT_REASON_CODE_PK)
            )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;
        
        BEGIN
        Execute Immediate 'CREATE UNIQUE INDEX TCM_ALLOC_STAT_REASON_CODE001 ON TCM_ALLOC_STAT_REASON_CODE (REASON_CODE, ALLOCATION_STATUS, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;

        BEGIN
        Execute Immediate 'CREATE SEQUENCE TCM_ALLOC_STAT_REASON_CODE_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;

        BEGIN
        Execute Immediate
            'CREATE OR REPLACE TRIGGER TCM_ALLOC_STAT_REASON_CODE_TRG
                BEFORE INSERT ON TCM_ALLOC_STAT_REASON_CODE
                FOR EACH ROW
                WHEN ((NEW.TCM_ALLOC_STAT_REASON_CODE_PK IS NULL) OR (NEW.TCM_ALLOC_STAT_REASON_CODE_PK < 1)) BEGIN
                :NEW.TCM_ALLOC_STAT_REASON_CODE_PK := TCM_ALLOC_STAT_REASON_CODE_SEQ.NEXTVAL;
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