/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Add G_PLAN_APPR_TYPE_APPR_GRP table. 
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
  filename := 'o190509h';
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
		  'create table G_PLAN_APPR_TYPE_APPR_GRP (
		    G_PLAN_APPR_TYPE_APPR_GRP_PK number(10,0) not null,
		    PLANNING_APPROVAL_TYPE varchar2(50 char) not null,
		    APPROVAL_GROUP varchar2(8 char) not null,
		    ASMNT_ORDER number(10,0),
		    BUSINESS_UNIT varchar2(3 char) not null,
		    ORIG_BUSINESS_UNIT varchar2(3 char) not null,
		    WHO_MODIFIED varchar2(8 char),
		    DATE_MODIFIED date
		  )'; 

		  Execute Immediate
		  'CREATE SEQUENCE G_PLAN_APPR_TYPE_APPR_GRP_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		  
		  Execute Immediate
		  'Alter Table G_PLAN_APPR_TYPE_APPR_GRP Add Constraint G_PLAN_APPR_TYPE_APPR_GRP_PK Primary Key (G_PLAN_APPR_TYPE_APPR_GRP_PK)';
		  
		  Execute Immediate
		  'create unique index G_PLAN_APPR_TYPE_APPR_GRP001 on G_PLAN_APPR_TYPE_APPR_GRP (PLANNING_APPROVAL_TYPE, APPROVAL_GROUP, BUSINESS_UNIT)';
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