/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Create MD_PWADMIN table
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists EXCEPTION;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o190509c';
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
		  'create table MD_PWADMIN (
		    SECURITY_GROUP varchar2(10 char) not null,
		    BUSINESS_UNIT varchar2(3 char) not null,
		    ALW_EDIT_MFG_PLAN varchar2(1 char) not null,
		    ALW_PRIOR_RLS_PLAN varchar2(1 char) not null,
		    ALW_RMV_HOLD varchar2(1 char) not null,
		    ALW_ASSOC_MFG_PLAN varchar2(1 char) not null,
		    ALW_ADD_REQUIREMENT varchar2(1 char) not null,
		    ALLOW_APPROVAL_OVERRIDE varchar2(1 char) not null,
		    MD_PWADMIN_PK number(10,0) not null,
		    ALW_EDIT_WORK_ORDER varchar2(1 char) not null
		  )'; 

		  Execute Immediate
		  'CREATE SEQUENCE MD_PWADMIN_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		  
		  Execute Immediate
		  'Alter Table MD_PWADMIN Add Constraint MD_PWADMIN_PK Primary Key (MD_PWADMIN_PK)';
		  
		  Execute Immediate
		  'create unique index MD_PWADMIN001 on MD_PWADMIN (SECURITY_GROUP, BUSINESS_UNIT)';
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