/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/27/2019
   versions: WEB
      issue: 
       desc: 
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
  filename := 'o190627h';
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
			  'CREATE TABLE RI_SUB_TIER_ASSOCIATION (
				RI_SUB_TIER_ASSOCIATION_PK NUMBER (10,0) NOT NULL,
				RI_RECORD_PK NUMBER(10,0) NOT NULL,
				BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
				SUB_TIER_SUPPLIER_NAME VARCHAR2(80 char),
				SUB_TIER_SUPPLIER_NUMBER VARCHAR2(30 char)
			  )'; 

			  Execute Immediate
			  'Alter Table RI_SUB_TIER_ASSOCIATION Add Constraint RI_SUB_TIER_ASSOCIATION_PK Primary Key (RI_SUB_TIER_ASSOCIATION_PK)';
			  
			  Execute Immediate
			  'CREATE SEQUENCE RI_SUB_TIER_ASSOCIATION_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';		  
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