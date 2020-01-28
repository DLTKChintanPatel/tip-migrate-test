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
  already_exists exception;
  pragma exception_init(already_exists, -955);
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
	   Begin
		Execute Immediate
		    'Create Table AC_EXPORT_CLASSIFICATION (
			EXPORT_CLASSIFICATION VARCHAR2(50 char) NOT NULL,
			EXPORT_CLASSIFICATION_DESC VARCHAR2(255 char),
			R_STATUS VARCHAR2(1 char) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 char) NOT NULL
			)'; 

			Execute Immediate
			'ALTER TABLE AC_EXPORT_CLASSIFICATION ADD CONSTRAINT AC_EXPORT_CLASSIFICATION_PK PRIMARY KEY (EXPORT_CLASSIFICATION, BUSINESS_UNIT)';
		exception
		  WHEN already_exists THEN
			NULL; -- suppresses ORA-00955 exception
		end;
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