/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/26/2020
   versions: 10.0.0.15
      issue: TWJ-2166
       desc: Update column length in multiple tables
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o201126a';
  res := update_begin_step(filename, '10.0.0.15');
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

		Execute Immediate 'alter table G_EMAIL_MSG_WEB modify PRIMARY_LOGINS varchar2(255 char)';

		Execute Immediate 'alter table APQ_SUBSCRIPTION_RELATION modify SUBSCRIPTION_IDENT varchar2(20 char)';

		Execute Immediate 'alter table AM_AUDIT_TO_PN modify PART_REVISION varchar2(20 char)';

		Execute Immediate 'alter table LABEL_GT_CAL modify PART_NUMBER varchar2(50 char)';

		Execute Immediate 'alter table G_DASHBOARD_CONFIG_WEB modify TREND_LOW NUMERIC(10,4)';

		Execute Immediate 'alter table G_DASHBOARD_CONFIG_WEB modify TREND_HIGH NUMERIC(10,4)';
	  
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