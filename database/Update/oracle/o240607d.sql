/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
    date: 06/07/2024
    versions: 10.18.2
    issue: 2159155
    desc: Add unique index CA_6M_POPUP_CODES_REL_PK ON CA_6M_POPUP_CODES_REL table
*/


DECLARE 
  filename varchar(10);
  cName varchar2(255 char);
  res NUMBER;
  v_pk_exists number := 0;
  object_exists EXCEPTION;
  object_not_exists EXCEPTION;
  column_list_indexed EXCEPTION;
  column_not_exists EXCEPTION;
  table_not_exists EXCEPTION;
  already_not_null EXCEPTION;
  no_data_found EXCEPTION;
  duplicate_keys_found EXCEPTION;
  constraint_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(no_data_found, 100);
  PRAGMA EXCEPTION_INIT(already_not_null, -1442);
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  PRAGMA EXCEPTION_INIT(column_list_indexed, -1408);
  PRAGMA EXCEPTION_INIT(duplicate_keys_found, -1452);
  PRAGMA EXCEPTION_INIT(constraint_not_exists, -2443);
BEGIN
  filename := 'o240607d';
  res := update_begin_step(filename, '10.18.2');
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
				---CA_6M_POPUP_CODES_REL---
    BEGIN
      SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
      WHERE x.TABLE_NAME = 'CA_6M_POPUP_CODES_REL' AND x.CONSTRAINT_TYPE = 'P';
        EXECUTE IMMEDIATE 'alter table CA_6M_POPUP_CODES_REL drop constraint "' || cName || '"';
      EXCEPTION
      WHEN no_data_found THEN NULL;
      WHEN constraint_not_exists THEN NULL;
    END;


    BEGIN
        Execute IMMEDIATE 'DROP INDEX CA_6M_POPUP_CODES_REL_PK';
    EXCEPTION
    WHEN object_not_exists THEN
        NULL;
    END;
   
    -- delete duplicate rows before creating index
    BEGIN
	   EXECUTE IMMEDIATE 'DELETE FROM CA_6M_POPUP_CODES_REL WHERE ROWID NOT IN (SELECT MIN(ROWID) FROM CA_6M_POPUP_CODES_REL GROUP BY G_DLL_CODES_PK, CA_6M_POPUP_PK)';
	   EXCEPTION
	   WHEN table_not_exists THEN NULL;
	   WHEN column_not_exists THEN NULL;
	END;

	BEGIN
		Execute IMMEDIATE 'CREATE UNIQUE INDEX CA_6M_POPUP_CODES_REL_PK ON CA_6M_POPUP_CODES_REL (CA_6M_POPUP_PK, G_DLL_CODES_PK)';
	EXCEPTION
	WHEN object_exists THEN
		NULL;
	WHEN column_list_indexed THEN
		NULL;
	WHEN duplicate_keys_found THEN
		RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. CA_6M_POPUP_CODES_REL table has multiple records for CA_6M_POPUP_PK, G_DLL_CODES_PK combination. This cannot be corrected by the script and need user intervention to manually correct.');
	END;

	  
	  
				---AM_COMM_TO_CRIT---
	  
	BEGIN
		Execute IMMEDIATE 'DROP INDEX AM_COMM_TO_CRIT002';
	EXCEPTION
	WHEN object_not_exists THEN
		NULL;
	END;
	BEGIN
		Execute IMMEDIATE 'CREATE INDEX AM_COMM_TO_CRIT002 ON AM_COMM_TO_CRIT (BUSINESS_UNIT, R_STATUS)';
	EXCEPTION
	WHEN object_exists THEN
		NULL;
	WHEN column_list_indexed THEN
		NULL;
	END;
	  
	 
				---AM_COMM_TO_CRIT_HIST---
	  
	BEGIN
		Execute IMMEDIATE 'DROP INDEX AM_COMM_TO_CRIT_HIST001';
	EXCEPTION
	WHEN object_not_exists THEN
		NULL;
	END;
	BEGIN
		Execute IMMEDIATE 'CREATE INDEX AM_COMM_TO_CRIT_HIST001 ON AM_COMM_TO_CRIT_HIST (BUSINESS_UNIT, COMM_REF_NUM, CRIT_CODE)';
	EXCEPTION
	WHEN object_exists THEN
		NULL;
	WHEN column_list_indexed THEN
		NULL;
	END;
	  

				---STG_PERSONNEL---

	BEGIN
		Execute IMMEDIATE 'ALTER TABLE STG_PERSONNEL MODIFY TM_AC_RECORD DEFAULT ''T'' NOT NULL';
	EXCEPTION
	WHEN already_not_null THEN
		NULL;
	WHEN table_not_exists THEN
        NULL;
    WHEN column_not_exists THEN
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
