/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 08/29/2023
   versions: 10.0.0.17
      issue: 1914402
       desc: Add USE_AM_TYPE_PASS_FAIL_CODE_REL to AM_TYPE_EXT, Create table AM_TYPE_TO_PF_CODE_REL
*/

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
  filename := 'o230829a';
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
      Execute Immediate 'ALTER TABLE AM_TYPE_EXT ADD USE_AM_TYPE_PASS_FAIL_CODE_REL VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
      EXCEPTION
      WHEN column_exists THEN
          NULL;
    END;
    
    BEGIN
      Execute Immediate
      'CREATE TABLE AM_TYPE_TO_PF_CODE_REL (
              AM_TYPE varchar2(10) NOT NULL,
              PF_CODE varchar2(10) NOT NULL,
              BUSINESS_UNIT varchar2(3) NOT NULL,
              ORIG_BUSINESS_UNIT varchar2(3) NOT NULL,
              AM_TYPE_TO_PF_CODE_REL_PK number(10, 0) NOT NULL,
              CONSTRAINT AM_TYPE_TO_PF_CODE_REL_PK PRIMARY KEY (AM_TYPE_TO_PF_CODE_REL_PK)
          )';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

    BEGIN
      Execute Immediate 'CREATE SEQUENCE "AM_TYPE_TO_PF_CODE_REL_SEQ"  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
    
    BEGIN
      Execute Immediate
      'CREATE OR REPLACE TRIGGER AM_TYPE_TO_PF_CODE_REL_TRG
        BEFORE INSERT ON AM_TYPE_TO_PF_CODE_REL
        FOR EACH ROW
        WHEN ((NEW.AM_TYPE_TO_PF_CODE_REL_PK IS NULL) OR (NEW.AM_TYPE_TO_PF_CODE_REL_PK < 1)) BEGIN
          :NEW.AM_TYPE_TO_PF_CODE_REL_PK := AM_TYPE_TO_PF_CODE_REL_SEQ.NEXTVAL;
        END;';
      EXCEPTION
        WHEN editionable_error THEN NULL;
    END;

    BEGIN
      execute immediate 'CREATE UNIQUE INDEX AM_TYPE_TO_PF_CODE_REL001 on AM_TYPE_TO_PF_CODE_REL (AM_TYPE, PF_CODE, BUSINESS_UNIT)';
    EXCEPTION
      WHEN object_exists THEN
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