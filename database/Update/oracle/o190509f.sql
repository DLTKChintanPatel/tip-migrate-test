/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Add G_PLAN_APPR table. 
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
  filename := 'o190509f';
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
		  'create table G_PLAN_APPR (
		    G_PLAN_APPR_PK number(10,0) not null,
		    APPROVEDBY varchar2(8 char),
		    ASMNT_ORDER number(10,0),
		    PLAN_APPROVAL_STATUS varchar2(8 char),
		    BUSINESS_UNIT varchar2(3 char) not null,
		    TRANSACTED_BY varchar2(8 char),
		    TRANSACTION_COMPLETED date,
		    PLAN_ITEM varchar2(20 char) not null,
		    ITEM_VALUE varchar2(32 char) not null,
		    PLAN_NUMBER number(10,0) not null,
		    PLAN_REVISION number(10,0) not null,
		    SPEC_INST_SN number(10,0),
		    REVISION varchar2(10 char) 
		  )'; 

		  Execute Immediate
		  'CREATE SEQUENCE G_PLAN_APPR_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		  
		  Execute Immediate
		  'Alter Table G_PLAN_APPR Add Constraint G_PLAN_APPR_PK Primary Key (G_PLAN_APPR_PK)';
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