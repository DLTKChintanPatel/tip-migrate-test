/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/26/2019
   versions: WEB
      issue: 
       desc: Add IP_CRIT_REQ_TOOLS table
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  table_not_exists exception;
  seq_not_exists exception;
  pragma exception_init(table_not_exists, -942);
  pragma exception_init(seq_not_exists, -02289);
BEGIN
  filename := 'o190626e';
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
	Begin
	 	Execute IMMEDIATE 'DROP TABLE IP_CRIT_REQ_TOOLS';
		 exception
			 WHEN table_not_exists THEN
				NULL; 
	 end;
	
	Begin
	 	Execute IMMEDIATE 'DROP SEQUENCE IP_CRIT_REQ_TOOLS_SEQ';
		 exception
			 WHEN seq_not_exists THEN
				NULL; 
	 end;
	
	BEGIN
	  Execute Immediate 
	  'CREATE TABLE IP_CRIT_REQ_TOOLS (
	    IP_CRIT_REQ_TOOLS_PK number(10,0) not null,
		CRIT_SN number(10,0) not null,
		CRIT_CODE varchar2(20 char) not null,
		CRIT_REV number(10,0) not null,
		BUSINESS_UNIT varchar2(3 char) not null,
		ASSET_NAME varchar2(32 char) not null,
		ASSET_TYPE varchar2(1 char) not null
	  )'; 

	  Execute Immediate
	  'Alter Table IP_CRIT_REQ_TOOLS Add Constraint IP_CRIT_REQ_TOOLS_PK Primary Key (IP_CRIT_REQ_TOOLS_PK)';
	  
	  Execute Immediate
	  'CREATE SEQUENCE IP_CRIT_REQ_TOOLS_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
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