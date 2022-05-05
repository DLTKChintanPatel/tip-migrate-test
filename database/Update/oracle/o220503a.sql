/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Noah Ratzburg
       date: 05/03/2022
   versions: 10.0.0.17
      issue: TWJ-7724
       desc: Populating TCM_PWADMIN and CM_PWADMIN tables with default values.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  BusinessUnit varchar2(3 char);
  SecurityGroup varchar2(10 char);
  cm_pwadmin_exists NUMBER := 0;
  tcm_pwadmin_exists NUMBER := 0;
   
  CURSOR ac_security_group_cursor is 
    SELECT DISTINCT BUSINESS_UNIT, SECURITY_GROUP FROM AC_SECURITY_GROUP;
BEGIN
  filename := 'o220503a';
  res := update_begin_step(filename, '10.0.0.17');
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
	  OPEN ac_security_group_cursor; 
	   LOOP 
	   FETCH ac_security_group_cursor into BusinessUnit, SecurityGroup; 
		  EXIT WHEN ac_security_group_cursor%notfound;
		BEGIN
			SELECT COUNT(*) INTO cm_pwadmin_exists FROM CM_PWADMIN WHERE BUSINESS_UNIT = BusinessUnit AND SECURITY_GROUP = SecurityGroup;
			IF (cm_pwadmin_exists = 0)
				THEN
					INSERT INTO CM_PWADMIN (SECURITY_GROUP, BUSINESS_UNIT, MOD_SPECIFIC_MOTD, 
									ALLOW_DOCUMENT_CREATION, ALLOW_CA_DOCUMENT_CREATION, ALW_APPR_GROUP_ADD, 
									APPR_OVERRIDE, ALW_REASSIGN, ALW_RVRS_RVS_OTHER, 
									ALW_RVRS_RVS_CLS, ALLOW_PROC_NEW, ALLOW_PROC_WP, 
									ALLOW_PROC_WCL, ALLOW_SUBSCRIBE_OWN_LOGIN, ALLOW_SUBSCRIBE_ALL_LOGIN)
								VALUES (SecurityGroup, BusinessUnit, 'F', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'F');
			END IF;
			SELECT COUNT(*) INTO tcm_pwadmin_exists FROM TCM_PWADMIN WHERE BUSINESS_UNIT = BusinessUnit AND SECURITY_GROUP = SecurityGroup;
			IF (tcm_pwadmin_exists = 0)
				THEN
					INSERT INTO TCM_PWADMIN (SECURITY_GROUP, BUSINESS_UNIT, CONDITIONAL_FORMATTING_ALW, LIMIT_CHANGE_INV_STAT_ONLY, ALLOW_INV_REQUALIFICATION,
									ALLOW_PRE_RELEASE_CHECK_OUT, ALLOW_INVENTORY_ITEM_SPLIT, ALLOW_TRANS_ALLOC_LAB_WORK,
									ALLOW_ENTRY_SHELFLIFE_EXPDATE, ALLOW_ENTRY_REM_ROOM_MINS)
								VALUES (SecurityGroup, BusinessUnit, 0, 'F', 'F', 'F', 'F', 'F', 'F', 'F');
			END IF;
		END;
	   END LOOP; 
	   CLOSE ac_security_group_cursor; 
	  
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  
    END;
  End If;	 
END;
/
EXIT;