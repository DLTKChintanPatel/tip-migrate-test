/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: TIP Tech
       date: 04/23/2021
   versions: 10.0.0.16
      issue: TWJ-5029
       desc: Insert CH_PWADMIN records for exisiting Security Groups from AC_SECURITY_GROUP
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o210423a';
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
    'INSERT 
	INTO 
	CH_PWADMIN (SECURITY_GROUP, BUSINESS_UNIT, MOD_SPECIFIC_MOTD, ALW_REASSIGN, ALW_RVRS_RVS_OTHER, ALW_RVRS_RVS_CLS, ALW_APPR_GROUP_ADD, APPR_OVERRIDE, ALLOW_PROC_WC, ALLOW_PROC_WE, ALLOW_PROC_WCA, ALLOW_PROC_WCL, ALW_CLEAR_IF_RVRS, ALLOW_SUBSCRIBE_OWN_LOGIN, ALLOW_SUBSCRIBE_ALL_LOGIN, ALLOW_DOCUMENT_CREATION, ALLOW_REASSIGN_EMAIL_CC, ALLOW_FRACAS_REPORTING, ALLOW_EARLY_EDIT_WCL_COMMENTS, ALW_EDIT_WO_REV)
	SELECT
		asg.SECURITY_GROUP, asg.BUSINESS_UNIT, ''F'', ''F'', ''F'', ''F'', ''F'', ''F'', ''F'', ''F'', ''F'', ''F'', ''F'', ''F'', ''F'', ''F'', ''F'', ''F'', ''F'', ''F''
	FROM
      AC_SECURITY_GROUP asg
    LEFT JOIN CH_PWADMIN ap ON
      asg.SECURITY_GROUP = ap.SECURITY_GROUP
      AND asg.BUSINESS_UNIT = ap.BUSINESS_UNIT
    WHERE
      ap.SECURITY_GROUP IS NULL';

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