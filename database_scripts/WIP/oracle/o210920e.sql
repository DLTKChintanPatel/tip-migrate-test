/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/20/2021
   versions: 10.0.0.16
      issue: TWJ-4547
       desc: Add new table CONDTNL_FRMT_EMAIL_HIST
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	ex NUMBER;

BEGIN
  filename := 'o210920e';
  res := update_begin_step(filename, '10.0.0.16');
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
		Execute Immediate 
		'create table CONDTNL_FRMT_EMAIL_HIST (
			CONDTNL_FRMT_EMAIL_HIST_PK number(10,0) not null,
			CONDITIONAL_FORMAT_ID number(10,0) not null,
			REF_TABLE_NAME varchar2(30 char) not null,
			REF_TABLE_NAME_PK number(10,0) not null,
			PROCESSED_DATE date not null
		)'; 

		Execute Immediate
			'CREATE SEQUENCE CONDTNL_FRMT_EMAIL_HIST_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
		  
		Execute Immediate 
			'Alter Table CONDTNL_FRMT_EMAIL_HIST Add Constraint CONDTNL_FRMT_EMAIL_HIST_PK Primary Key (CONDTNL_FRMT_EMAIL_HIST_PK)';
		
		Execute Immediate 
			'create unique index CONDTNL_FRMT_EMAIL_HIST001 on CONDTNL_FRMT_EMAIL_HIST (CONDITIONAL_FORMAT_ID, REF_TABLE_NAME, REF_TABLE_NAME_PK)';
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	  update_end_step(filename);
      COMMIT;
	  
    END;
  End If;	 
END;
/
Exit;