/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Add SN_SPEC_INSTRUCTIONS_EXT table. 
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
  filename := 'o190509k';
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
		  'create table SN_SPEC_INSTRUCTIONS_EXT (
		    SPEC_INST_SN number(10,0) not null,
		    SPEC_INST_REV number(10,0) not null,
		    BUSINESS_UNIT varchar2(3 char) not null,
		    SN_SPEC_INSTRUCTIONS_PK number(10,0) not null,
		    PLAN_NUMBER number(10,0),
		    PLAN_REVISION number(10,0),
		    PLAN_APPROVAL_STATUS varchar2(8 char),
		    APPROVAL_MTSN number(10,0),
		    ATTACH_GRP_APPR number(10,0) 
		  )'; 

		  Execute Immediate
		  'create unique index SN_SPEC_INSTRUCTIONS_EXT001 on SN_SPEC_INSTRUCTIONS_EXT (SPEC_INST_SN, SPEC_INST_REV, BUSINESS_UNIT)';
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