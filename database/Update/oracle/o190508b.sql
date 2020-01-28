/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/08/2019
   versions: WEB
      issue: 
       desc: Create RI_RECORD_EXT table to add CERT_NUM to Receivers
 New Fields: CERT_NUM
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists EXCEPTION;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o190508b';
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
	  	  'create table RI_RECORD_EXT (
	  	    RI_RECORD_PK number(10,0) not null,
	  	    CERT_NUM varchar2(30 char),
	  	    BUSINESS_UNIT varchar2(3 char) not null
	  	  )'; 

  	  Execute Immediate
  	  	'CREATE UNIQUE INDEX RI_RECORD_EXT0001 ON RI_RECORD_EXT (RI_RECORD_PK,BUSINESS_UNIT)';
  		exception
		  	WHEN already_exists THEN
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