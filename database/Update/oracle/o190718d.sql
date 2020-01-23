/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 07/17/2019
    versions: 7.10.10
      issue: 35655
       desc: Add new Export Classification table
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  table_not_exists EXCEPTION;
  pragma exception_init(table_not_exists, -00942);
BEGIN
  filename := 'o190718d';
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
	  
	   BEGIN
	   EXECUTE IMMEDIATE 'SELECT COUNT(*) FROM AC_EXPORT_CLASSIFICATION';
	   EXCEPTION
		  WHEN table_not_exists THEN 
			Execute Immediate 
			'Create Table AC_EXPORT_CLASSIFICATION (
			EXPORT_CLASSIFICATION VARCHAR2(50 char) NOT NULL,
			EXPORT_CLASSIFICATION_DESC VARCHAR2(255 char),
			R_STATUS VARCHAR2(1 char) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 char) NOT NULL
			)'; 

			Execute Immediate
			'ALTER TABLE AC_EXPORT_CLASSIFICATION ADD CONSTRAINT AC_EXPORT_CLASSIFICATION_PK PRIMARY KEY (EXPORT_CLASSIFICATION, BUSINESS_UNIT)';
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