/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 12/07/2020
   versions: 10.0.0.15
      issue: TWJ-1712
       desc: Add columns in RI staging and base tables to support receiver data segment functionality
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o201208a';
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
        EXECUTE IMMEDIATE 'ALTER TABLE STG_RECEIVER ADD CUSTOM1 VARCHAR2(50 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE STG_RECEIVER ADD CUSTOM2 VARCHAR2(50 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE STG_RECEIVER ADD CUSTOM3 VARCHAR2(50 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE STG_SERIAL_NUM ADD CUSTOM1 VARCHAR2(50 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE STG_SERIAL_NUM ADD CUSTOM2 VARCHAR2(50 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE STG_SERIAL_NUM ADD CUSTOM3 VARCHAR2(50 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE RI_TRANSACT ADD CUSTOM1 VARCHAR2(50 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE RI_TRANSACT ADD CUSTOM2 VARCHAR2(50 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE RI_TRANSACT ADD CUSTOM3 VARCHAR2(50 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE RI_SETUP ADD CUSTOM1_LABEL VARCHAR2(50 CHAR) DEFAULT ''CUSTOM 1''';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  
	  BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE RI_SETUP ADD CUSTOM2_LABEL VARCHAR2(50 CHAR) DEFAULT ''CUSTOM 2''';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE RI_SETUP ADD CUSTOM3_LABEL VARCHAR2(50 CHAR) DEFAULT ''CUSTOM 3''';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE RI_SETUP ADD CUSTOM1_LOCK VARCHAR2(1 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE RI_SETUP ADD CUSTOM2_LOCK VARCHAR2(1 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE RI_SETUP ADD CUSTOM3_LOCK VARCHAR2(1 CHAR)';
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