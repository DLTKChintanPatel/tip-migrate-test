/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Add G_MANUFACTURING_PLAN and G_MANUFACTURING_PLAN_AUDIT tables. 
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
  filename := 'o190509i';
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
		  'create table G_MANUFACTURING_PLAN (
		    G_MANUFACTURING_PLAN_PK number(10,0) not null,
		    PLAN_NUMBER number(10,0) not null,
		    PLAN_REVISION number(10,0) not null,
		    PART_NUMBER varchar2(50 char) not null,
		    PART_REVISION varchar2(10 char) not null,
		    PRIOR_PLAN_ON_HOLD varchar2(1 char) not null,
		    AUDIT_REVISION number(10,0) not null,
		    R_STATUS varchar2(1 char) not null,
		    CHANGE_COMMENTS_MTSN number(10,0),
		    CHANGE_COMMENTS_ATTACHMENT_GRP number(10,0) not null,
		    PLAN_COMMENTS_MTSN number(10,0),
		    PLAN_COMMENTS_ATTACHMENT_GRP number(10,0) not null,
		    APPROVAL_MTSN number(10,0),
		    ATTACH_GRP_APPR number(10,0),
		    BUSINESS_UNIT varchar2(3 char) not null,
		    PLAN_APPROVAL_STATUS varchar2(8 char) not null,
		    PLANNING_APPROVAL_TYPE varchar2(50 char) not null,
		    PLANNING_TYPE varchar2(20 char),
		    WHO_MODIFIED varchar2(8 char),
		    DATE_MODIFIED date
		  )'; 

		  Execute Immediate
		  'CREATE SEQUENCE G_MANUFACTURING_PLAN_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		  
		  Execute Immediate
		  'Alter Table G_MANUFACTURING_PLAN Add Constraint G_MANUFACTURING_PLAN_PK Primary Key (G_MANUFACTURING_PLAN_PK)';
		  
		  Execute Immediate
		  'create unique index G_MANUFACTURING_PLAN001 on G_MANUFACTURING_PLAN (PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT)';
		  exception
		  	WHEN already_exists THEN
					NULL;
		END;
	  
	  BEGIN
	   Execute Immediate 
		  'create table G_MANUFACTURING_PLAN_AUDIT (
		    G_MANUFACTURING_PLAN_AUDIT_PK number(10,0) not null,
		    G_MANUFACTURING_PLAN_PK number(10,0) not null,
		    PLAN_NUMBER number(10,0) not null,
		    PLAN_REVISION number(10,0) not null,
		    PART_NUMBER varchar2(50 char) not null,
		    PART_REVISION varchar2(10 char) not null,
		    PRIOR_PLAN_ON_HOLD varchar2(1 char) not null,
		    AUDIT_REVISION number(10,0) not null,
		    R_STATUS varchar2(1 char) not null,
		    CHANGE_COMMENTS_MTSN number(10,0),
		    CHANGE_COMMENTS_ATTACHMENT_GRP number(10,0) not null,
		    PLAN_COMMENTS_MTSN number(10,0),
		    PLAN_COMMENTS_ATTACHMENT_GRP number(10,0) not null,
		    APPROVAL_MTSN number(10,0),
		    ATTACH_GRP_APPR number(10,0),
		    BUSINESS_UNIT varchar2(3 char) not null,
		    PLAN_APPROVAL_STATUS varchar2(8 char) not null,
		    PLANNING_APPROVAL_TYPE varchar2(50 char) not null,
		    PLANNING_TYPE varchar2(20 char),
		    WHO_MODIFIED varchar2(8 char),
		    DATE_MODIFIED date
		  )'; 

		  Execute Immediate
		  'CREATE SEQUENCE G_MANUFACTURING_PLAN_AUDIT_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		  
		  Execute Immediate
		  'Alter Table G_MANUFACTURING_PLAN_AUDIT Add Constraint G_MANUFACTURING_PLAN_AUDIT_PK Primary Key (G_MANUFACTURING_PLAN_AUDIT_PK)';
		  
		  Execute Immediate
		  'create unique index G_MANUFACTURING_PLAN_AUDIT001 on G_MANUFACTURING_PLAN_AUDIT (PLAN_NUMBER, PLAN_REVISION, AUDIT_REVISION, BUSINESS_UNIT)';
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