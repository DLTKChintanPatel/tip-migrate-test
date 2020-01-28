/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj J Patel
       date: 08/08/2019
   versions: 10.0.0-TIPWEB.04
      issue: 37188
       desc: Keep track of migration of TIPQA popups to WEB
 New Fields: N/A
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o190808c';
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
			'CREATE TABLE POPUP_MIGRATION_STATUS (
			FORM_ID numeric(10,0) NOT NULL,
			MODULE varchar2(3 char) NOT NULL,
			BUSINESS_UNIT varchar2(3 char) NOT NULL,
			DATE_COMPLETED date
			)'; 

		Execute Immediate
			'CREATE UNIQUE INDEX POPUP_MIGRATION_STATUS001 ON POPUP_MIGRATION_STATUS (FORM_ID, MODULE, BUSINESS_UNIT)';
			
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