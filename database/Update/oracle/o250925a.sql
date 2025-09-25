/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 09/25/2025
   versions: 10.19.6
      issue: 2420272
       desc: Add missing security group records to PWADMIN tables (AC_PWADMIN, AM_PWADMIN, DM_PWADMIN)
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
	filename := 'o250925a';
	res := update_begin_step(filename, '10.19.6');

	IF res = 1 THEN
		BEGIN
			dbms_output.put_line(CONCAT('skipped ', filename));
			RETURN;
		END;
	ELSE
		BEGIN
			dbms_output.put_line(CONCAT('execute ', filename));
			-- ----------------------------------------------------------------------
			--			Put all SQL statements here
			-- ----------------------------------------------------------------------

			-- Add missing QENG record to AC_PWADMIN table
			-- Record: SECURITY_GROUP='QENG', BUSINESS_UNIT='PRD'

			SELECT count(1) INTO cnt FROM AC_PWADMIN WHERE SECURITY_GROUP = 'QENG' AND BUSINESS_UNIT = 'PRD';
			IF cnt < 1 THEN
			BEGIN
				INSERT INTO AC_PWADMIN (SECURITY_GROUP, BUSINESS_UNIT, ALW_FULL_OR_LIMITED_LOGIN_EDIT, ALW_APPR_SCHEDULE_REC_PURGE)
					VALUES('QENG', 'PRD', 0, 'F');
				dbms_output.put_line('Inserted missing QENG security group record into AC_PWADMIN table');
			END;
			ELSE
				dbms_output.put_line('QENG security group record already exists in AC_PWADMIN table, skipping');
			END IF;

			-- Add missing QENG record to AM_PWADMIN table
			-- Record: SECURITY_GROUP='QENG', BUSINESS_UNIT='PRD'

			SELECT count(1) INTO cnt FROM AM_PWADMIN WHERE SECURITY_GROUP = 'QENG' AND BUSINESS_UNIT = 'PRD';
			IF cnt < 1 THEN
			BEGIN
				INSERT INTO AM_PWADMIN (SECURITY_GROUP, MOD_SPECIFIC_HLP, MOD_SPECIFIC_MOTD, BUSINESS_UNIT, EDIT_COMPLETED_AUDIT, ALW_RVRS_RVS_CLS, ALW_RVRS_RVS_OTHER, ALW_DEL_STAT_WA, ALW_DEL_STAT_ALL, ALW_COMPLETE_AUDIT, ALW_ASSIGNED_TO_EDIT_ONLY, INSERT_CRITERIA, ALW_PROCESS_RPT_PRINT, ALW_PROCESS_GRID_EXPORT, ALLOW_VIEW_SUPPLIER_STATUS, ALLOW_EDIT_SUPPLIER_STATUS, ALLOW_AUDIT_APPROVE, ALLOW_AUDIT_UNAPPROVE, ALW_CREATE_SCHED_AUDIT)
					VALUES('QENG', 'F', 'F', 'PRD', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'T');
				dbms_output.put_line('Inserted missing QENG security group record into AM_PWADMIN table');
			END;
			ELSE
				dbms_output.put_line('QENG security group record already exists in AM_PWADMIN table, skipping');
			END IF;

			-- Add missing SUPR-RIQA record to DM_PWADMIN table
			-- Record: SECURITY_GROUP='SUPR-RIQA', BUSINESS_UNIT='PRD'

			SELECT count(1) INTO cnt FROM DM_PWADMIN WHERE SECURITY_GROUP = 'SUPR-RIQA' AND BUSINESS_UNIT = 'PRD';
			IF cnt < 1 THEN
			BEGIN
				INSERT INTO DM_PWADMIN (SECURITY_GROUP, ALW_REASSIGN, BUSINESS_UNIT, MOD_SPECIFIC_MOTD, ALLOW_DOCUMENT_CREATION, ALLOW_CHKIN_CHKOUT, ALLOW_UNDOCHKOUT, ALLOW_MARK_OBS, APPR_OVERRIDE, ALW_APPR_GROUP_ADD, ALW_RVRS_RVS_OTHER, ALW_RVRS_RVS_CLS, ALW_CLEAR_IF_RVRS, ALLOW_REASSIGN_EMAIL_CC, ALLOW_SUBSCRIBE_OWN_LOGIN, ALLOW_SUBSCRIBE_ALL_LOGIN, ALW_EDIT_WO_REV, ALW_PROCESS_RPT_PRINT, ALW_OBSOLETE_DOC_PRINT, ALW_SUPERSEDED_DOC_PRINT)
					VALUES('SUPR-RIQA', 'F', 'PRD', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'T', 'F', 'F', 'F', 'F', 'F', 'F', 'F');
				dbms_output.put_line('Inserted missing SUPR-RIQA security group record into DM_PWLADMIN table');
			END;
			ELSE
				dbms_output.put_line('SUPR-RIQA security group record already exists in DM_PWLADMIN table, skipping');
			END IF;

			-- ----------------------------------------------------------------------
			-- This EXECUTE MUST be here to prevent this batch from running again
			-- ----------------------------------------------------------------------
			update_end_step(filename);
			COMMIT;
		END;
	
	END IF;
END;

/
EXIT;