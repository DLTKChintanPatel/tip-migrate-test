/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Riley
       date: 06/27/2019
   versions: WEB
      issue: 
       desc: Added Extention table to G_AQL_SAMPLE
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o190627c';
  res := update_begin_step(filename, '7.10.9');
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
			  'CREATE TABLE G_AQL_SAMPLE_EXT (
				G_AQL_SAMPLE_PK NUMBER(10,0) NOT NULL,
				REVISED_BY varchar2(8 char) NOT NULL,
				DATE_REVISED date NOT NULL,
				BUSINESS_UNIT varchar2(3 char) NOT NULL
			  )';
			 exception
			  WHEN already_exists THEN
				NULL; -- suppresses ORA-00955 exception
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