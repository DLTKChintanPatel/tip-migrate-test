/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/27/2019
   versions: WEB
      issue: 
       desc: Add OP_CRIT_REQ_TOOLS table.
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
  filename := 'o190627f';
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
			  'CREATE TABLE OP_CRIT_REQ_TOOLS (
				OP_CRIT_REQ_TOOLS_PK number(10,0) not null,
				OPERATION_CODE varchar2(15 char) not null,
				REVISION number(10,0) not null,
				BUSINESS_UNIT varchar2(3 char) not null,
				ASSET_NAME varchar2(32 char) not null,
				ASSET_TYPE varchar2(1 char) not null
			  )'; 

			  Execute Immediate
			  'Alter Table OP_CRIT_REQ_TOOLS Add Constraint OP_CRIT_REQ_TOOLS_PK Primary Key (OP_CRIT_REQ_TOOLS_PK)';
			  
			  Execute Immediate
			  'CREATE SEQUENCE OP_CRIT_REQ_TOOLS_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';			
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