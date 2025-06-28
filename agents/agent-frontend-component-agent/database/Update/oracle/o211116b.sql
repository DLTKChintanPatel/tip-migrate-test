/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/16/2021
   versions: 10.0.0.16
      issue: TWJ-6015
       desc: Create table Q_SAVED_QUERY_AC_ID_REL, 
            ADD Column SUPERVISED_LOGIN_ID in table Q_SAVED_QUERY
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
  filename := 'o211116b';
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
      'CREATE TABLE Q_SAVED_QUERY_AC_ID_REL (
              Q_SAVED_QUERY_ID number(10,0) NOT NULL,
              LOGINID varchar2(8) NOT NULL,
              R_STATUS varchar2(1) NOT NULL,
              WHO_MODIFIED varchar2(8) NULL,
              DATE_MODIFIED date NULL,
              BUSINESS_UNIT varchar2(3) NOT NULL,
              Q_SAVED_QUERY_AC_ID_REL_PK number(10, 0) NOT NULL,
              CONSTRAINT Q_SAVED_QUERY_AC_ID_REL_PK PRIMARY KEY (Q_SAVED_QUERY_AC_ID_REL_PK)
          )';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

    BEGIN
      Execute Immediate 'CREATE SEQUENCE "Q_SAVED_QUERY_AC_ID_REL_SEQ"  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
    
    BEGIN
      Execute Immediate
      'CREATE OR REPLACE TRIGGER Q_SAVED_QUERY_AC_ID_REL_TRG
        BEFORE INSERT ON Q_SAVED_QUERY_AC_ID_REL
        FOR EACH ROW
        WHEN ((NEW.Q_SAVED_QUERY_AC_ID_REL_PK IS NULL) OR (NEW.Q_SAVED_QUERY_AC_ID_REL_PK < 1)) BEGIN
          :NEW.Q_SAVED_QUERY_AC_ID_REL_PK := Q_SAVED_QUERY_AC_ID_REL_SEQ.NEXTVAL;
        END;';
      EXCEPTION
			  WHEN editionable_error THEN NULL;
    END;

    BEGIN
      execute immediate 'CREATE INDEX Q_SAVED_QUERY_AC_ID_REL001 on Q_SAVED_QUERY_AC_ID_REL (Q_SAVED_QUERY_ID)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

      
    BEGIN
    Execute Immediate 'ALTER TABLE Q_SAVED_QUERY ADD SUPERVISED_LOGIN_ID VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
    EXCEPTION
    WHEN column_exists THEN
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