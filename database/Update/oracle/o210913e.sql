/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/13/2021
   versions: 10.0.0.16
      issue: TWJ-2291
       desc: Insert CM_PWADMIN records for exisiting Security Groups from AC_SECURITY_GROUP
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o210913e';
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
    Execute Immediate
    'INSERT
      INTO
      CM_PWADMIN (SECURITY_GROUP, BUSINESS_UNIT, MOD_SPECIFIC_MOTD, ALLOW_DOCUMENT_CREATION, ALLOW_CA_DOCUMENT_CREATION, ALW_APPR_GROUP_ADD, APPR_OVERRIDE, ALW_REASSIGN, ALW_RVRS_RVS_OTHER, ALW_RVRS_RVS_CLS, ALLOW_PROC_NEW, ALLOW_PROC_WP, ALLOW_PROC_WCL, ALLOW_SUBSCRIBE_OWN_LOGIN, ALLOW_SUBSCRIBE_ALL_LOGIN)
    SELECT
      asg.SECURITY_GROUP, asg.BUSINESS_UNIT, ''F'', ''T'', ''T'', ''T'', ''T'', ''T'', ''T'', ''T'', ''T'', ''T'', ''T'', ''T'', ''T''
    FROM
      AC_SECURITY_GROUP asg
    LEFT JOIN CM_PWADMIN cm ON
      asg.SECURITY_GROUP = cm.SECURITY_GROUP
      AND asg.BUSINESS_UNIT = cm.BUSINESS_UNIT
    WHERE
      cm.SECURITY_GROUP IS NULL';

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