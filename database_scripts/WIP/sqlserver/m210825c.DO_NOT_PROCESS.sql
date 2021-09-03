/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 08/25/2021
   versions: 10.0.0.16
      issue: TWJ-4543
       desc: Convert all database datetime to UTC date time
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @timeDifferece INT =  DATEDIFF(MI, GETDATE(), GETUTCDATE()); 
select @filename = 'm210825c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

		set @ex = dbo.columnExists('AC_EXPORT_CLASSIFICATION', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE AC_EXPORT_CLASSIFICATION SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AC_EXPORT_LICENSE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_EXPORT_LICENSE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AC_EXPORT_LICENSE_DETAIL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_EXPORT_LICENSE_DETAIL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AC_EXPORT_LICENSE_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_EXPORT_LICENSE_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AC_EXPORT_LICENSE_DETAIL_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_EXPORT_LICENSE_DETAIL_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AC_GT_ACCESS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_GT_ACCESS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AC_ID_ASSOCIATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_ID_ASSOCIATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AC_ID_ASSOCIATION_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_ID_ASSOCIATION_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AC_ID_COUNTRY_CODE_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_ID_COUNTRY_CODE_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AC_ID_COUNTRY_CODE_REL_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_ID_COUNTRY_CODE_REL_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AC_ID_SECGRP_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_ID_SECGRP_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AC_ID_SECGRP_REL_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_ID_SECGRP_REL_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AC_ID_SUPPLIER_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_ID_SUPPLIER_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AC_ID_SUPPLIER_REL_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_ID_SUPPLIER_REL_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AC_IDS', 'PASSWORD_CHG_DATE');
		if @ex > 0
		begin
			UPDATE AC_IDS SET PASSWORD_CHG_DATE = DATEADD(MI, @timeDifferece, PASSWORD_CHG_DATE) WHERE PASSWORD_CHG_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AC_IDS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_IDS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AC_IDS', 'LAST_LOGGED_IN_DATE');
		if @ex > 0
		begin
			UPDATE AC_IDS SET LAST_LOGGED_IN_DATE = DATEADD(MI, @timeDifferece, LAST_LOGGED_IN_DATE) WHERE LAST_LOGGED_IN_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AC_IDS_AUDIT', 'PASSWORD_CHG_DATE');
		if @ex > 0
		begin
			UPDATE AC_IDS_AUDIT SET PASSWORD_CHG_DATE = DATEADD(MI, @timeDifferece, PASSWORD_CHG_DATE) WHERE PASSWORD_CHG_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AC_IDS_AUDIT', 'LAST_LOGGED_IN_DATE');
		if @ex > 0
		begin
			UPDATE AC_IDS_AUDIT SET LAST_LOGGED_IN_DATE = DATEADD(MI, @timeDifferece, LAST_LOGGED_IN_DATE) WHERE LAST_LOGGED_IN_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AC_IDS_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_IDS_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AC_IDS_BUM', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE AC_IDS_BUM SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_ATTACH_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_ATTACH_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AC_PERSONNEL_TITLE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE AC_PERSONNEL_TITLE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AC_IDS_BUM_AUDIT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE AC_IDS_BUM_AUDIT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_AUDIT_COST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_AUDIT_COST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_AUDIT_TO_COMM', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_AUDIT_TO_COMM SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_AUDIT_TO_CRIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_AUDIT_TO_CRIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_AUDIT_TO_CRIT_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_AUDIT_TO_CRIT_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_AUDIT_TO_PGRP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_AUDIT_TO_PGRP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_AUDIT_TO_PN', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_AUDIT_TO_PN SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_AUDIT_TO_PROC', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_AUDIT_TO_PROC SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_CRITERIA', 'CRIT_DATE');
		if @ex > 0
		begin
			UPDATE AM_CRITERIA SET CRIT_DATE = DATEADD(MI, @timeDifferece, CRIT_DATE) WHERE CRIT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_COMM_CRIT', 'CRIT_DATE');
		if @ex > 0
		begin
			UPDATE AM_COMM_CRIT SET CRIT_DATE = DATEADD(MI, @timeDifferece, CRIT_DATE) WHERE CRIT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_COMM_TO_CRIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_COMM_TO_CRIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_COMM_TO_CRIT_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_COMM_TO_CRIT_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_CUSTOM_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_CUSTOM_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_MARINE_LOCATION_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_MARINE_LOCATION_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_PF_CODES', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE AM_PF_CODES SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_PGRP_TO_CRIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_PGRP_TO_CRIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_PGRP_TO_CRIT_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_PGRP_TO_CRIT_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_OBJ_COMMENTS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_OBJ_COMMENTS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_PROCESS_TO_CRIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_PROCESS_TO_CRIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_PROCESS_TO_CRIT_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_PROCESS_TO_CRIT_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_RECORD', 'DATE_STARTED');
		if @ex > 0
		begin
			UPDATE AM_RECORD SET DATE_STARTED = DATEADD(MI, @timeDifferece, DATE_STARTED) WHERE DATE_STARTED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_RECORD', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE AM_RECORD SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_RECORD', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_RECORD SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_RECORD_HIST', 'DATE_STARTED');
		if @ex > 0
		begin
			UPDATE AM_RECORD_HIST SET DATE_STARTED = DATEADD(MI, @timeDifferece, DATE_STARTED) WHERE DATE_STARTED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_RECORD_HIST', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE AM_RECORD_HIST SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_RECORD_HIST', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE AM_RECORD_HIST SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_RECORD_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_RECORD_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_RECORD_HIST', 'DATE_APPROVED');
		if @ex > 0
		begin
			UPDATE AM_RECORD_HIST SET DATE_APPROVED = DATEADD(MI, @timeDifferece, DATE_APPROVED) WHERE DATE_APPROVED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_RESULT', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE AM_RESULT SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_RESULT_HIST', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE AM_RESULT_HIST SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_SKILLS_TO_EMP', 'DATE_SKILL_OBTAINED');
		if @ex > 0
		begin
			UPDATE AM_SKILLS_TO_EMP SET DATE_SKILL_OBTAINED = DATEADD(MI, @timeDifferece, DATE_SKILL_OBTAINED) WHERE DATE_SKILL_OBTAINED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_SKILLS_TO_EMP', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE AM_SKILLS_TO_EMP SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_SKILLS_TO_EMP', 'DATE_SKILL_EXPIRES');
		if @ex > 0
		begin
			UPDATE AM_SKILLS_TO_EMP SET DATE_SKILL_EXPIRES = DATEADD(MI, @timeDifferece, DATE_SKILL_EXPIRES) WHERE DATE_SKILL_EXPIRES IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_SKILLS_TO_EMP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_SKILLS_TO_EMP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_SKILLS_TO_EMP_HIST', 'DATE_SKILL_OBTAINED');
		if @ex > 0
		begin
			UPDATE AM_SKILLS_TO_EMP_HIST SET DATE_SKILL_OBTAINED = DATEADD(MI, @timeDifferece, DATE_SKILL_OBTAINED) WHERE DATE_SKILL_OBTAINED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_SKILLS_TO_EMP_HIST', 'DATE_SKILL_EXPIRES');
		if @ex > 0
		begin
			UPDATE AM_SKILLS_TO_EMP_HIST SET DATE_SKILL_EXPIRES = DATEADD(MI, @timeDifferece, DATE_SKILL_EXPIRES) WHERE DATE_SKILL_EXPIRES IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_SKILLS_TO_EMP_HIST', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE AM_SKILLS_TO_EMP_HIST SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AP_ARCHIVE_RECORDS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AP_ARCHIVE_RECORDS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_SKILLS_TO_EMP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_SKILLS_TO_EMP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AM_TYPE', 'REV_DATE');
		if @ex > 0
		begin
			UPDATE AM_TYPE SET REV_DATE = DATEADD(MI, @timeDifferece, REV_DATE) WHERE REV_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AP_PURGE_RECORDS', 'DATE_APPROVED');
		if @ex > 0
		begin
			UPDATE AP_PURGE_RECORDS SET DATE_APPROVED = DATEADD(MI, @timeDifferece, DATE_APPROVED) WHERE DATE_APPROVED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AP_PURGE_RECORDS', 'DATE_DESTROY');
		if @ex > 0
		begin
			UPDATE AP_PURGE_RECORDS SET DATE_DESTROY = DATEADD(MI, @timeDifferece, DATE_DESTROY) WHERE DATE_DESTROY IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AP_PURGE_RECORDS', 'DATE_SCHEDULED');
		if @ex > 0
		begin
			UPDATE AP_PURGE_RECORDS SET DATE_SCHEDULED = DATEADD(MI, @timeDifferece, DATE_SCHEDULED) WHERE DATE_SCHEDULED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AP_ARCHIVE_RECORDS', 'REFERENCE_DATE');
		if @ex > 0
		begin
			UPDATE AP_ARCHIVE_RECORDS SET REFERENCE_DATE = DATEADD(MI, @timeDifferece, REFERENCE_DATE) WHERE REFERENCE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_AGING', 'ACTION_DATE');
		if @ex > 0
		begin
			UPDATE APQ_AGING SET ACTION_DATE = DATEADD(MI, @timeDifferece, ACTION_DATE) WHERE ACTION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('AP_PURGE_RECORDS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AP_PURGE_RECORDS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_APPROVALS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE APQ_APPROVALS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_APPR', 'DATETIME_APPR');
		if @ex > 0
		begin
			UPDATE APQ_APPR SET DATETIME_APPR = DATEADD(MI, @timeDifferece, DATETIME_APPR) WHERE DATETIME_APPR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_CUSTOM_DATA', 'DATE_VALUE');
		if @ex > 0
		begin
			UPDATE APQ_CUSTOM_DATA SET DATE_VALUE = DATEADD(MI, @timeDifferece, DATE_VALUE) WHERE DATE_VALUE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_AGING', 'PREV_ACTION_DATE');
		if @ex > 0
		begin
			UPDATE APQ_AGING SET PREV_ACTION_DATE = DATEADD(MI, @timeDifferece, PREV_ACTION_DATE) WHERE PREV_ACTION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_CUSTOM_DATA', 'END_TIME');
		if @ex > 0
		begin
			UPDATE APQ_CUSTOM_DATA SET END_TIME = DATEADD(MI, @timeDifferece, END_TIME) WHERE END_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_CUSTOM_DATA', 'START_TIME');
		if @ex > 0
		begin
			UPDATE APQ_CUSTOM_DATA SET START_TIME = DATEADD(MI, @timeDifferece, START_TIME) WHERE START_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_CUSTOM_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE APQ_CUSTOM_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_RECORD', 'DUE_DATE');
		if @ex > 0
		begin
			UPDATE APQ_RECORD SET DUE_DATE = DATEADD(MI, @timeDifferece, DUE_DATE) WHERE DUE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_RECORD', 'APQ_EXTENSION');
		if @ex > 0
		begin
			UPDATE APQ_RECORD SET APQ_EXTENSION = DATEADD(MI, @timeDifferece, APQ_EXTENSION) WHERE APQ_EXTENSION IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_RECORD', 'DATE_RISK_COMPLETED');
		if @ex > 0
		begin
			UPDATE APQ_RECORD SET DATE_RISK_COMPLETED = DATEADD(MI, @timeDifferece, DATE_RISK_COMPLETED) WHERE DATE_RISK_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_RECORD', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE APQ_RECORD SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_RECORD', 'APQ_DATE_CREAT');
		if @ex > 0
		begin
			UPDATE APQ_RECORD SET APQ_DATE_CREAT = DATEADD(MI, @timeDifferece, APQ_DATE_CREAT) WHERE APQ_DATE_CREAT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_RECORD', 'PROCESS_DATE_APPR');
		if @ex > 0
		begin
			UPDATE APQ_RECORD SET PROCESS_DATE_APPR = DATEADD(MI, @timeDifferece, PROCESS_DATE_APPR) WHERE PROCESS_DATE_APPR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_RECORD', 'PROCESS_DATE_WP');
		if @ex > 0
		begin
			UPDATE APQ_RECORD SET PROCESS_DATE_WP = DATEADD(MI, @timeDifferece, PROCESS_DATE_WP) WHERE PROCESS_DATE_WP IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_RECORD_HIST', 'APQ_DATE_CREAT');
		if @ex > 0
		begin
			UPDATE APQ_RECORD_HIST SET APQ_DATE_CREAT = DATEADD(MI, @timeDifferece, APQ_DATE_CREAT) WHERE APQ_DATE_CREAT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_RECORD_HIST', 'DUE_DATE');
		if @ex > 0
		begin
			UPDATE APQ_RECORD_HIST SET DUE_DATE = DATEADD(MI, @timeDifferece, DUE_DATE) WHERE DUE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_RECORD_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE APQ_RECORD_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_RECORD_HIST', 'APQ_EXTENSION');
		if @ex > 0
		begin
			UPDATE APQ_RECORD_HIST SET APQ_EXTENSION = DATEADD(MI, @timeDifferece, APQ_EXTENSION) WHERE APQ_EXTENSION IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_RECORD', 'PROCESS_DATE_CLS');
		if @ex > 0
		begin
			UPDATE APQ_RECORD SET PROCESS_DATE_CLS = DATEADD(MI, @timeDifferece, PROCESS_DATE_CLS) WHERE PROCESS_DATE_CLS IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_RECORD_HIST', 'DATE_RISK_COMPLETED');
		if @ex > 0
		begin
			UPDATE APQ_RECORD_HIST SET DATE_RISK_COMPLETED = DATEADD(MI, @timeDifferece, DATE_RISK_COMPLETED) WHERE DATE_RISK_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_RECORD_HIST', 'PROCESS_DATE_WP');
		if @ex > 0
		begin
			UPDATE APQ_RECORD_HIST SET PROCESS_DATE_WP = DATEADD(MI, @timeDifferece, PROCESS_DATE_WP) WHERE PROCESS_DATE_WP IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_RECORD_HIST', 'PROCESS_DATE_APPR');
		if @ex > 0
		begin
			UPDATE APQ_RECORD_HIST SET PROCESS_DATE_APPR = DATEADD(MI, @timeDifferece, PROCESS_DATE_APPR) WHERE PROCESS_DATE_APPR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_RECORD_HIST', 'PROCESS_DATE_CLS');
		if @ex > 0
		begin
			UPDATE APQ_RECORD_HIST SET PROCESS_DATE_CLS = DATEADD(MI, @timeDifferece, PROCESS_DATE_CLS) WHERE PROCESS_DATE_CLS IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_RECORD', 'PROCESS_DATE_WCL');
		if @ex > 0
		begin
			UPDATE APQ_RECORD SET PROCESS_DATE_WCL = DATEADD(MI, @timeDifferece, PROCESS_DATE_WCL) WHERE PROCESS_DATE_WCL IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_RECORD_HIST', 'PROCESS_DATE_WCL');
		if @ex > 0
		begin
			UPDATE APQ_RECORD_HIST SET PROCESS_DATE_WCL = DATEADD(MI, @timeDifferece, PROCESS_DATE_WCL) WHERE PROCESS_DATE_WCL IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_SUBSCRIPTION_RELATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE APQ_SUBSCRIPTION_RELATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_TASK_PLAN', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE APQ_TASK_PLAN SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_TASK_PLAN', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE APQ_TASK_PLAN SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_TASK_PLAN', 'DATE_ACTION_DUE');
		if @ex > 0
		begin
			UPDATE APQ_TASK_PLAN SET DATE_ACTION_DUE = DATEADD(MI, @timeDifferece, DATE_ACTION_DUE) WHERE DATE_ACTION_DUE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_TASK_PLAN', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE APQ_TASK_PLAN SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_TASK_PLAN', 'SCHEDULED_START_DATE');
		if @ex > 0
		begin
			UPDATE APQ_TASK_PLAN SET SCHEDULED_START_DATE = DATEADD(MI, @timeDifferece, SCHEDULED_START_DATE) WHERE SCHEDULED_START_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_TASK_PLAN_HIST', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE APQ_TASK_PLAN_HIST SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_TASK_PLAN_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE APQ_TASK_PLAN_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_TASK_PLAN_HIST', 'DATE_ACTION_DUE');
		if @ex > 0
		begin
			UPDATE APQ_TASK_PLAN_HIST SET DATE_ACTION_DUE = DATEADD(MI, @timeDifferece, DATE_ACTION_DUE) WHERE DATE_ACTION_DUE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_TASK_PLAN_HIST', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE APQ_TASK_PLAN_HIST SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_TASK_PLAN_HIST', 'SCHEDULED_START_DATE');
		if @ex > 0
		begin
			UPDATE APQ_TASK_PLAN_HIST SET SCHEDULED_START_DATE = DATEADD(MI, @timeDifferece, SCHEDULED_START_DATE) WHERE SCHEDULED_START_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_TYPE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE APQ_TYPE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_TYPE', 'NEXT_RUN_DATE');
		if @ex > 0
		begin
			UPDATE APQ_TYPE SET NEXT_RUN_DATE = DATEADD(MI, @timeDifferece, NEXT_RUN_DATE) WHERE NEXT_RUN_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_TYPE_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE APQ_TYPE_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('APQ_TYPE_HIST', 'NEXT_RUN_DATE');
		if @ex > 0
		begin
			UPDATE APQ_TYPE_HIST SET NEXT_RUN_DATE = DATEADD(MI, @timeDifferece, NEXT_RUN_DATE) WHERE NEXT_RUN_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_5WHY_POPUP_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_5WHY_POPUP_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_6M_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_6M_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_AGING', 'ACTION_DATE');
		if @ex > 0
		begin
			UPDATE CA_AGING SET ACTION_DATE = DATEADD(MI, @timeDifferece, ACTION_DATE) WHERE ACTION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_AGING', 'PREV_ACTION_DATE');
		if @ex > 0
		begin
			UPDATE CA_AGING SET PREV_ACTION_DATE = DATEADD(MI, @timeDifferece, PREV_ACTION_DATE) WHERE PREV_ACTION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_APPR', 'DATETIME_APPR');
		if @ex > 0
		begin
			UPDATE CA_APPR SET DATETIME_APPR = DATEADD(MI, @timeDifferece, DATETIME_APPR) WHERE DATETIME_APPR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_APPROVALS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_APPROVALS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_5WHY_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_5WHY_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_ATTACH_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_ATTACH_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_CATEGORY', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CA_CATEGORY SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_CLS_POPUP', 'MFG_DATE');
		if @ex > 0
		begin
			UPDATE CA_CLS_POPUP SET MFG_DATE = DATEADD(MI, @timeDifferece, MFG_DATE) WHERE MFG_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_CLS_POPUP', 'INSP_DATE');
		if @ex > 0
		begin
			UPDATE CA_CLS_POPUP SET INSP_DATE = DATEADD(MI, @timeDifferece, INSP_DATE) WHERE INSP_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_CLS_POPUP', 'L_I_C_DATE');
		if @ex > 0
		begin
			UPDATE CA_CLS_POPUP SET L_I_C_DATE = DATEADD(MI, @timeDifferece, L_I_C_DATE) WHERE L_I_C_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_CONCESSION_POPUP', 'DATE_MODIFIED_REASON');
		if @ex > 0
		begin
			UPDATE CA_CONCESSION_POPUP SET DATE_MODIFIED_REASON = DATEADD(MI, @timeDifferece, DATE_MODIFIED_REASON) WHERE DATE_MODIFIED_REASON IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_CLS_POPUP', 'PBM_DATE');
		if @ex > 0
		begin
			UPDATE CA_CLS_POPUP SET PBM_DATE = DATEADD(MI, @timeDifferece, PBM_DATE) WHERE PBM_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_CONCESSION_POPUP', 'DATE_MODIFIED_ADVERSE');
		if @ex > 0
		begin
			UPDATE CA_CONCESSION_POPUP SET DATE_MODIFIED_ADVERSE = DATEADD(MI, @timeDifferece, DATE_MODIFIED_ADVERSE) WHERE DATE_MODIFIED_ADVERSE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_CONCLUSION_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_CONCLUSION_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_CONCESSION_POPUP', 'DATE_MODIFIED_EFFECT');
		if @ex > 0
		begin
			UPDATE CA_CONCESSION_POPUP SET DATE_MODIFIED_EFFECT = DATEADD(MI, @timeDifferece, DATE_MODIFIED_EFFECT) WHERE DATE_MODIFIED_EFFECT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_BUYER_POPUP', 'SHORT_BY_DATE');
		if @ex > 0
		begin
			UPDATE CA_BUYER_POPUP SET SHORT_BY_DATE = DATEADD(MI, @timeDifferece, SHORT_BY_DATE) WHERE SHORT_BY_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_CONCLUSION_POPUP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_CONCLUSION_POPUP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_ENVIRONMENT_POPUP', 'DATE_OF_BIRTH');
		if @ex > 0
		begin
			UPDATE CA_ENVIRONMENT_POPUP SET DATE_OF_BIRTH = DATEADD(MI, @timeDifferece, DATE_OF_BIRTH) WHERE DATE_OF_BIRTH IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_CUSTOM_DATA', 'DATE_VALUE');
		if @ex > 0
		begin
			UPDATE CA_CUSTOM_DATA SET DATE_VALUE = DATEADD(MI, @timeDifferece, DATE_VALUE) WHERE DATE_VALUE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_ENVIRONMENT_POPUP', 'DATE_OF_INCIDENT');
		if @ex > 0
		begin
			UPDATE CA_ENVIRONMENT_POPUP SET DATE_OF_INCIDENT = DATEADD(MI, @timeDifferece, DATE_OF_INCIDENT) WHERE DATE_OF_INCIDENT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_ENVIRONMENT_WITNESS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_ENVIRONMENT_WITNESS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_FOLLOWUP_HIST', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE CA_FOLLOWUP_HIST SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_GENERIC_POP1', 'DATE_DISCOVERED');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP1 SET DATE_DISCOVERED = DATEADD(MI, @timeDifferece, DATE_DISCOVERED) WHERE DATE_DISCOVERED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_ENVIRONMENT_POPUP', 'DATE_REPORTED');
		if @ex > 0
		begin
			UPDATE CA_ENVIRONMENT_POPUP SET DATE_REPORTED = DATEADD(MI, @timeDifferece, DATE_REPORTED) WHERE DATE_REPORTED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_CUSTOM_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_CUSTOM_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_FOUND');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_FOUND = DATEADD(MI, @timeDifferece, DATE_FOUND) WHERE DATE_FOUND IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_ENVIRONMENT_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_ENVIRONMENT_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_RESP_CMPLT');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_RESP_CMPLT = DATEADD(MI, @timeDifferece, DATE_RESP_CMPLT) WHERE DATE_RESP_CMPLT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_FLWUP_CMPLT');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_FLWUP_CMPLT = DATEADD(MI, @timeDifferece, DATE_FLWUP_CMPLT) WHERE DATE_FLWUP_CMPLT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_ENG_APPROVAL');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_ENG_APPROVAL = DATEADD(MI, @timeDifferece, DATE_ENG_APPROVAL) WHERE DATE_ENG_APPROVAL IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_CUST_SUBMIT');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_CUST_SUBMIT = DATEADD(MI, @timeDifferece, DATE_CUST_SUBMIT) WHERE DATE_CUST_SUBMIT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_DRAFT_SUBMIT');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_DRAFT_SUBMIT = DATEADD(MI, @timeDifferece, DATE_DRAFT_SUBMIT) WHERE DATE_DRAFT_SUBMIT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_ADV_RELEASE');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_ADV_RELEASE = DATEADD(MI, @timeDifferece, DATE_ADV_RELEASE) WHERE DATE_ADV_RELEASE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_CUST_DISP');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_CUST_DISP = DATEADD(MI, @timeDifferece, DATE_CUST_DISP) WHERE DATE_CUST_DISP IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_ATTACHMENT');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_ATTACHMENT = DATEADD(MI, @timeDifferece, DATE_ATTACHMENT) WHERE DATE_ATTACHMENT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'CHANGE_DOC_START_DATE');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET CHANGE_DOC_START_DATE = DATEADD(MI, @timeDifferece, CHANGE_DOC_START_DATE) WHERE CHANGE_DOC_START_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_MFG_RELEASE');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_MFG_RELEASE = DATEADD(MI, @timeDifferece, DATE_MFG_RELEASE) WHERE DATE_MFG_RELEASE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_CHNG_DOC_CMPLT');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_CHNG_DOC_CMPLT = DATEADD(MI, @timeDifferece, DATE_CHNG_DOC_CMPLT) WHERE DATE_CHNG_DOC_CMPLT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'PLANNED_DATE_ENG_APPROVAL');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET PLANNED_DATE_ENG_APPROVAL = DATEADD(MI, @timeDifferece, PLANNED_DATE_ENG_APPROVAL) WHERE PLANNED_DATE_ENG_APPROVAL IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_MARINE_LOCATION_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_MARINE_LOCATION_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_HUMAN_FACTOR_CATEGORY', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CA_HUMAN_FACTOR_CATEGORY SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_REQ_RELEASE');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_REQ_RELEASE = DATEADD(MI, @timeDifferece, DATE_REQ_RELEASE) WHERE DATE_REQ_RELEASE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_POPUP_CA', 'MFG_PURCH_DATE');
		if @ex > 0
		begin
			UPDATE CA_POPUP_CA SET MFG_PURCH_DATE = DATEADD(MI, @timeDifferece, MFG_PURCH_DATE) WHERE MFG_PURCH_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_SUPREC_POP_HEADER', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_SUPREC_POP_HEADER SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_SUPREC_POP_DETAIL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_SUPREC_POP_DETAIL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_SUPREC_POP_HEADER_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_SUPREC_POP_HEADER_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_TASK_PLAN', 'DATE_VERIFIED');
		if @ex > 0
		begin
			UPDATE CA_TASK_PLAN SET DATE_VERIFIED = DATEADD(MI, @timeDifferece, DATE_VERIFIED) WHERE DATE_VERIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_SUBSCRIPTION_RELATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_SUBSCRIPTION_RELATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_SUPREC_POP_DETAIL_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_SUPREC_POP_DETAIL_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_TASK_PLAN_HIST', 'DATE_VERIFIED');
		if @ex > 0
		begin
			UPDATE CA_TASK_PLAN_HIST SET DATE_VERIFIED = DATEADD(MI, @timeDifferece, DATE_VERIFIED) WHERE DATE_VERIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_TASK_PLAN', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_TASK_PLAN SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_TYPE', 'REV_DATE');
		if @ex > 0
		begin
			UPDATE CA_TYPE SET REV_DATE = DATEADD(MI, @timeDifferece, REV_DATE) WHERE REV_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_TASK_PLAN_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_TASK_PLAN_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CA_TYPE_HIST', 'REV_DATE');
		if @ex > 0
		begin
			UPDATE CA_TYPE_HIST SET REV_DATE = DATEADD(MI, @timeDifferece, REV_DATE) WHERE REV_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CALINE_CA_CO', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE CALINE_CA_CO SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CALINE_CA_CO_HIST', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE CALINE_CA_CO_HIST SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CALINE_CLS', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE CALINE_CLS SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CALINE_CLS_HIST', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE CALINE_CLS_HIST SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CALINE_CLS', 'DATE_TEAM_RECOGNIZED');
		if @ex > 0
		begin
			UPDATE CALINE_CLS SET DATE_TEAM_RECOGNIZED = DATEADD(MI, @timeDifferece, DATE_TEAM_RECOGNIZED) WHERE DATE_TEAM_RECOGNIZED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CALINE_CLS_HIST', 'DATE_TEAM_RECOGNIZED');
		if @ex > 0
		begin
			UPDATE CALINE_CLS_HIST SET DATE_TEAM_RECOGNIZED = DATEADD(MI, @timeDifferece, DATE_TEAM_RECOGNIZED) WHERE DATE_TEAM_RECOGNIZED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CALINE_D', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE CALINE_D SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CALINE_D', 'DATE_ERA_COMPLETE');
		if @ex > 0
		begin
			UPDATE CALINE_D SET DATE_ERA_COMPLETE = DATEADD(MI, @timeDifferece, DATE_ERA_COMPLETE) WHERE DATE_ERA_COMPLETE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CALINE_D', 'DATE_CONTAIN_COMPLETE');
		if @ex > 0
		begin
			UPDATE CALINE_D SET DATE_CONTAIN_COMPLETE = DATEADD(MI, @timeDifferece, DATE_CONTAIN_COMPLETE) WHERE DATE_CONTAIN_COMPLETE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CALINE_D', 'DATE_CONTAINMENT_DUE');
		if @ex > 0
		begin
			UPDATE CALINE_D SET DATE_CONTAINMENT_DUE = DATEADD(MI, @timeDifferece, DATE_CONTAINMENT_DUE) WHERE DATE_CONTAINMENT_DUE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CALINE_D', 'DATE_RISK_COMPLETED');
		if @ex > 0
		begin
			UPDATE CALINE_D SET DATE_RISK_COMPLETED = DATEADD(MI, @timeDifferece, DATE_RISK_COMPLETED) WHERE DATE_RISK_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CALINE_D_HIST', 'DATE_ERA_COMPLETE');
		if @ex > 0
		begin
			UPDATE CALINE_D_HIST SET DATE_ERA_COMPLETE = DATEADD(MI, @timeDifferece, DATE_ERA_COMPLETE) WHERE DATE_ERA_COMPLETE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CALINE_D_HIST', 'DATE_CONTAIN_COMPLETE');
		if @ex > 0
		begin
			UPDATE CALINE_D_HIST SET DATE_CONTAIN_COMPLETE = DATEADD(MI, @timeDifferece, DATE_CONTAIN_COMPLETE) WHERE DATE_CONTAIN_COMPLETE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CALINE_D_HIST', 'DATE_CONTAINMENT_DUE');
		if @ex > 0
		begin
			UPDATE CALINE_D_HIST SET DATE_CONTAINMENT_DUE = DATEADD(MI, @timeDifferece, DATE_CONTAINMENT_DUE) WHERE DATE_CONTAINMENT_DUE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CALINE_D_HIST', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE CALINE_D_HIST SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CALINE_D_HIST', 'DATE_RISK_COMPLETED');
		if @ex > 0
		begin
			UPDATE CALINE_D_HIST SET DATE_RISK_COMPLETED = DATEADD(MI, @timeDifferece, DATE_RISK_COMPLETED) WHERE DATE_RISK_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CFG_WORK_ORDERS_EXCLUSION', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CFG_WORK_ORDERS_EXCLUSION SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_5WHY_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_5WHY_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_5WHY_POPUP_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_5WHY_POPUP_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_APPR', 'DATETIME_APPR');
		if @ex > 0
		begin
			UPDATE CH_APPR SET DATETIME_APPR = DATEADD(MI, @timeDifferece, DATETIME_APPR) WHERE DATETIME_APPR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_AGING', 'PREV_ACTION_DATE');
		if @ex > 0
		begin
			UPDATE CH_AGING SET PREV_ACTION_DATE = DATEADD(MI, @timeDifferece, PREV_ACTION_DATE) WHERE PREV_ACTION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_AGING', 'ACTION_DATE');
		if @ex > 0
		begin
			UPDATE CH_AGING SET ACTION_DATE = DATEADD(MI, @timeDifferece, ACTION_DATE) WHERE ACTION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_ATTACH_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_ATTACH_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_CCA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_CCA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_CCA_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_CCA_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_CLOSURE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_CLOSURE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_CLOSURE_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_CLOSURE_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_COMPLAINT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_COMPLAINT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_COMPLAINT_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_COMPLAINT_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_COMPLAINT_MED', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_COMPLAINT_MED SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_COMPLAINT_MED_AUDIT', 'DATE_OF_IMPLANT');
		if @ex > 0
		begin
			UPDATE CH_COMPLAINT_MED_AUDIT SET DATE_OF_IMPLANT = DATEADD(MI, @timeDifferece, DATE_OF_IMPLANT) WHERE DATE_OF_IMPLANT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_COMPLAINT_MED_AUDIT', 'DATE_OF_EXPLANT');
		if @ex > 0
		begin
			UPDATE CH_COMPLAINT_MED_AUDIT SET DATE_OF_EXPLANT = DATEADD(MI, @timeDifferece, DATE_OF_EXPLANT) WHERE DATE_OF_EXPLANT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_COMPLAINT_MED_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_COMPLAINT_MED_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_COMPLAINT_STD', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_COMPLAINT_STD SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_COMPLAINT_STD_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_COMPLAINT_STD_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_CONCLUSION_POPUP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_CONCLUSION_POPUP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_CONCLUSION_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_CONCLUSION_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_COST_WORK_TYPE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CH_COST_WORK_TYPE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_CUSTOM_DATA', 'DATE_VALUE');
		if @ex > 0
		begin
			UPDATE CH_CUSTOM_DATA SET DATE_VALUE = DATEADD(MI, @timeDifferece, DATE_VALUE) WHERE DATE_VALUE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_CUSTOM_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_CUSTOM_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_CUSTOMER_RETURN_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_CUSTOMER_RETURN_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_CUSTOMER_RETURN_POPUP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_CUSTOMER_RETURN_POPUP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_CUSTOMER_TYPE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CH_CUSTOMER_TYPE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_DEVICE_HISTORY_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_DEVICE_HISTORY_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_DEVICE_HISTORY_POPUP', 'MANUFACTURE_DATE');
		if @ex > 0
		begin
			UPDATE CH_DEVICE_HISTORY_POPUP SET MANUFACTURE_DATE = DATEADD(MI, @timeDifferece, MANUFACTURE_DATE) WHERE MANUFACTURE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_DEVICE_HISTORY_POPUP', 'EXPIRATION_DATE');
		if @ex > 0
		begin
			UPDATE CH_DEVICE_HISTORY_POPUP SET EXPIRATION_DATE = DATEADD(MI, @timeDifferece, EXPIRATION_DATE) WHERE EXPIRATION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_DEVICE_HISTORY_POPUP', 'DATE_INVEST_ASSIGNED');
		if @ex > 0
		begin
			UPDATE CH_DEVICE_HISTORY_POPUP SET DATE_INVEST_ASSIGNED = DATEADD(MI, @timeDifferece, DATE_INVEST_ASSIGNED) WHERE DATE_INVEST_ASSIGNED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_DEVICE_HISTORY_POPUP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_DEVICE_HISTORY_POPUP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_DEVICE_HISTORY_POPUP_HIST', 'MANUFACTURE_DATE');
		if @ex > 0
		begin
			UPDATE CH_DEVICE_HISTORY_POPUP_HIST SET MANUFACTURE_DATE = DATEADD(MI, @timeDifferece, MANUFACTURE_DATE) WHERE MANUFACTURE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_DEVICE_HISTORY_POPUP_HIST', 'DATE_INVEST_ASSIGNED');
		if @ex > 0
		begin
			UPDATE CH_DEVICE_HISTORY_POPUP_HIST SET DATE_INVEST_ASSIGNED = DATEADD(MI, @timeDifferece, DATE_INVEST_ASSIGNED) WHERE DATE_INVEST_ASSIGNED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_DEVICE_HISTORY_POPUP_HIST', 'EXPIRATION_DATE');
		if @ex > 0
		begin
			UPDATE CH_DEVICE_HISTORY_POPUP_HIST SET EXPIRATION_DATE = DATEADD(MI, @timeDifferece, EXPIRATION_DATE) WHERE EXPIRATION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_ENVIRONMENT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CH_ENVIRONMENT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_EVALUATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_EVALUATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_EVALUATION_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_EVALUATION_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_EVALUATION_MED', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_EVALUATION_MED SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_EVALUATION_MED_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_EVALUATION_MED_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_EVALUATION_STD', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_EVALUATION_STD SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_EVALUATION_STD_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_EVALUATION_STD_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_EVENT_LOCATION', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CH_EVENT_LOCATION SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION', 'CH_DATE_CREAT');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION SET CH_DATE_CREAT = DATEADD(MI, @timeDifferece, CH_DATE_CREAT) WHERE CH_DATE_CREAT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION', 'PROCESS_DATE_NEW');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION SET PROCESS_DATE_NEW = DATEADD(MI, @timeDifferece, PROCESS_DATE_NEW) WHERE PROCESS_DATE_NEW IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION', 'CH_DATE_AWARE');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION SET CH_DATE_AWARE = DATEADD(MI, @timeDifferece, CH_DATE_AWARE) WHERE CH_DATE_AWARE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION', 'PROCESS_DATE_WC');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION SET PROCESS_DATE_WC = DATEADD(MI, @timeDifferece, PROCESS_DATE_WC) WHERE PROCESS_DATE_WC IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION', 'PROCESS_DATE_WE');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION SET PROCESS_DATE_WE = DATEADD(MI, @timeDifferece, PROCESS_DATE_WE) WHERE PROCESS_DATE_WE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION', 'PROCESS_DATE_WA');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION SET PROCESS_DATE_WA = DATEADD(MI, @timeDifferece, PROCESS_DATE_WA) WHERE PROCESS_DATE_WA IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION', 'PROCESS_DATE_WCA');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION SET PROCESS_DATE_WCA = DATEADD(MI, @timeDifferece, PROCESS_DATE_WCA) WHERE PROCESS_DATE_WCA IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION', 'PROCESS_DATE_WCL');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION SET PROCESS_DATE_WCL = DATEADD(MI, @timeDifferece, PROCESS_DATE_WCL) WHERE PROCESS_DATE_WCL IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION_AUDIT', 'CH_DATE_CREAT');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_AUDIT SET CH_DATE_CREAT = DATEADD(MI, @timeDifferece, CH_DATE_CREAT) WHERE CH_DATE_CREAT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION_AUDIT', 'CH_DATE_AWARE');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_AUDIT SET CH_DATE_AWARE = DATEADD(MI, @timeDifferece, CH_DATE_AWARE) WHERE CH_DATE_AWARE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION_AUDIT', 'PROCESS_DATE_NEW');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_AUDIT SET PROCESS_DATE_NEW = DATEADD(MI, @timeDifferece, PROCESS_DATE_NEW) WHERE PROCESS_DATE_NEW IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION_AUDIT', 'PROCESS_DATE_WC');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_AUDIT SET PROCESS_DATE_WC = DATEADD(MI, @timeDifferece, PROCESS_DATE_WC) WHERE PROCESS_DATE_WC IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION_AUDIT', 'PROCESS_DATE_WE');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_AUDIT SET PROCESS_DATE_WE = DATEADD(MI, @timeDifferece, PROCESS_DATE_WE) WHERE PROCESS_DATE_WE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION_AUDIT', 'PROCESS_DATE_WA');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_AUDIT SET PROCESS_DATE_WA = DATEADD(MI, @timeDifferece, PROCESS_DATE_WA) WHERE PROCESS_DATE_WA IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION_AUDIT', 'PROCESS_DATE_WCA');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_AUDIT SET PROCESS_DATE_WCA = DATEADD(MI, @timeDifferece, PROCESS_DATE_WCA) WHERE PROCESS_DATE_WCA IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION_AUDIT', 'PROCESS_DATE_WCL');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_AUDIT SET PROCESS_DATE_WCL = DATEADD(MI, @timeDifferece, PROCESS_DATE_WCL) WHERE PROCESS_DATE_WCL IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION_MED', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_MED SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION_MED_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_MED_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION_AUDIT', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_AUDIT SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION_STD', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_STD SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IDENTIFICATION_STD_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_STD_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IMPLANT_REPORT_TYPE_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_REPORT_TYPE_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IMPLANT_REPORT_TYPE_POPUP', 'EU_MDV_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_REPORT_TYPE_POPUP SET EU_MDV_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, EU_MDV_DATE_REPORTABLE) WHERE EU_MDV_DATE_REPORTABLE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IMPLANT_REPORT_TYPE_POPUP', 'US_FDA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_REPORT_TYPE_POPUP SET US_FDA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, US_FDA_DATE_REPORTABLE) WHERE US_FDA_DATE_REPORTABLE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IMPLANT_REPORT_TYPE_POPUP', 'JAPAN_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_REPORT_TYPE_POPUP SET JAPAN_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, JAPAN_DATE_REPORTABLE) WHERE JAPAN_DATE_REPORTABLE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IMPLANT_REPORT_TYPE_POPUP', 'CANADA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_REPORT_TYPE_POPUP SET CANADA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, CANADA_DATE_REPORTABLE) WHERE CANADA_DATE_REPORTABLE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IMPLANT_RPT_TYPE_POP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_RPT_TYPE_POP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IMPLANT_RPT_TYPE_POP_HIST', 'US_FDA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_RPT_TYPE_POP_HIST SET US_FDA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, US_FDA_DATE_REPORTABLE) WHERE US_FDA_DATE_REPORTABLE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IMPLANT_REPORT_TYPE_POPUP', 'AUSTRALIA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_REPORT_TYPE_POPUP SET AUSTRALIA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, AUSTRALIA_DATE_REPORTABLE) WHERE AUSTRALIA_DATE_REPORTABLE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IMPLANT_RPT_TYPE_POP_HIST', 'CANADA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_RPT_TYPE_POP_HIST SET CANADA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, CANADA_DATE_REPORTABLE) WHERE CANADA_DATE_REPORTABLE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IMPLANT_RPT_TYPE_POP_HIST', 'JAPAN_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_RPT_TYPE_POP_HIST SET JAPAN_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, JAPAN_DATE_REPORTABLE) WHERE JAPAN_DATE_REPORTABLE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IMPLANT_RPT_TYPE_POP_HIST', 'EU_MDV_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_RPT_TYPE_POP_HIST SET EU_MDV_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, EU_MDV_DATE_REPORTABLE) WHERE EU_MDV_DATE_REPORTABLE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_IMPLANT_RPT_TYPE_POP_HIST', 'AUSTRALIA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_RPT_TYPE_POP_HIST SET AUSTRALIA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, AUSTRALIA_DATE_REPORTABLE) WHERE AUSTRALIA_DATE_REPORTABLE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_MARINE_LOCATION_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_MARINE_LOCATION_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_MANUFACTURER_SITE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CH_MANUFACTURER_SITE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_PRODUCT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_PRODUCT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_PRODUCT_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_PRODUCT_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_PRODUCT_GROUP', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CH_PRODUCT_GROUP SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_PRODUCT_MED', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_PRODUCT_MED SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_PRODUCT_MED_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_PRODUCT_MED_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_PRODUCT_STD', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_PRODUCT_STD SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_PRODUCT_STD_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_PRODUCT_STD_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_PRODUCT_SUBGROUP', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CH_PRODUCT_SUBGROUP SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP', 'EU_MDV_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP SET EU_MDV_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, EU_MDV_DATE_REPORTABLE) WHERE EU_MDV_DATE_REPORTABLE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP', 'CANADA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP SET CANADA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, CANADA_DATE_REPORTABLE) WHERE CANADA_DATE_REPORTABLE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP', 'JAPAN_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP SET JAPAN_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, JAPAN_DATE_REPORTABLE) WHERE JAPAN_DATE_REPORTABLE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP', 'AUSTRALIA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP SET AUSTRALIA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, AUSTRALIA_DATE_REPORTABLE) WHERE AUSTRALIA_DATE_REPORTABLE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP_HIST', 'US_FDA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP_HIST SET US_FDA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, US_FDA_DATE_REPORTABLE) WHERE US_FDA_DATE_REPORTABLE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP_HIST', 'EU_MDV_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP_HIST SET EU_MDV_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, EU_MDV_DATE_REPORTABLE) WHERE EU_MDV_DATE_REPORTABLE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP_HIST', 'CANADA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP_HIST SET CANADA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, CANADA_DATE_REPORTABLE) WHERE CANADA_DATE_REPORTABLE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP_HIST', 'JAPAN_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP_HIST SET JAPAN_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, JAPAN_DATE_REPORTABLE) WHERE JAPAN_DATE_REPORTABLE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP', 'US_FDA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP SET US_FDA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, US_FDA_DATE_REPORTABLE) WHERE US_FDA_DATE_REPORTABLE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP_HIST', 'AUSTRALIA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP_HIST SET AUSTRALIA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, AUSTRALIA_DATE_REPORTABLE) WHERE AUSTRALIA_DATE_REPORTABLE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_SOURCE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CH_SOURCE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_SUBSCRIPTION_RELATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_SUBSCRIPTION_RELATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_TYPE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CH_TYPE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_WARRANTY_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_WARRANTY_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CH_WARRANTY_POPUP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_WARRANTY_POPUP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CONDTNL_FRMT_EMAIL_RCPNT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CONDTNL_FRMT_EMAIL_RCPNT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT', 'CA_DATE_CREAT');
		if @ex > 0
		begin
			UPDATE CORRECT SET CA_DATE_CREAT = DATEADD(MI, @timeDifferece, CA_DATE_CREAT) WHERE CA_DATE_CREAT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CORRECT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT', 'FLW_DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CORRECT SET FLW_DATE_MODIFIED = DATEADD(MI, @timeDifferece, FLW_DATE_MODIFIED) WHERE FLW_DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT', 'PROCESS_DATE_DIS');
		if @ex > 0
		begin
			UPDATE CORRECT SET PROCESS_DATE_DIS = DATEADD(MI, @timeDifferece, PROCESS_DATE_DIS) WHERE PROCESS_DATE_DIS IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT', 'PROCESS_DATE_CCA');
		if @ex > 0
		begin
			UPDATE CORRECT SET PROCESS_DATE_CCA = DATEADD(MI, @timeDifferece, PROCESS_DATE_CCA) WHERE PROCESS_DATE_CCA IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT', 'PROCESS_DATE_APPR');
		if @ex > 0
		begin
			UPDATE CORRECT SET PROCESS_DATE_APPR = DATEADD(MI, @timeDifferece, PROCESS_DATE_APPR) WHERE PROCESS_DATE_APPR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT', 'PROCESS_DATE_FLW');
		if @ex > 0
		begin
			UPDATE CORRECT SET PROCESS_DATE_FLW = DATEADD(MI, @timeDifferece, PROCESS_DATE_FLW) WHERE PROCESS_DATE_FLW IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT', 'PROCESS_DATE_CLS');
		if @ex > 0
		begin
			UPDATE CORRECT SET PROCESS_DATE_CLS = DATEADD(MI, @timeDifferece, PROCESS_DATE_CLS) WHERE PROCESS_DATE_CLS IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT', 'DATE_RESPONSE_RECEIVED');
		if @ex > 0
		begin
			UPDATE CORRECT SET DATE_RESPONSE_RECEIVED = DATEADD(MI, @timeDifferece, DATE_RESPONSE_RECEIVED) WHERE DATE_RESPONSE_RECEIVED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT_HIST', 'CA_DATE_CREAT');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET CA_DATE_CREAT = DATEADD(MI, @timeDifferece, CA_DATE_CREAT) WHERE CA_DATE_CREAT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT_HIST', 'CA_DATE_REQ');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET CA_DATE_REQ = DATEADD(MI, @timeDifferece, CA_DATE_REQ) WHERE CA_DATE_REQ IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT_HIST', 'CA_FLW_DATE');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET CA_FLW_DATE = DATEADD(MI, @timeDifferece, CA_FLW_DATE) WHERE CA_FLW_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT_HIST', 'FLW_DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET FLW_DATE_MODIFIED = DATEADD(MI, @timeDifferece, FLW_DATE_MODIFIED) WHERE FLW_DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT_HIST', 'PROCESS_DATE_DIS');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET PROCESS_DATE_DIS = DATEADD(MI, @timeDifferece, PROCESS_DATE_DIS) WHERE PROCESS_DATE_DIS IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT_HIST', 'PROCESS_DATE_CCA');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET PROCESS_DATE_CCA = DATEADD(MI, @timeDifferece, PROCESS_DATE_CCA) WHERE PROCESS_DATE_CCA IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT_HIST', 'PROCESS_DATE_APPR');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET PROCESS_DATE_APPR = DATEADD(MI, @timeDifferece, PROCESS_DATE_APPR) WHERE PROCESS_DATE_APPR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT_HIST', 'PROCESS_DATE_FLW');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET PROCESS_DATE_FLW = DATEADD(MI, @timeDifferece, PROCESS_DATE_FLW) WHERE PROCESS_DATE_FLW IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT_HIST', 'PROCESS_DATE_CLS');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET PROCESS_DATE_CLS = DATEADD(MI, @timeDifferece, PROCESS_DATE_CLS) WHERE PROCESS_DATE_CLS IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT_HIST', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT_HIST', 'DATE_RESPONSE_RECEIVED');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET DATE_RESPONSE_RECEIVED = DATEADD(MI, @timeDifferece, DATE_RESPONSE_RECEIVED) WHERE DATE_RESPONSE_RECEIVED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT_HIST', 'DATE_PCA_VERIFIED');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET DATE_PCA_VERIFIED = DATEADD(MI, @timeDifferece, DATE_PCA_VERIFIED) WHERE DATE_PCA_VERIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('CORRECT_HIST', 'DATE_EFFECT_VERIFIED');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET DATE_EFFECT_VERIFIED = DATEADD(MI, @timeDifferece, DATE_EFFECT_VERIFIED) WHERE DATE_EFFECT_VERIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DATA_SEGMENT_SUP_OVERRIDE', 'DATE_APPROVED');
		if @ex > 0
		begin
			UPDATE DATA_SEGMENT_SUP_OVERRIDE SET DATE_APPROVED = DATEADD(MI, @timeDifferece, DATE_APPROVED) WHERE DATE_APPROVED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_AGING', 'ACTION_DATE');
		if @ex > 0
		begin
			UPDATE DM_AGING SET ACTION_DATE = DATEADD(MI, @timeDifferece, ACTION_DATE) WHERE ACTION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_AGING', 'PREV_ACTION_DATE');
		if @ex > 0
		begin
			UPDATE DM_AGING SET PREV_ACTION_DATE = DATEADD(MI, @timeDifferece, PREV_ACTION_DATE) WHERE PREV_ACTION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_CHILD_DOCS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE DM_CHILD_DOCS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_CHILD_DOCS_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE DM_CHILD_DOCS_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_APPR', 'DATETIME_APPR');
		if @ex > 0
		begin
			UPDATE DM_APPR SET DATETIME_APPR = DATEADD(MI, @timeDifferece, DATETIME_APPR) WHERE DATETIME_APPR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_CATEGORY_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE DM_CATEGORY_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_CUSTOM_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE DM_CUSTOM_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT', 'DATE_CHECKEDOUT');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET DATE_CHECKEDOUT = DATEADD(MI, @timeDifferece, DATE_CHECKEDOUT) WHERE DATE_CHECKEDOUT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT', 'DATE_VERIFIED');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET DATE_VERIFIED = DATEADD(MI, @timeDifferece, DATE_VERIFIED) WHERE DATE_VERIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT', 'DOC_REVIEW_DATE');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET DOC_REVIEW_DATE = DATEADD(MI, @timeDifferece, DOC_REVIEW_DATE) WHERE DOC_REVIEW_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT', 'DATE_CREATE');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET DATE_CREATE = DATEADD(MI, @timeDifferece, DATE_CREATE) WHERE DATE_CREATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT', 'DATE_RELEASED');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET DATE_RELEASED = DATEADD(MI, @timeDifferece, DATE_RELEASED) WHERE DATE_RELEASED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT', 'DATE_MODIFIED_SECONDARY');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET DATE_MODIFIED_SECONDARY = DATEADD(MI, @timeDifferece, DATE_MODIFIED_SECONDARY) WHERE DATE_MODIFIED_SECONDARY IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT', 'DATE_CREATE_SECONDARY');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET DATE_CREATE_SECONDARY = DATEADD(MI, @timeDifferece, DATE_CREATE_SECONDARY) WHERE DATE_CREATE_SECONDARY IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT', 'DATE_FILE_MODIFIED_PRIMARY');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET DATE_FILE_MODIFIED_PRIMARY = DATEADD(MI, @timeDifferece, DATE_FILE_MODIFIED_PRIMARY) WHERE DATE_FILE_MODIFIED_PRIMARY IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT', 'DATE_FILE_MODIFIED_SECONDARY');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET DATE_FILE_MODIFIED_SECONDARY = DATEADD(MI, @timeDifferece, DATE_FILE_MODIFIED_SECONDARY) WHERE DATE_FILE_MODIFIED_SECONDARY IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT', 'DATE_CHECKEDIN');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET DATE_CHECKEDIN = DATEADD(MI, @timeDifferece, DATE_CHECKEDIN) WHERE DATE_CHECKEDIN IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'DATE_CHECKEDOUT');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET DATE_CHECKEDOUT = DATEADD(MI, @timeDifferece, DATE_CHECKEDOUT) WHERE DATE_CHECKEDOUT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'DATE_VERIFIED');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET DATE_VERIFIED = DATEADD(MI, @timeDifferece, DATE_VERIFIED) WHERE DATE_VERIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'DOC_REVIEW_DATE');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET DOC_REVIEW_DATE = DATEADD(MI, @timeDifferece, DOC_REVIEW_DATE) WHERE DOC_REVIEW_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'DATE_RELEASED');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET DATE_RELEASED = DATEADD(MI, @timeDifferece, DATE_RELEASED) WHERE DATE_RELEASED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'DATE_CREATE');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET DATE_CREATE = DATEADD(MI, @timeDifferece, DATE_CREATE) WHERE DATE_CREATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'DATE_MODIFIED_SECONDARY');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET DATE_MODIFIED_SECONDARY = DATEADD(MI, @timeDifferece, DATE_MODIFIED_SECONDARY) WHERE DATE_MODIFIED_SECONDARY IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'DATE_CREATE_SECONDARY');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET DATE_CREATE_SECONDARY = DATEADD(MI, @timeDifferece, DATE_CREATE_SECONDARY) WHERE DATE_CREATE_SECONDARY IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'DATE_FILE_MODIFIED_PRIMARY');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET DATE_FILE_MODIFIED_PRIMARY = DATEADD(MI, @timeDifferece, DATE_FILE_MODIFIED_PRIMARY) WHERE DATE_FILE_MODIFIED_PRIMARY IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'DATE_FILE_MODIFIED_SECONDARY');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET DATE_FILE_MODIFIED_SECONDARY = DATEADD(MI, @timeDifferece, DATE_FILE_MODIFIED_SECONDARY) WHERE DATE_FILE_MODIFIED_SECONDARY IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'DATE_CHECKEDIN');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET DATE_CHECKEDIN = DATEADD(MI, @timeDifferece, DATE_CHECKEDIN) WHERE DATE_CHECKEDIN IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_PROCESS_REPORT_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE DM_PROCESS_REPORT_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_RELEASED', 'DATE_RELEASED');
		if @ex > 0
		begin
			UPDATE DM_RELEASED SET DATE_RELEASED = DATEADD(MI, @timeDifferece, DATE_RELEASED) WHERE DATE_RELEASED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_REPOSITORY', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE DM_REPOSITORY SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_SUBSCRIPTION_RELATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE DM_SUBSCRIPTION_RELATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_TYPE', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE DM_TYPE SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('DM_TYPE_HIST', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE DM_TYPE_HIST SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_AGING', 'ACTION_DATE');
		if @ex > 0
		begin
			UPDATE FME_AGING SET ACTION_DATE = DATEADD(MI, @timeDifferece, ACTION_DATE) WHERE ACTION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_AGING', 'PREV_ACTION_DATE');
		if @ex > 0
		begin
			UPDATE FME_AGING SET PREV_ACTION_DATE = DATEADD(MI, @timeDifferece, PREV_ACTION_DATE) WHERE PREV_ACTION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_APPR', 'DATETIME_APPR');
		if @ex > 0
		begin
			UPDATE FME_APPR SET DATETIME_APPR = DATEADD(MI, @timeDifferece, DATETIME_APPR) WHERE DATETIME_APPR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_APPROVALS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE FME_APPROVALS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_CUSTOM_DATA', 'DATE_VALUE');
		if @ex > 0
		begin
			UPDATE FME_CUSTOM_DATA SET DATE_VALUE = DATEADD(MI, @timeDifferece, DATE_VALUE) WHERE DATE_VALUE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_CUSTOM_DATA', 'START_TIME');
		if @ex > 0
		begin
			UPDATE FME_CUSTOM_DATA SET START_TIME = DATEADD(MI, @timeDifferece, START_TIME) WHERE START_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_DETECTION_CONTROL', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE FME_DETECTION_CONTROL SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_CUSTOM_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE FME_CUSTOM_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_CUSTOM_DATA', 'END_TIME');
		if @ex > 0
		begin
			UPDATE FME_CUSTOM_DATA SET END_TIME = DATEADD(MI, @timeDifferece, END_TIME) WHERE END_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_FAILURE_MODE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE FME_FAILURE_MODE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_PREVENTION_CONTROL', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE FME_PREVENTION_CONTROL SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_RECORD', 'FME_DATE_CREAT');
		if @ex > 0
		begin
			UPDATE FME_RECORD SET FME_DATE_CREAT = DATEADD(MI, @timeDifferece, FME_DATE_CREAT) WHERE FME_DATE_CREAT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_RECORD', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE FME_RECORD SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_RECORD', 'DUE_DATE');
		if @ex > 0
		begin
			UPDATE FME_RECORD SET DUE_DATE = DATEADD(MI, @timeDifferece, DUE_DATE) WHERE DUE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_RECORD', 'FME_EXTENSION');
		if @ex > 0
		begin
			UPDATE FME_RECORD SET FME_EXTENSION = DATEADD(MI, @timeDifferece, FME_EXTENSION) WHERE FME_EXTENSION IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_RECORD', 'PROCESS_DATE_WP');
		if @ex > 0
		begin
			UPDATE FME_RECORD SET PROCESS_DATE_WP = DATEADD(MI, @timeDifferece, PROCESS_DATE_WP) WHERE PROCESS_DATE_WP IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_RECORD', 'PROCESS_DATE_CLS');
		if @ex > 0
		begin
			UPDATE FME_RECORD SET PROCESS_DATE_CLS = DATEADD(MI, @timeDifferece, PROCESS_DATE_CLS) WHERE PROCESS_DATE_CLS IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_RECORD', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE FME_RECORD SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_RECORD', 'PROCESS_DATE_APPR');
		if @ex > 0
		begin
			UPDATE FME_RECORD SET PROCESS_DATE_APPR = DATEADD(MI, @timeDifferece, PROCESS_DATE_APPR) WHERE PROCESS_DATE_APPR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_RECORD_HIST', 'FME_DATE_CREAT');
		if @ex > 0
		begin
			UPDATE FME_RECORD_HIST SET FME_DATE_CREAT = DATEADD(MI, @timeDifferece, FME_DATE_CREAT) WHERE FME_DATE_CREAT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_RECORD_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE FME_RECORD_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_RECORD', 'PROCESS_DATE_WCL');
		if @ex > 0
		begin
			UPDATE FME_RECORD SET PROCESS_DATE_WCL = DATEADD(MI, @timeDifferece, PROCESS_DATE_WCL) WHERE PROCESS_DATE_WCL IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_RECORD_HIST', 'PROCESS_DATE_WP');
		if @ex > 0
		begin
			UPDATE FME_RECORD_HIST SET PROCESS_DATE_WP = DATEADD(MI, @timeDifferece, PROCESS_DATE_WP) WHERE PROCESS_DATE_WP IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_RECORD_HIST', 'DUE_DATE');
		if @ex > 0
		begin
			UPDATE FME_RECORD_HIST SET DUE_DATE = DATEADD(MI, @timeDifferece, DUE_DATE) WHERE DUE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_RECORD_HIST', 'PROCESS_DATE_WCL');
		if @ex > 0
		begin
			UPDATE FME_RECORD_HIST SET PROCESS_DATE_WCL = DATEADD(MI, @timeDifferece, PROCESS_DATE_WCL) WHERE PROCESS_DATE_WCL IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_RECORD_HIST', 'PROCESS_DATE_APPR');
		if @ex > 0
		begin
			UPDATE FME_RECORD_HIST SET PROCESS_DATE_APPR = DATEADD(MI, @timeDifferece, PROCESS_DATE_APPR) WHERE PROCESS_DATE_APPR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_RECORD_HIST', 'PROCESS_DATE_CLS');
		if @ex > 0
		begin
			UPDATE FME_RECORD_HIST SET PROCESS_DATE_CLS = DATEADD(MI, @timeDifferece, PROCESS_DATE_CLS) WHERE PROCESS_DATE_CLS IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_RECORD_HIST', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE FME_RECORD_HIST SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_TASK_PLAN', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_SUBSCRIPTION_RELATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE FME_SUBSCRIPTION_RELATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_TASK_PLAN', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_TASK_PLAN', 'DATE_ACTION_DUE');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN SET DATE_ACTION_DUE = DATEADD(MI, @timeDifferece, DATE_ACTION_DUE) WHERE DATE_ACTION_DUE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_TASK_PLAN', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_RECORD_HIST', 'FME_EXTENSION');
		if @ex > 0
		begin
			UPDATE FME_RECORD_HIST SET FME_EXTENSION = DATEADD(MI, @timeDifferece, FME_EXTENSION) WHERE FME_EXTENSION IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_TASK_PLAN_HIST', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN_HIST SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_TASK_PLAN', 'LAST_ESC_DATE');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN SET LAST_ESC_DATE = DATEADD(MI, @timeDifferece, LAST_ESC_DATE) WHERE LAST_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_TASK_PLAN_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_TASK_PLAN_HIST', 'DATE_ACTION_DUE');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN_HIST SET DATE_ACTION_DUE = DATEADD(MI, @timeDifferece, DATE_ACTION_DUE) WHERE DATE_ACTION_DUE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_TASK_PLAN', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_TASK_PLAN_HIST', 'LAST_ESC_DATE');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN_HIST SET LAST_ESC_DATE = DATEADD(MI, @timeDifferece, LAST_ESC_DATE) WHERE LAST_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_TASK_PLAN_HIST', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN_HIST SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_TASK_PLAN_HIST', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN_HIST SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_TYPE_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE FME_TYPE_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_ACTION_CODES', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_ACTION_CODES SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('FME_TYPE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE FME_TYPE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_AGENT_LOG_DETAIL', 'LOG_DATE');
		if @ex > 0
		begin
			UPDATE G_AGENT_LOG_DETAIL SET LOG_DATE = DATEADD(MI, @timeDifferece, LOG_DATE) WHERE LOG_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_AGENT_SERVERS_V', 'LAST_ACTIVE_TIME');
		if @ex > 0
		begin
			UPDATE G_AGENT_SERVERS_V SET LAST_ACTIVE_TIME = DATEADD(MI, @timeDifferece, LAST_ACTIVE_TIME) WHERE LAST_ACTIVE_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_AGENT_SERVICE_TO_SERVER', 'LAST_ACTIVE_TIME');
		if @ex > 0
		begin
			UPDATE G_AGENT_SERVICE_TO_SERVER SET LAST_ACTIVE_TIME = DATEADD(MI, @timeDifferece, LAST_ACTIVE_TIME) WHERE LAST_ACTIVE_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_AGENT_STATUS', 'NEXT_START_TIME');
		if @ex > 0
		begin
			UPDATE G_AGENT_STATUS SET NEXT_START_TIME = DATEADD(MI, @timeDifferece, NEXT_START_TIME) WHERE NEXT_START_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_AGENT_STATUS', 'LAST_RUN_TIME');
		if @ex > 0
		begin
			UPDATE G_AGENT_STATUS SET LAST_RUN_TIME = DATEADD(MI, @timeDifferece, LAST_RUN_TIME) WHERE LAST_RUN_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_AGENT_OPTIONS', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_AGENT_OPTIONS SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_AGENT_STATUS_V', 'NEXT_START_TIME');
		if @ex > 0
		begin
			UPDATE G_AGENT_STATUS_V SET NEXT_START_TIME = DATEADD(MI, @timeDifferece, NEXT_START_TIME) WHERE NEXT_START_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_ALT_ITEM', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_ALT_ITEM SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_AGENT_STATUS_V', 'LAST_RUN_TIME');
		if @ex > 0
		begin
			UPDATE G_AGENT_STATUS_V SET LAST_RUN_TIME = DATEADD(MI, @timeDifferece, LAST_RUN_TIME) WHERE LAST_RUN_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_ALT_ITEM', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_ALT_ITEM SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_APP_CLASS', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_APP_CLASS SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_APPR_GROUPS_TO_LOGIN_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_APPR_GROUPS_TO_LOGIN_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_AQL_SAMPLE_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_AQL_SAMPLE_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_ATTACH_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_ATTACH_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_APPR_REJECT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_APPR_REJECT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_AGENT_STATUS_V', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_AGENT_STATUS_V SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_AUDIT', 'LOGIN_TIME');
		if @ex > 0
		begin
			UPDATE G_AUDIT SET LOGIN_TIME = DATEADD(MI, @timeDifferece, LOGIN_TIME) WHERE LOGIN_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_AUDIT', 'LAST_PING_TIME');
		if @ex > 0
		begin
			UPDATE G_AUDIT SET LAST_PING_TIME = DATEADD(MI, @timeDifferece, LAST_PING_TIME) WHERE LAST_PING_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_AUDIT_HOURLY_CNT', 'DATE_HOUR');
		if @ex > 0
		begin
			UPDATE G_AUDIT_HOURLY_CNT SET DATE_HOUR = DATEADD(MI, @timeDifferece, DATE_HOUR) WHERE DATE_HOUR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_AUTO_LEVEL_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_AUTO_LEVEL_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_BIN_LOCATION_CODES', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_BIN_LOCATION_CODES SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_BUSINESS_UNIT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_BUSINESS_UNIT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_CA_CODE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_CA_CODE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_CATEGORY', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_CATEGORY SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_CAUSE_CODES', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_CAUSE_CODES SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_AUDIT', 'LOGOUT_TIME');
		if @ex > 0
		begin
			UPDATE G_AUDIT SET LOGOUT_TIME = DATEADD(MI, @timeDifferece, LOGOUT_TIME) WHERE LOGOUT_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_CHAR_MANAGEMENT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_CHAR_MANAGEMENT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_DRAWING', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_CHAR_MANAGEMENT_DRAWING SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_CHAR_MANAGEMENT_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_CHAR_MNGMNT_BUBBLES_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_CHAR_MNGMNT_BUBBLES_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_CHAR_MNGMNT_BUBBLES', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_CHAR_MNGMNT_BUBBLES SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_CLAUSE_CODE', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_CLAUSE_CODE SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_COMM_CODE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_COMM_CODE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_COMM_CODE', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_COMM_CODE SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_CONTRACT', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_CONTRACT SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_DASHBOARD_CHART', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_DASHBOARD_CHART SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_DASHBOARD_CONFIG', 'NEXT_START_TIME');
		if @ex > 0
		begin
			UPDATE G_DASHBOARD_CONFIG SET NEXT_START_TIME = DATEADD(MI, @timeDifferece, NEXT_START_TIME) WHERE NEXT_START_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_DASHBOARD_CONFIG_WEB', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_DASHBOARD_CONFIG_WEB SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_DASHBOARD_CONFIG_WEB', 'LAST_RUN_TIME');
		if @ex > 0
		begin
			UPDATE G_DASHBOARD_CONFIG_WEB SET LAST_RUN_TIME = DATEADD(MI, @timeDifferece, LAST_RUN_TIME) WHERE LAST_RUN_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_DASHBOARD_CONFIG_WEB', 'NEXT_START_TIME');
		if @ex > 0
		begin
			UPDATE G_DASHBOARD_CONFIG_WEB SET NEXT_START_TIME = DATEADD(MI, @timeDifferece, NEXT_START_TIME) WHERE NEXT_START_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_DASHBOARD_VALUE', 'SNAPSHOT_DATETIME');
		if @ex > 0
		begin
			UPDATE G_DASHBOARD_VALUE SET SNAPSHOT_DATETIME = DATEADD(MI, @timeDifferece, SNAPSHOT_DATETIME) WHERE SNAPSHOT_DATETIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_DASHBOARD_VALUE_WEB', 'SNAPSHOT_DATETIME');
		if @ex > 0
		begin
			UPDATE G_DASHBOARD_VALUE_WEB SET SNAPSHOT_DATETIME = DATEADD(MI, @timeDifferece, SNAPSHOT_DATETIME) WHERE SNAPSHOT_DATETIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_DEFECT_CODES', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_DEFECT_CODES SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_COUNTRY_CODE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_COUNTRY_CODE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_DEFECT_LOCATION', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_DEFECT_LOCATION SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_DEPARTMENT_TO_APROVALS_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_DEPARTMENT_TO_APROVALS_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_DEPARTMENTS', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_DEPARTMENTS SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_DEPARTMENTS', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_DEPARTMENTS SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_DESIGN_AUTHORITY', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_DESIGN_AUTHORITY SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_DLL_FORMS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_DLL_FORMS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_DISP_CODES', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_DISP_CODES SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_DM_CUSTOMER_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_DM_CUSTOMER_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_DM_ITEM_MASTER_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_DM_ITEM_MASTER_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_DM_VENDOR_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_DM_VENDOR_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_DM_VENDOR_REL_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_DM_VENDOR_REL_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_DPM_RESULTS', 'CALC_DATE');
		if @ex > 0
		begin
			UPDATE G_DPM_RESULTS SET CALC_DATE = DATEADD(MI, @timeDifferece, CALC_DATE) WHERE CALC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_EMAIL_MSG', 'ENTERED_DATE');
		if @ex > 0
		begin
			UPDATE G_EMAIL_MSG SET ENTERED_DATE = DATEADD(MI, @timeDifferece, ENTERED_DATE) WHERE ENTERED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_EMAIL_MSG_WEB', 'ENTERED_DATE');
		if @ex > 0
		begin
			UPDATE G_EMAIL_MSG_WEB SET ENTERED_DATE = DATEADD(MI, @timeDifferece, ENTERED_DATE) WHERE ENTERED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_EMAIL_MSG_WEB', 'SENT_DATE');
		if @ex > 0
		begin
			UPDATE G_EMAIL_MSG_WEB SET SENT_DATE = DATEADD(MI, @timeDifferece, SENT_DATE) WHERE SENT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_CUSTOMER', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_CUSTOMER SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_DASHBOARD_CONFIG', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_DASHBOARD_CONFIG SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_DASHBOARD_CONFIG', 'LAST_RUN_TIME');
		if @ex > 0
		begin
			UPDATE G_DASHBOARD_CONFIG SET LAST_RUN_TIME = DATEADD(MI, @timeDifferece, LAST_RUN_TIME) WHERE LAST_RUN_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_FACTORY_CODE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_FACTORY_CODE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_FINDING_CODES', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_FINDING_CODES SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_FRACAS_IDENTIFIER', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_FRACAS_IDENTIFIER SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_HOST_ERRORS', 'TRANSACTION_DATE');
		if @ex > 0
		begin
			UPDATE G_HOST_ERRORS SET TRANSACTION_DATE = DATEADD(MI, @timeDifferece, TRANSACTION_DATE) WHERE TRANSACTION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_HOST_RECEIVER_STATUS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_HOST_RECEIVER_STATUS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_HOST_SAP_HEADER', 'IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_HOST_SAP_HEADER SET IMPORT_DATE = DATEADD(MI, @timeDifferece, IMPORT_DATE) WHERE IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_HOST_SERIAL_ASSIGNMENTS', 'OPDATETIME');
		if @ex > 0
		begin
			UPDATE G_HOST_SERIAL_ASSIGNMENTS SET OPDATETIME = DATEADD(MI, @timeDifferece, OPDATETIME) WHERE OPDATETIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_HOST_SERIAL_ASSIGNMENTS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_HOST_SERIAL_ASSIGNMENTS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_HOST_SERVICE_CONFIG', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_HOST_SERVICE_CONFIG SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_HOST_SERVICE_SYSTEM', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_HOST_SERVICE_SYSTEM SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_HOST_SNASSIGN_TRANS_TYPE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_HOST_SNASSIGN_TRANS_TYPE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_HOST_TABLE_DATES', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_HOST_TABLE_DATES SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_HOST_TRANS', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE G_HOST_TRANS SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_HOST_TRANS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_HOST_TRANS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_HOST_TRANS_DISP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_HOST_TRANS_DISP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_HOST_TRANS_DISP', 'SHELF_LIFE_EXPIRE');
		if @ex > 0
		begin
			UPDATE G_HOST_TRANS_DISP SET SHELF_LIFE_EXPIRE = DATEADD(MI, @timeDifferece, SHELF_LIFE_EXPIRE) WHERE SHELF_LIFE_EXPIRE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_HOST_VENDOR_PART_STATUS', 'HOST_TRANS_DATE');
		if @ex > 0
		begin
			UPDATE G_HOST_VENDOR_PART_STATUS SET HOST_TRANS_DATE = DATEADD(MI, @timeDifferece, HOST_TRANS_DATE) WHERE HOST_TRANS_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_HOST_VENDOR_PNCERT', 'CHANGE_DATE');
		if @ex > 0
		begin
			UPDATE G_HOST_VENDOR_PNCERT SET CHANGE_DATE = DATEADD(MI, @timeDifferece, CHANGE_DATE) WHERE CHANGE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_HOST_VENDOR_PROCESS', 'ADD_DATE');
		if @ex > 0
		begin
			UPDATE G_HOST_VENDOR_PROCESS SET ADD_DATE = DATEADD(MI, @timeDifferece, ADD_DATE) WHERE ADD_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_HOST_VENDOR_STATUS', 'C_DATETIME');
		if @ex > 0
		begin
			UPDATE G_HOST_VENDOR_STATUS SET C_DATETIME = DATEADD(MI, @timeDifferece, C_DATETIME) WHERE C_DATETIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_INSP_SKILL_CLASS', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_INSP_SKILL_CLASS SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_INSP_SKILL_LEVEL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_INSP_SKILL_LEVEL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_INSP_SKILL_LEVEL_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_INSP_SKILL_LEVEL_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_INTERFACE_PROFILE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_INTERFACE_PROFILE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_ITEM_MASTER_HOLD', 'DATE_HELD');
		if @ex > 0
		begin
			UPDATE G_ITEM_MASTER_HOLD SET DATE_HELD = DATEADD(MI, @timeDifferece, DATE_HELD) WHERE DATE_HELD IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_ITEM_MASTER_HOLD', 'DATE_RELEASED');
		if @ex > 0
		begin
			UPDATE G_ITEM_MASTER_HOLD SET DATE_RELEASED = DATEADD(MI, @timeDifferece, DATE_RELEASED) WHERE DATE_RELEASED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_INTERFACE_PROFILE_BU', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_INTERFACE_PROFILE_BU SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_ITEM_MASTER', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_ITEM_MASTER SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_ITEM_MASTER', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_ITEM_MASTER SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_ITEM_MASTER_HOLD_AUDIT', 'DATE_HELD');
		if @ex > 0
		begin
			UPDATE G_ITEM_MASTER_HOLD_AUDIT SET DATE_HELD = DATEADD(MI, @timeDifferece, DATE_HELD) WHERE DATE_HELD IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_ITEM_MASTER_HOLD_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_ITEM_MASTER_HOLD_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_KEYWORD', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_KEYWORD SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_LAST_UPDATE', 'LAST_UPDATE');
		if @ex > 0
		begin
			UPDATE G_LAST_UPDATE SET LAST_UPDATE = DATEADD(MI, @timeDifferece, LAST_UPDATE) WHERE LAST_UPDATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_LOCATION_CODES', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_LOCATION_CODES SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_LOCATION_CODES', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_LOCATION_CODES SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_LOCK_FILE', 'LOCK_DATE');
		if @ex > 0
		begin
			UPDATE G_LOCK_FILE SET LOCK_DATE = DATEADD(MI, @timeDifferece, LOCK_DATE) WHERE LOCK_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_LOGGED_IN_USERS', 'CONNECT_TIME');
		if @ex > 0
		begin
			UPDATE G_LOGGED_IN_USERS SET CONNECT_TIME = DATEADD(MI, @timeDifferece, CONNECT_TIME) WHERE CONNECT_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_LOGGED_IN_USERS', 'LAST_ACTIVE');
		if @ex > 0
		begin
			UPDATE G_LOGGED_IN_USERS SET LAST_ACTIVE = DATEADD(MI, @timeDifferece, LAST_ACTIVE) WHERE LAST_ACTIVE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_LOT_TRANSACTIONS', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_LOT_TRANSACTIONS SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_MANUFACTURING_CHANGE_RECORD', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_MANUFACTURING_CHANGE_RECORD SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_ITEM_MASTER_HOLD', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_ITEM_MASTER_HOLD SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_ITEM_MASTER_HOLD_AUDIT', 'DATE_RELEASED');
		if @ex > 0
		begin
			UPDATE G_ITEM_MASTER_HOLD_AUDIT SET DATE_RELEASED = DATEADD(MI, @timeDifferece, DATE_RELEASED) WHERE DATE_RELEASED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_MANUFACTURING_PLAN', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_MANUFACTURING_PLAN SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_MANUFACTURING_PLAN_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_MANUFACTURING_PLAN_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_MODEL_NUMBER', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_MODEL_NUMBER SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_NOTIFICATION', 'SCHEDULED_DATETIME');
		if @ex > 0
		begin
			UPDATE G_NOTIFICATION SET SCHEDULED_DATETIME = DATEADD(MI, @timeDifferece, SCHEDULED_DATETIME) WHERE SCHEDULED_DATETIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_NOTIFICATION', 'ENTERED_DATETIME');
		if @ex > 0
		begin
			UPDATE G_NOTIFICATION SET ENTERED_DATETIME = DATEADD(MI, @timeDifferece, ENTERED_DATETIME) WHERE ENTERED_DATETIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_NOTIFICATION', 'SENT_DATETIME');
		if @ex > 0
		begin
			UPDATE G_NOTIFICATION SET SENT_DATETIME = DATEADD(MI, @timeDifferece, SENT_DATETIME) WHERE SENT_DATETIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_NOTIFICATION_TEMPLATE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_NOTIFICATION_TEMPLATE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_OPERATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_OPERATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_OPERATION', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_OPERATION SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_OPERATION_BACK', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_OPERATION_BACK SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_OPERATION_CUSTOM_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_OPERATION_CUSTOM_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_OPERATION_STATUS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_OPERATION_STATUS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_OPERATION_HIST', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_OPERATION_HIST SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_OPERATION_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_OPERATION_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_PART_CRITICALITY', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_PART_CRITICALITY SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_OPERATION_STATUS_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_OPERATION_STATUS_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_PART_GROUP', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_PART_GROUP SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_PART_MOD', 'DATE_APPLIED');
		if @ex > 0
		begin
			UPDATE G_PART_MOD SET DATE_APPLIED = DATEADD(MI, @timeDifferece, DATE_APPLIED) WHERE DATE_APPLIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_PART_MOD', 'DATE_REMOVED');
		if @ex > 0
		begin
			UPDATE G_PART_MOD SET DATE_REMOVED = DATEADD(MI, @timeDifferece, DATE_REMOVED) WHERE DATE_REMOVED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_PLAN_APPR', 'TRANSACTION_COMPLETED');
		if @ex > 0
		begin
			UPDATE G_PLAN_APPR SET TRANSACTION_COMPLETED = DATEADD(MI, @timeDifferece, TRANSACTION_COMPLETED) WHERE TRANSACTION_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_PLAN_APPR_TYPE_APPR_GRP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_PLAN_APPR_TYPE_APPR_GRP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_PLANNING_APPROVAL_TYPE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_PLANNING_APPROVAL_TYPE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_PLANNING_TYPE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_PLANNING_TYPE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_PN_TO_OPERATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_PN_TO_OPERATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_PROCESS_CODES', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_PROCESS_CODES SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_PROCESS_OPTIONS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_PROCESS_OPTIONS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_OPERATION_BACK', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_OPERATION_BACK SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_PROCESS_SERVICE_OPTIONS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_PROCESS_SERVICE_OPTIONS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_PROGRAM_CODE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_PROGRAM_CODE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_PROJECT', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_PROJECT SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_PROJECT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_PROJECT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_PROJECT_ID_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_PROJECT_ID_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_PROJECT_ID_REL_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_PROJECT_ID_REL_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_PROJECT_TASK', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_PROJECT_TASK SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_REPAIR_ORDERS', 'DATE_CREATED');
		if @ex > 0
		begin
			UPDATE G_REPAIR_ORDERS SET DATE_CREATED = DATEADD(MI, @timeDifferece, DATE_CREATED) WHERE DATE_CREATED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_REPAIR_ORDERS', 'DATE_CLOSED');
		if @ex > 0
		begin
			UPDATE G_REPAIR_ORDERS SET DATE_CLOSED = DATEADD(MI, @timeDifferece, DATE_CLOSED) WHERE DATE_CLOSED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_REPAIR_ORDERS', 'PROMISE_DATE');
		if @ex > 0
		begin
			UPDATE G_REPAIR_ORDERS SET PROMISE_DATE = DATEADD(MI, @timeDifferece, PROMISE_DATE) WHERE PROMISE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_REPAIR_ORDERS', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_REPAIR_ORDERS SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_REPAIR_ORDERS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_REPAIR_ORDERS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_RISK_ASSESSMENT_LEVEL', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_RISK_ASSESSMENT_LEVEL SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_ROUTE_CODE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_ROUTE_CODE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_ROUTE_CODE', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_ROUTE_CODE SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_ROUTE_OPERATION_STEPS', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_ROUTE_OPERATION_STEPS SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SEC_TO_AM_TYPE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_SEC_TO_AM_TYPE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SAMPLE_LETTERS_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_SAMPLE_LETTERS_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SEC_TO_APPR_GRP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_SEC_TO_APPR_GRP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SEC_TO_APQ_TYPE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_SEC_TO_APQ_TYPE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SAMPLE_LEVELS_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_SAMPLE_LEVELS_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SAMPLE_PLANS_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_SAMPLE_PLANS_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SEC_TO_CH_TYPE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_SEC_TO_CH_TYPE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SEC_TO_CA_TYPE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_SEC_TO_CA_TYPE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SEC_TO_NC_TYPE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_SEC_TO_NC_TYPE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SEC_TO_DIS_CD_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_SEC_TO_DIS_CD_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SEC_TO_FME_TYPE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_SEC_TO_FME_TYPE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SEC_TO_DM_TYPE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_SEC_TO_DM_TYPE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SEC_TO_RSK_TYPE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_SEC_TO_RSK_TYPE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SEC_TO_SPR_TYPE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_SEC_TO_SPR_TYPE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SERIAL_ASSIGN', 'OPDATETIME');
		if @ex > 0
		begin
			UPDATE G_SERIAL_ASSIGN SET OPDATETIME = DATEADD(MI, @timeDifferece, OPDATETIME) WHERE OPDATETIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SERIAL_ASSIGN', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_SERIAL_ASSIGN SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SERIAL_ASSIGN_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_SERIAL_ASSIGN_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SERIAL_ASSIGN_AUDIT', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_SERIAL_ASSIGN_AUDIT SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SETUP', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE G_SETUP SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SKILL_LEVEL_OVERRIDE', 'DATE_APPROVED');
		if @ex > 0
		begin
			UPDATE G_SKILL_LEVEL_OVERRIDE SET DATE_APPROVED = DATEADD(MI, @timeDifferece, DATE_APPROVED) WHERE DATE_APPROVED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SERIAL_ASSIGN', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_SERIAL_ASSIGN SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SERIAL_ASSIGN_AUDIT', 'OPDATETIME');
		if @ex > 0
		begin
			UPDATE G_SERIAL_ASSIGN_AUDIT SET OPDATETIME = DATEADD(MI, @timeDifferece, OPDATETIME) WHERE OPDATETIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SKILLS_TO_EMP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_SKILLS_TO_EMP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SKILLS_TO_EMP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_SKILLS_TO_EMP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SN_TRANSACTIONS', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_SN_TRANSACTIONS SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_STANDARD_CLOSURE', 'NDATE');
		if @ex > 0
		begin
			UPDATE G_STANDARD_CLOSURE SET NDATE = DATEADD(MI, @timeDifferece, NDATE) WHERE NDATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_STANDARD_DISP', 'NDATE');
		if @ex > 0
		begin
			UPDATE G_STANDARD_DISP SET NDATE = DATEADD(MI, @timeDifferece, NDATE) WHERE NDATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_STANDARD_TEXT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_STANDARD_TEXT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SKILLS_TO_EMP_TEST', 'DATE_CLASS_TAKEN');
		if @ex > 0
		begin
			UPDATE G_SKILLS_TO_EMP_TEST SET DATE_CLASS_TAKEN = DATEADD(MI, @timeDifferece, DATE_CLASS_TAKEN) WHERE DATE_CLASS_TAKEN IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_SUBSCRIPTION_IDENT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_SUBSCRIPTION_IDENT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_TABLE_DATES', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_TABLE_DATES SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_TASK_CODE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_TASK_CODE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_TASK_PLAN_HIST', 'DATE_ACTION_DUE');
		if @ex > 0
		begin
			UPDATE G_TASK_PLAN_HIST SET DATE_ACTION_DUE = DATEADD(MI, @timeDifferece, DATE_ACTION_DUE) WHERE DATE_ACTION_DUE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_TASK_PLAN', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_TASK_PLAN SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_TASK_PLAN_HIST', 'DATE_VERIFIED');
		if @ex > 0
		begin
			UPDATE G_TASK_PLAN_HIST SET DATE_VERIFIED = DATEADD(MI, @timeDifferece, DATE_VERIFIED) WHERE DATE_VERIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_TASK_PLAN_HIST', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE G_TASK_PLAN_HIST SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_TASK_PLAN_HIST', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE G_TASK_PLAN_HIST SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_TASK_PLAN_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_TASK_PLAN_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_TASK_PLAN_TEMPLATE_UPPER', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_TASK_PLAN_TEMPLATE_UPPER SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_TASK_PLAN_TEMPLATE_LOWER', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_TASK_PLAN_TEMPLATE_LOWER SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_TEST_WEEK', 'TWFD');
		if @ex > 0
		begin
			UPDATE G_TEST_WEEK SET TWFD = DATEADD(MI, @timeDifferece, TWFD) WHERE TWFD IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_TEST_WEEK', 'TWLD');
		if @ex > 0
		begin
			UPDATE G_TEST_WEEK SET TWLD = DATEADD(MI, @timeDifferece, TWLD) WHERE TWLD IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_TMP_EMAIL_MSG', 'TIMESTAMP');
		if @ex > 0
		begin
			UPDATE G_TMP_EMAIL_MSG SET TIMESTAMP = DATEADD(MI, @timeDifferece, TIMESTAMP) WHERE TIMESTAMP IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_TRANSACT_LOG', 'TRANSACT_DATE');
		if @ex > 0
		begin
			UPDATE G_TRANSACT_LOG SET TRANSACT_DATE = DATEADD(MI, @timeDifferece, TRANSACT_DATE) WHERE TRANSACT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_UI_ASSET_SPEC_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_UI_ASSET_SPEC_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_TRANSACTION_AUDIT', 'TRANSACTION_DATE');
		if @ex > 0
		begin
			UPDATE G_TRANSACTION_AUDIT SET TRANSACTION_DATE = DATEADD(MI, @timeDifferece, TRANSACTION_DATE) WHERE TRANSACTION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_UI_CUSTOM_RECORDS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_UI_CUSTOM_RECORDS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_UI_ELEMENTS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_UI_ELEMENTS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_UI_ELEMENTS_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_UI_ELEMENTS_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_UID_ENUM_VALUES', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_UID_ENUM_VALUES SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_UID_ENUM_VALUES_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_UID_ENUM_VALUES_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_UID_REGISTRY', 'UID_PREP_DATE');
		if @ex > 0
		begin
			UPDATE G_UID_REGISTRY SET UID_PREP_DATE = DATEADD(MI, @timeDifferece, UID_PREP_DATE) WHERE UID_PREP_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_UID_REGISTRY', 'UID_TRANSMIT_DATE');
		if @ex > 0
		begin
			UPDATE G_UID_REGISTRY SET UID_TRANSMIT_DATE = DATEADD(MI, @timeDifferece, UID_TRANSMIT_DATE) WHERE UID_TRANSMIT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_UID_REGISTRY', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_UID_REGISTRY SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_UID_REGISTRY_AUDIT', 'UID_PREP_DATE');
		if @ex > 0
		begin
			UPDATE G_UID_REGISTRY_AUDIT SET UID_PREP_DATE = DATEADD(MI, @timeDifferece, UID_PREP_DATE) WHERE UID_PREP_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_UID_REGISTRY_AUDIT', 'UID_TRANSMIT_DATE');
		if @ex > 0
		begin
			UPDATE G_UID_REGISTRY_AUDIT SET UID_TRANSMIT_DATE = DATEADD(MI, @timeDifferece, UID_TRANSMIT_DATE) WHERE UID_TRANSMIT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_UPGRADE_INFO', 'VERSION_DATE');
		if @ex > 0
		begin
			UPDATE G_UPGRADE_INFO SET VERSION_DATE = DATEADD(MI, @timeDifferece, VERSION_DATE) WHERE VERSION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_UID_REGISTRY_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_UID_REGISTRY_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_VENDOR', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_VENDOR SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_VENDOR_HIST', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_VENDOR_HIST SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_VENDOR_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_VENDOR_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_CLASS_CODE_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_CLASS_CODE_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_WAREHOUSE_TO_ITEM_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_WAREHOUSE_TO_ITEM_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_WORK_CENTER', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_WORK_CENTER SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_WORK_ORDER_OPERATION_STEPS SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_WORK_ORDERS', 'ADDDATE');
		if @ex > 0
		begin
			UPDATE G_WORK_ORDERS SET ADDDATE = DATEADD(MI, @timeDifferece, ADDDATE) WHERE ADDDATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_WORK_ORDERS', 'JOBDATE');
		if @ex > 0
		begin
			UPDATE G_WORK_ORDERS SET JOBDATE = DATEADD(MI, @timeDifferece, JOBDATE) WHERE JOBDATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_WORK_ORDERS', 'SCH_COMPLETE_DATE');
		if @ex > 0
		begin
			UPDATE G_WORK_ORDERS SET SCH_COMPLETE_DATE = DATEADD(MI, @timeDifferece, SCH_COMPLETE_DATE) WHERE SCH_COMPLETE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_CLAUSE_CODE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_CLAUSE_CODE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_COMPLAINT_CODE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_COMPLAINT_CODE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_WORK_ORDERS', 'DATE_MODIFIED_ROUTING');
		if @ex > 0
		begin
			UPDATE G_WORK_ORDERS SET DATE_MODIFIED_ROUTING = DATEADD(MI, @timeDifferece, DATE_MODIFIED_ROUTING) WHERE DATE_MODIFIED_ROUTING IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_WORK_ORDERS', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_WORK_ORDERS SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'ADDDATE');
		if @ex > 0
		begin
			UPDATE G_WORK_ORDERS_AUDIT SET ADDDATE = DATEADD(MI, @timeDifferece, ADDDATE) WHERE ADDDATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'JOBDATE');
		if @ex > 0
		begin
			UPDATE G_WORK_ORDERS_AUDIT SET JOBDATE = DATEADD(MI, @timeDifferece, JOBDATE) WHERE JOBDATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'SCH_COMPLETE_DATE');
		if @ex > 0
		begin
			UPDATE G_WORK_ORDERS_AUDIT SET SCH_COMPLETE_DATE = DATEADD(MI, @timeDifferece, SCH_COMPLETE_DATE) WHERE SCH_COMPLETE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'DATE_MODIFIED_ROUTING');
		if @ex > 0
		begin
			UPDATE G_WORK_ORDERS_AUDIT SET DATE_MODIFIED_ROUTING = DATEADD(MI, @timeDifferece, DATE_MODIFIED_ROUTING) WHERE DATE_MODIFIED_ROUTING IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_WORK_ORDERS_AUDIT SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_WORK_ORDERS_PICK_LIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_WORK_ORDERS_PICK_LIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'CONFIG_EFF_DATE');
		if @ex > 0
		begin
			UPDATE G_WORK_ORDERS_AUDIT SET CONFIG_EFF_DATE = DATEADD(MI, @timeDifferece, CONFIG_EFF_DATE) WHERE CONFIG_EFF_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('G_WORK_ORDERS_PICK_LIST', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_WORK_ORDERS_PICK_LIST SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GD_PROGRAM_TO_LOGIN', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GD_PROGRAM_TO_LOGIN SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_ATTACH_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GT_ATTACH_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CAL_CRITERIA', 'CRIT_DATE');
		if @ex > 0
		begin
			UPDATE GT_CAL_CRITERIA SET CRIT_DATE = DATEADD(MI, @timeDifferece, CRIT_DATE) WHERE CRIT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GD_PROJECT_TO_LOGIN', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GD_PROJECT_TO_LOGIN SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CAL_RECORD', 'COMPLETE_DATE');
		if @ex > 0
		begin
			UPDATE GT_CAL_RECORD SET COMPLETE_DATE = DATEADD(MI, @timeDifferece, COMPLETE_DATE) WHERE COMPLETE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CAL_CRITERIAHST', 'CRIT_DATE');
		if @ex > 0
		begin
			UPDATE GT_CAL_CRITERIAHST SET CRIT_DATE = DATEADD(MI, @timeDifferece, CRIT_DATE) WHERE CRIT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CAL_RECORD', 'NEXT_CAL_DATE');
		if @ex > 0
		begin
			UPDATE GT_CAL_RECORD SET NEXT_CAL_DATE = DATEADD(MI, @timeDifferece, NEXT_CAL_DATE) WHERE NEXT_CAL_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CAL_RECORD', 'CAL_DUE_DATE');
		if @ex > 0
		begin
			UPDATE GT_CAL_RECORD SET CAL_DUE_DATE = DATEADD(MI, @timeDifferece, CAL_DUE_DATE) WHERE CAL_DUE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CAL_RECORD', 'START_DATE');
		if @ex > 0
		begin
			UPDATE GT_CAL_RECORD SET START_DATE = DATEADD(MI, @timeDifferece, START_DATE) WHERE START_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CAL_RECORD', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GT_CAL_RECORD SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CAL_RECORD', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE GT_CAL_RECORD SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CAL_STD_USED', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GT_CAL_STD_USED SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CAL_RESULT_HIST', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE GT_CAL_RESULT_HIST SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CAL_STD_USED_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GT_CAL_STD_USED_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_COMM_CODE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE GT_COMM_CODE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CAL_RESULT', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE GT_CAL_RESULT SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CONSUMABLE_USE', 'IN_DATE');
		if @ex > 0
		begin
			UPDATE GT_CONSUMABLE_USE SET IN_DATE = DATEADD(MI, @timeDifferece, IN_DATE) WHERE IN_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_COMM_CRIT', 'CRIT_DATE');
		if @ex > 0
		begin
			UPDATE GT_COMM_CRIT SET CRIT_DATE = DATEADD(MI, @timeDifferece, CRIT_DATE) WHERE CRIT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CATEGORY', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE GT_CATEGORY SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CONSUMABLES', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GT_CONSUMABLES SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_COMM_CRIT_HIST', 'CRIT_DATE');
		if @ex > 0
		begin
			UPDATE GT_COMM_CRIT_HIST SET CRIT_DATE = DATEADD(MI, @timeDifferece, CRIT_DATE) WHERE CRIT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CONSUMABLE_USE', 'OUT_DATE');
		if @ex > 0
		begin
			UPDATE GT_CONSUMABLE_USE SET OUT_DATE = DATEADD(MI, @timeDifferece, OUT_DATE) WHERE OUT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CUST_TRANS', 'OUT_DATE');
		if @ex > 0
		begin
			UPDATE GT_CUST_TRANS SET OUT_DATE = DATEADD(MI, @timeDifferece, OUT_DATE) WHERE OUT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CUST_TRANS', 'SHIPPER_AUTH_DATE');
		if @ex > 0
		begin
			UPDATE GT_CUST_TRANS SET SHIPPER_AUTH_DATE = DATEADD(MI, @timeDifferece, SHIPPER_AUTH_DATE) WHERE SHIPPER_AUTH_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CUST_TRANS', 'SHIPPER_DATE');
		if @ex > 0
		begin
			UPDATE GT_CUST_TRANS SET SHIPPER_DATE = DATEADD(MI, @timeDifferece, SHIPPER_DATE) WHERE SHIPPER_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CUST_TRANS', 'IN_DATE');
		if @ex > 0
		begin
			UPDATE GT_CUST_TRANS SET IN_DATE = DATEADD(MI, @timeDifferece, IN_DATE) WHERE IN_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CUST_TRANS', 'DUE_DATE');
		if @ex > 0
		begin
			UPDATE GT_CUST_TRANS SET DUE_DATE = DATEADD(MI, @timeDifferece, DUE_DATE) WHERE DUE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_FED_SUPPLY_CODE_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE GT_FED_SUPPLY_CODE_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_INDUSTRIAL_SEC_CLASS', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE GT_INDUSTRIAL_SEC_CLASS SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CUSTOM_DATA', 'DATE_VALUE');
		if @ex > 0
		begin
			UPDATE GT_CUSTOM_DATA SET DATE_VALUE = DATEADD(MI, @timeDifferece, DATE_VALUE) WHERE DATE_VALUE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_CUSTOM_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GT_CUSTOM_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_FED_SUPPLY_CLASS', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE GT_FED_SUPPLY_CLASS SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_INVENTORY', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GT_INVENTORY SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_INTERVAL', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE GT_INTERVAL SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_INTERVAL_RESULT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GT_INTERVAL_RESULT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_INVENTORY', 'LAST_ACTIVITY');
		if @ex > 0
		begin
			UPDATE GT_INVENTORY SET LAST_ACTIVITY = DATEADD(MI, @timeDifferece, LAST_ACTIVITY) WHERE LAST_ACTIVITY IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_INVENTORY_TRANS', 'TRANS_DATE');
		if @ex > 0
		begin
			UPDATE GT_INVENTORY_TRANS SET TRANS_DATE = DATEADD(MI, @timeDifferece, TRANS_DATE) WHERE TRANS_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_MASTER', 'LAST_CAL_DATE');
		if @ex > 0
		begin
			UPDATE GT_MASTER SET LAST_CAL_DATE = DATEADD(MI, @timeDifferece, LAST_CAL_DATE) WHERE LAST_CAL_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_LOCATION', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE GT_LOCATION SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_MASTER', 'STATUS_CODE_DATE');
		if @ex > 0
		begin
			UPDATE GT_MASTER SET STATUS_CODE_DATE = DATEADD(MI, @timeDifferece, STATUS_CODE_DATE) WHERE STATUS_CODE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_MASTER', 'LAST_ACTIVITY_DATE');
		if @ex > 0
		begin
			UPDATE GT_MASTER SET LAST_ACTIVITY_DATE = DATEADD(MI, @timeDifferece, LAST_ACTIVITY_DATE) WHERE LAST_ACTIVITY_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_MASTER', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GT_MASTER SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_MASTER', 'INV_POST_DATE');
		if @ex > 0
		begin
			UPDATE GT_MASTER SET INV_POST_DATE = DATEADD(MI, @timeDifferece, INV_POST_DATE) WHERE INV_POST_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_MASTER', 'INV_DATE');
		if @ex > 0
		begin
			UPDATE GT_MASTER SET INV_DATE = DATEADD(MI, @timeDifferece, INV_DATE) WHERE INV_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_MASTER_HIST', 'LAST_ACTIVITY_DATE');
		if @ex > 0
		begin
			UPDATE GT_MASTER_HIST SET LAST_ACTIVITY_DATE = DATEADD(MI, @timeDifferece, LAST_ACTIVITY_DATE) WHERE LAST_ACTIVITY_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_MASTER', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE GT_MASTER SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_MASTER_HIST', 'LAST_CAL_DATE');
		if @ex > 0
		begin
			UPDATE GT_MASTER_HIST SET LAST_CAL_DATE = DATEADD(MI, @timeDifferece, LAST_CAL_DATE) WHERE LAST_CAL_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_MASTER_HIST', 'CAL_DUE_DATE');
		if @ex > 0
		begin
			UPDATE GT_MASTER_HIST SET CAL_DUE_DATE = DATEADD(MI, @timeDifferece, CAL_DUE_DATE) WHERE CAL_DUE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_MASTER_HIST', 'STATUS_CODE_DATE');
		if @ex > 0
		begin
			UPDATE GT_MASTER_HIST SET STATUS_CODE_DATE = DATEADD(MI, @timeDifferece, STATUS_CODE_DATE) WHERE STATUS_CODE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_MASTER', 'RECALC_CAL_STATUS_DATE');
		if @ex > 0
		begin
			UPDATE GT_MASTER SET RECALC_CAL_STATUS_DATE = DATEADD(MI, @timeDifferece, RECALC_CAL_STATUS_DATE) WHERE RECALC_CAL_STATUS_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_MASTER_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GT_MASTER_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_MASTER_HIST', 'ESC_CALIB_DATE');
		if @ex > 0
		begin
			UPDATE GT_MASTER_HIST SET ESC_CALIB_DATE = DATEADD(MI, @timeDifferece, ESC_CALIB_DATE) WHERE ESC_CALIB_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_MASTER_HIST', 'ESC_TRANS_DATE');
		if @ex > 0
		begin
			UPDATE GT_MASTER_HIST SET ESC_TRANS_DATE = DATEADD(MI, @timeDifferece, ESC_TRANS_DATE) WHERE ESC_TRANS_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_MASTER_HIST', 'INV_DATE');
		if @ex > 0
		begin
			UPDATE GT_MASTER_HIST SET INV_DATE = DATEADD(MI, @timeDifferece, INV_DATE) WHERE INV_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_MASTER_HIST', 'CONTRACT_POST_DATE');
		if @ex > 0
		begin
			UPDATE GT_MASTER_HIST SET CONTRACT_POST_DATE = DATEADD(MI, @timeDifferece, CONTRACT_POST_DATE) WHERE CONTRACT_POST_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_MASTER_HIST', 'INV_POST_DATE');
		if @ex > 0
		begin
			UPDATE GT_MASTER_HIST SET INV_POST_DATE = DATEADD(MI, @timeDifferece, INV_POST_DATE) WHERE INV_POST_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_MASTER_HIST', 'DUE_DATE');
		if @ex > 0
		begin
			UPDATE GT_MASTER_HIST SET DUE_DATE = DATEADD(MI, @timeDifferece, DUE_DATE) WHERE DUE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_MASTER_USAGE', 'DATE_USED');
		if @ex > 0
		begin
			UPDATE GT_MASTER_USAGE SET DATE_USED = DATEADD(MI, @timeDifferece, DATE_USED) WHERE DATE_USED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_NUM_RESULT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GT_NUM_RESULT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_MASTER_HIST', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE GT_MASTER_HIST SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_MASTER_HIST', 'RECALC_CAL_STATUS_DATE');
		if @ex > 0
		begin
			UPDATE GT_MASTER_HIST SET RECALC_CAL_STATUS_DATE = DATEADD(MI, @timeDifferece, RECALC_CAL_STATUS_DATE) WHERE RECALC_CAL_STATUS_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_PM_CRIT_TO_INTERVAL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GT_PM_CRIT_TO_INTERVAL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_PREVENT_MAINTENANCE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GT_PREVENT_MAINTENANCE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_PREVENT_MAINTENANCE', 'COMPLETE_DATE');
		if @ex > 0
		begin
			UPDATE GT_PREVENT_MAINTENANCE SET COMPLETE_DATE = DATEADD(MI, @timeDifferece, COMPLETE_DATE) WHERE COMPLETE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_PREVENT_MAINTENANCE_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GT_PREVENT_MAINTENANCE_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_PREVENT_MAINTENANCE_HIST', 'COMPLETE_DATE');
		if @ex > 0
		begin
			UPDATE GT_PREVENT_MAINTENANCE_HIST SET COMPLETE_DATE = DATEADD(MI, @timeDifferece, COMPLETE_DATE) WHERE COMPLETE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_REPAIR_CD', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE GT_REPAIR_CD SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_REPAIR_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE GT_REPAIR_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_RESULT_TOOL_USAGE', 'DATE_USED');
		if @ex > 0
		begin
			UPDATE GT_RESULT_TOOL_USAGE SET DATE_USED = DATEADD(MI, @timeDifferece, DATE_USED) WHERE DATE_USED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_RR_DETAIL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GT_RR_DETAIL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_RESULT_TOOL_USAGE_HIST', 'DATE_USED');
		if @ex > 0
		begin
			UPDATE GT_RESULT_TOOL_USAGE_HIST SET DATE_USED = DATEADD(MI, @timeDifferece, DATE_USED) WHERE DATE_USED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_RR_HEADER', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GT_RR_HEADER SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_SKILLS_TO_EMP', 'DATE_SKILL_EXPIRES');
		if @ex > 0
		begin
			UPDATE GT_SKILLS_TO_EMP SET DATE_SKILL_EXPIRES = DATEADD(MI, @timeDifferece, DATE_SKILL_EXPIRES) WHERE DATE_SKILL_EXPIRES IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_SKILLS_TO_EMP', 'DATE_SKILL_OBTAINED');
		if @ex > 0
		begin
			UPDATE GT_SKILLS_TO_EMP SET DATE_SKILL_OBTAINED = DATEADD(MI, @timeDifferece, DATE_SKILL_OBTAINED) WHERE DATE_SKILL_OBTAINED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_SKILLS_TO_EMP', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE GT_SKILLS_TO_EMP SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_SKILLS_TO_EMP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GT_SKILLS_TO_EMP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_SKILLS_TO_EMP_HIST', 'DATE_SKILL_OBTAINED');
		if @ex > 0
		begin
			UPDATE GT_SKILLS_TO_EMP_HIST SET DATE_SKILL_OBTAINED = DATEADD(MI, @timeDifferece, DATE_SKILL_OBTAINED) WHERE DATE_SKILL_OBTAINED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_SKILLS_TO_EMP_HIST', 'DATE_SKILL_EXPIRES');
		if @ex > 0
		begin
			UPDATE GT_SKILLS_TO_EMP_HIST SET DATE_SKILL_EXPIRES = DATEADD(MI, @timeDifferece, DATE_SKILL_EXPIRES) WHERE DATE_SKILL_EXPIRES IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_SKILLS_TO_EMP_HIST', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE GT_SKILLS_TO_EMP_HIST SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_SKILLS_TO_EMP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GT_SKILLS_TO_EMP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_STATUS', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE GT_STATUS SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_STOCK_ROOM_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE GT_STOCK_ROOM_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_STD_USED_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GT_STD_USED_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_TOOL_CLASS', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE GT_TOOL_CLASS SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_TOOL_CRITICALITY', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE GT_TOOL_CRITICALITY SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_TOOL_FAMILY', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GT_TOOL_FAMILY SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_TOOL_FAMILY', 'GT_CRON_RUN_DATE');
		if @ex > 0
		begin
			UPDATE GT_TOOL_FAMILY SET GT_CRON_RUN_DATE = DATEADD(MI, @timeDifferece, GT_CRON_RUN_DATE) WHERE GT_CRON_RUN_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_TOOL_LIMITATIONS', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE GT_TOOL_LIMITATIONS SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_TRANS_USE_C', 'IN_DATE');
		if @ex > 0
		begin
			UPDATE GT_TRANS_USE_C SET IN_DATE = DATEADD(MI, @timeDifferece, IN_DATE) WHERE IN_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_TRANS_USE_C', 'OUT_DATE');
		if @ex > 0
		begin
			UPDATE GT_TRANS_USE_C SET OUT_DATE = DATEADD(MI, @timeDifferece, OUT_DATE) WHERE OUT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_TST_STATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GT_TST_STATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_TST_STATION_HST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE GT_TST_STATION_HST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_TYPE_HIST', 'REV_DATE');
		if @ex > 0
		begin
			UPDATE GT_TYPE_HIST SET REV_DATE = DATEADD(MI, @timeDifferece, REV_DATE) WHERE REV_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_TYPE', 'REV_DATE');
		if @ex > 0
		begin
			UPDATE GT_TYPE SET REV_DATE = DATEADD(MI, @timeDifferece, REV_DATE) WHERE REV_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_VEND_USE', 'OUT_DATE');
		if @ex > 0
		begin
			UPDATE GT_VEND_USE SET OUT_DATE = DATEADD(MI, @timeDifferece, OUT_DATE) WHERE OUT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('GT_VEND_USE', 'DUE_DATE');
		if @ex > 0
		begin
			UPDATE GT_VEND_USE SET DUE_DATE = DATEADD(MI, @timeDifferece, DUE_DATE) WHERE DUE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IM_CUSTOM_DATA', 'DATE_VALUE');
		if @ex > 0
		begin
			UPDATE IM_CUSTOM_DATA SET DATE_VALUE = DATEADD(MI, @timeDifferece, DATE_VALUE) WHERE DATE_VALUE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IM_CUSTOM_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE IM_CUSTOM_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE IM_MATERIAL_ALLOCATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'DATE_CURED');
		if @ex > 0
		begin
			UPDATE IM_MATERIAL_ALLOCATION SET DATE_CURED = DATEADD(MI, @timeDifferece, DATE_CURED) WHERE DATE_CURED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('INT_SN_TRANS_TMP', 'OPDATETIME');
		if @ex > 0
		begin
			UPDATE INT_SN_TRANS_TMP SET OPDATETIME = DATEADD(MI, @timeDifferece, OPDATETIME) WHERE OPDATETIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_COMM_CRIT', 'CRIT_DATE');
		if @ex > 0
		begin
			UPDATE IP_COMM_CRIT SET CRIT_DATE = DATEADD(MI, @timeDifferece, CRIT_DATE) WHERE CRIT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('INT_SN_TRANS_TMP', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE INT_SN_TRANS_TMP SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_ATTACH_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE IP_ATTACH_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_COMM_CRIT_HIST', 'CRIT_DATE');
		if @ex > 0
		begin
			UPDATE IP_COMM_CRIT_HIST SET CRIT_DATE = DATEADD(MI, @timeDifferece, CRIT_DATE) WHERE CRIT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_COMM_CRIT_HIST', 'DATE_APPROVED');
		if @ex > 0
		begin
			UPDATE IP_COMM_CRIT_HIST SET DATE_APPROVED = DATEADD(MI, @timeDifferece, DATE_APPROVED) WHERE DATE_APPROVED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_COMM_CRIT_HIST', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE IP_COMM_CRIT_HIST SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_COMM_CRIT', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE IP_COMM_CRIT SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_COMM_CRIT', 'DATE_APPROVED');
		if @ex > 0
		begin
			UPDATE IP_COMM_CRIT SET DATE_APPROVED = DATEADD(MI, @timeDifferece, DATE_APPROVED) WHERE DATE_APPROVED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_COMM_TO_CRIT_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE IP_COMM_TO_CRIT_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_CRITERIA', 'CRIT_DATE');
		if @ex > 0
		begin
			UPDATE IP_CRITERIA SET CRIT_DATE = DATEADD(MI, @timeDifferece, CRIT_DATE) WHERE CRIT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_CRITERIA', 'DATE_APPROVED');
		if @ex > 0
		begin
			UPDATE IP_CRITERIA SET DATE_APPROVED = DATEADD(MI, @timeDifferece, DATE_APPROVED) WHERE DATE_APPROVED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_CRITERIA', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE IP_CRITERIA SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_CRITERIA', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE IP_CRITERIA SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_CRITERIA_HIST', 'CRIT_DATE');
		if @ex > 0
		begin
			UPDATE IP_CRITERIA_HIST SET CRIT_DATE = DATEADD(MI, @timeDifferece, CRIT_DATE) WHERE CRIT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_CRITERIA_HIST', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE IP_CRITERIA_HIST SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_CRITERIA_HIST', 'DATE_APPROVED');
		if @ex > 0
		begin
			UPDATE IP_CRITERIA_HIST SET DATE_APPROVED = DATEADD(MI, @timeDifferece, DATE_APPROVED) WHERE DATE_APPROVED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_CRITERIA_HIST', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE IP_CRITERIA_HIST SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_CUSTOM_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE IP_CUSTOM_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_FIRST_RECEIPT', 'REVIEW_DATE');
		if @ex > 0
		begin
			UPDATE IP_FIRST_RECEIPT SET REVIEW_DATE = DATEADD(MI, @timeDifferece, REVIEW_DATE) WHERE REVIEW_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_FIRST_RECEIPT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE IP_FIRST_RECEIPT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_FIRST_RECEIPT', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE IP_FIRST_RECEIPT SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_FIRST_RECEIPT', 'FIRST_DATE');
		if @ex > 0
		begin
			UPDATE IP_FIRST_RECEIPT SET FIRST_DATE = DATEADD(MI, @timeDifferece, FIRST_DATE) WHERE FIRST_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_FIRST_RECEIPT', 'CONFIG_EFFECTIVE_DATE');
		if @ex > 0
		begin
			UPDATE IP_FIRST_RECEIPT SET CONFIG_EFFECTIVE_DATE = DATEADD(MI, @timeDifferece, CONFIG_EFFECTIVE_DATE) WHERE CONFIG_EFFECTIVE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_CUSTOM_DATA', 'DATE_VALUE');
		if @ex > 0
		begin
			UPDATE IP_CUSTOM_DATA SET DATE_VALUE = DATEADD(MI, @timeDifferece, DATE_VALUE) WHERE DATE_VALUE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_FIRST_RECEIPT_AUDIT', 'FIRST_DATE');
		if @ex > 0
		begin
			UPDATE IP_FIRST_RECEIPT_AUDIT SET FIRST_DATE = DATEADD(MI, @timeDifferece, FIRST_DATE) WHERE FIRST_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_FIRST_RECEIPT_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE IP_FIRST_RECEIPT_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_FIRST_RECEIPT_AUDIT', 'REVIEW_DATE');
		if @ex > 0
		begin
			UPDATE IP_FIRST_RECEIPT_AUDIT SET REVIEW_DATE = DATEADD(MI, @timeDifferece, REVIEW_DATE) WHERE REVIEW_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_FIRST_RECEIPT_AUDIT', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE IP_FIRST_RECEIPT_AUDIT SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_FIRST_RECEIPT_AUDIT', 'CONFIG_EFFECTIVE_DATE');
		if @ex > 0
		begin
			UPDATE IP_FIRST_RECEIPT_AUDIT SET CONFIG_EFFECTIVE_DATE = DATEADD(MI, @timeDifferece, CONFIG_EFFECTIVE_DATE) WHERE CONFIG_EFFECTIVE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_MARINE_LOCATION_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE IP_MARINE_LOCATION_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_NUM_RESULT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE IP_NUM_RESULT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_NUM_CUST_DATA_CALC_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE IP_NUM_CUST_DATA_CALC_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_PGRP_TO_CRIT_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE IP_PGRP_TO_CRIT_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_OPERATION_TO_CRIT_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE IP_OPERATION_TO_CRIT_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_PROCESS_TO_CRIT_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE IP_PROCESS_TO_CRIT_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_RECORD', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE IP_RECORD SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_RECORD', 'DATE_INSP');
		if @ex > 0
		begin
			UPDATE IP_RECORD SET DATE_INSP = DATEADD(MI, @timeDifferece, DATE_INSP) WHERE DATE_INSP IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_RECORD', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE IP_RECORD SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_RECORD_AUDIT', 'DATE_INSP');
		if @ex > 0
		begin
			UPDATE IP_RECORD_AUDIT SET DATE_INSP = DATEADD(MI, @timeDifferece, DATE_INSP) WHERE DATE_INSP IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_RECORD_AUDIT', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE IP_RECORD_AUDIT SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_RECORD_TO_PROC', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE IP_RECORD_TO_PROC SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_RESULT', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE IP_RESULT SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_RESULT_AUDIT', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE IP_RESULT_AUDIT SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_RESULT_TOOL_USAGE', 'DATE_USED');
		if @ex > 0
		begin
			UPDATE IP_RESULT_TOOL_USAGE SET DATE_USED = DATEADD(MI, @timeDifferece, DATE_USED) WHERE DATE_USED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_RESULT_TOOL_USAGE_HIST', 'DATE_USED');
		if @ex > 0
		begin
			UPDATE IP_RESULT_TOOL_USAGE_HIST SET DATE_USED = DATEADD(MI, @timeDifferece, DATE_USED) WHERE DATE_USED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SAMP_LEVEL', 'CHANGE_DATE');
		if @ex > 0
		begin
			UPDATE IP_SAMP_LEVEL SET CHANGE_DATE = DATEADD(MI, @timeDifferece, CHANGE_DATE) WHERE CHANGE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SAMP_LEVEL', 'NC_START_DATE');
		if @ex > 0
		begin
			UPDATE IP_SAMP_LEVEL SET NC_START_DATE = DATEADD(MI, @timeDifferece, NC_START_DATE) WHERE NC_START_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_RECORD_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE IP_RECORD_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SAMP_LEVEL', 'IP_START_DATE');
		if @ex > 0
		begin
			UPDATE IP_SAMP_LEVEL SET IP_START_DATE = DATEADD(MI, @timeDifferece, IP_START_DATE) WHERE IP_START_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SAMP_LEVEL', 'CHANGE_EVENT');
		if @ex > 0
		begin
			UPDATE IP_SAMP_LEVEL SET CHANGE_EVENT = DATEADD(MI, @timeDifferece, CHANGE_EVENT) WHERE CHANGE_EVENT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SAMP_LEVEL', 'SCR_START_DATE');
		if @ex > 0
		begin
			UPDATE IP_SAMP_LEVEL SET SCR_START_DATE = DATEADD(MI, @timeDifferece, SCR_START_DATE) WHERE SCR_START_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SAMP_LEVEL_HIST', 'CHANGE_DATE');
		if @ex > 0
		begin
			UPDATE IP_SAMP_LEVEL_HIST SET CHANGE_DATE = DATEADD(MI, @timeDifferece, CHANGE_DATE) WHERE CHANGE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SAMP_LEVEL_HIST', 'NC_START_DATE');
		if @ex > 0
		begin
			UPDATE IP_SAMP_LEVEL_HIST SET NC_START_DATE = DATEADD(MI, @timeDifferece, NC_START_DATE) WHERE NC_START_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SAMP_LEVEL_HIST', 'IP_START_DATE');
		if @ex > 0
		begin
			UPDATE IP_SAMP_LEVEL_HIST SET IP_START_DATE = DATEADD(MI, @timeDifferece, IP_START_DATE) WHERE IP_START_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SAMP_LEVEL_HIST', 'SCR_START_DATE');
		if @ex > 0
		begin
			UPDATE IP_SAMP_LEVEL_HIST SET SCR_START_DATE = DATEADD(MI, @timeDifferece, SCR_START_DATE) WHERE SCR_START_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SAMP_LEVEL_HIST', 'CHANGE_EVENT');
		if @ex > 0
		begin
			UPDATE IP_SAMP_LEVEL_HIST SET CHANGE_EVENT = DATEADD(MI, @timeDifferece, CHANGE_EVENT) WHERE CHANGE_EVENT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SKILLS_TO_EMP', 'DATE_SKILL_OBTAINED');
		if @ex > 0
		begin
			UPDATE IP_SKILLS_TO_EMP SET DATE_SKILL_OBTAINED = DATEADD(MI, @timeDifferece, DATE_SKILL_OBTAINED) WHERE DATE_SKILL_OBTAINED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SETUP', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE IP_SETUP SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SKILLS_TO_EMP', 'DATE_SKILL_EXPIRES');
		if @ex > 0
		begin
			UPDATE IP_SKILLS_TO_EMP SET DATE_SKILL_EXPIRES = DATEADD(MI, @timeDifferece, DATE_SKILL_EXPIRES) WHERE DATE_SKILL_EXPIRES IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SETUP', 'AUTO_SAMP_RUN_DATE');
		if @ex > 0
		begin
			UPDATE IP_SETUP SET AUTO_SAMP_RUN_DATE = DATEADD(MI, @timeDifferece, AUTO_SAMP_RUN_DATE) WHERE AUTO_SAMP_RUN_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SKILLS_TO_EMP', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE IP_SKILLS_TO_EMP SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SKILLS_TO_EMP_HIST', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE IP_SKILLS_TO_EMP_HIST SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SKILLS_TO_EMP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE IP_SKILLS_TO_EMP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SKILLS_TO_EMP_HIST', 'DATE_SKILL_OBTAINED');
		if @ex > 0
		begin
			UPDATE IP_SKILLS_TO_EMP_HIST SET DATE_SKILL_OBTAINED = DATEADD(MI, @timeDifferece, DATE_SKILL_OBTAINED) WHERE DATE_SKILL_OBTAINED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SKILLS_TO_EMP_HIST', 'DATE_SKILL_EXPIRES');
		if @ex > 0
		begin
			UPDATE IP_SKILLS_TO_EMP_HIST SET DATE_SKILL_EXPIRES = DATEADD(MI, @timeDifferece, DATE_SKILL_EXPIRES) WHERE DATE_SKILL_EXPIRES IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SKILLS_TO_EMP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE IP_SKILLS_TO_EMP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SKIP_LOT', 'LAST_SKIP_DATE');
		if @ex > 0
		begin
			UPDATE IP_SKIP_LOT SET LAST_SKIP_DATE = DATEADD(MI, @timeDifferece, LAST_SKIP_DATE) WHERE LAST_SKIP_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SKIP_LOT', 'LAST_INSPECTION');
		if @ex > 0
		begin
			UPDATE IP_SKIP_LOT SET LAST_INSPECTION = DATEADD(MI, @timeDifferece, LAST_INSPECTION) WHERE LAST_INSPECTION IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SKIP_LOT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE IP_SKIP_LOT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SKIP_LOT_AUDIT', 'LAST_INSPECTION');
		if @ex > 0
		begin
			UPDATE IP_SKIP_LOT_AUDIT SET LAST_INSPECTION = DATEADD(MI, @timeDifferece, LAST_INSPECTION) WHERE LAST_INSPECTION IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SKIP_LOT_AUDIT', 'LAST_SKIP_DATE');
		if @ex > 0
		begin
			UPDATE IP_SKIP_LOT_AUDIT SET LAST_SKIP_DATE = DATEADD(MI, @timeDifferece, LAST_SKIP_DATE) WHERE LAST_SKIP_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_SKIP_LOT_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE IP_SKIP_LOT_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_TIME', 'START_DATE_TIME');
		if @ex > 0
		begin
			UPDATE IP_TIME SET START_DATE_TIME = DATEADD(MI, @timeDifferece, START_DATE_TIME) WHERE START_DATE_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_TIME', 'END_DATE_TIME');
		if @ex > 0
		begin
			UPDATE IP_TIME SET END_DATE_TIME = DATEADD(MI, @timeDifferece, END_DATE_TIME) WHERE END_DATE_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_TRANSACT', 'DATE_TRANSACT');
		if @ex > 0
		begin
			UPDATE IP_TRANSACT SET DATE_TRANSACT = DATEADD(MI, @timeDifferece, DATE_TRANSACT) WHERE DATE_TRANSACT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_TRANSACT', 'DATE_CONFIRMED');
		if @ex > 0
		begin
			UPDATE IP_TRANSACT SET DATE_CONFIRMED = DATEADD(MI, @timeDifferece, DATE_CONFIRMED) WHERE DATE_CONFIRMED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('IP_TYPE', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE IP_TYPE SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('LABEL_CHECK_OUT_TOOL_NUM', 'DATE_GENERATED');
		if @ex > 0
		begin
			UPDATE LABEL_CHECK_OUT_TOOL_NUM SET DATE_GENERATED = DATEADD(MI, @timeDifferece, DATE_GENERATED) WHERE DATE_GENERATED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('LABEL_GT_CAL', 'DATE_GENERATED');
		if @ex > 0
		begin
			UPDATE LABEL_GT_CAL SET DATE_GENERATED = DATEADD(MI, @timeDifferece, DATE_GENERATED) WHERE DATE_GENERATED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('LABEL_IP_INSP', 'DATE_GENERATED');
		if @ex > 0
		begin
			UPDATE LABEL_IP_INSP SET DATE_GENERATED = DATEADD(MI, @timeDifferece, DATE_GENERATED) WHERE DATE_GENERATED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('LABEL_RI_INSP', 'DATE_GENERATED');
		if @ex > 0
		begin
			UPDATE LABEL_RI_INSP SET DATE_GENERATED = DATEADD(MI, @timeDifferece, DATE_GENERATED) WHERE DATE_GENERATED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('LABEL_NC_DFCT', 'DATE_GENERATED');
		if @ex > 0
		begin
			UPDATE LABEL_NC_DFCT SET DATE_GENERATED = DATEADD(MI, @timeDifferece, DATE_GENERATED) WHERE DATE_GENERATED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('LABEL_SERIAL_ASSIGN', 'DATE');
		if @ex > 0
		begin
			UPDATE LABEL_SERIAL_ASSIGN SET DATE = DATEADD(MI, @timeDifferece, DATE) WHERE DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('MATERIAL_EXPIR_SUP_OVERRIDE', 'DATE_APPROVED');
		if @ex > 0
		begin
			UPDATE MATERIAL_EXPIR_SUP_OVERRIDE SET DATE_APPROVED = DATEADD(MI, @timeDifferece, DATE_APPROVED) WHERE DATE_APPROVED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('LABEL_SN_INSP', 'DATE_GENERATED');
		if @ex > 0
		begin
			UPDATE LABEL_SN_INSP SET DATE_GENERATED = DATEADD(MI, @timeDifferece, DATE_GENERATED) WHERE DATE_GENERATED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('MSG_JOB', 'CREATED');
		if @ex > 0
		begin
			UPDATE MSG_JOB SET CREATED = DATEADD(MI, @timeDifferece, CREATED) WHERE CREATED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_5WHY_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_5WHY_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_5WHY_POPUP_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_5WHY_POPUP_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_ACTIVITY_LOG', 'ACTIVITY_DATE');
		if @ex > 0
		begin
			UPDATE NC_ACTIVITY_LOG SET ACTIVITY_DATE = DATEADD(MI, @timeDifferece, ACTIVITY_DATE) WHERE ACTIVITY_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_AGING', 'PREV_ACTION_DATE');
		if @ex > 0
		begin
			UPDATE NC_AGING SET PREV_ACTION_DATE = DATEADD(MI, @timeDifferece, PREV_ACTION_DATE) WHERE PREV_ACTION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_APPROVALS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_APPROVALS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_AGING', 'ACTION_DATE');
		if @ex > 0
		begin
			UPDATE NC_AGING SET ACTION_DATE = DATEADD(MI, @timeDifferece, ACTION_DATE) WHERE ACTION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_APPR', 'DATETIME_APPR');
		if @ex > 0
		begin
			UPDATE NC_APPR SET DATETIME_APPR = DATEADD(MI, @timeDifferece, DATETIME_APPR) WHERE DATETIME_APPR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_CA_POPUP', 'MFG_PURCH_DATE');
		if @ex > 0
		begin
			UPDATE NC_CA_POPUP SET MFG_PURCH_DATE = DATEADD(MI, @timeDifferece, MFG_PURCH_DATE) WHERE MFG_PURCH_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_ATTACH_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_ATTACH_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_CA_POPUP', 'QA_SUPVR_DATE');
		if @ex > 0
		begin
			UPDATE NC_CA_POPUP SET QA_SUPVR_DATE = DATEADD(MI, @timeDifferece, QA_SUPVR_DATE) WHERE QA_SUPVR_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_CLS_POP_APPR', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_CLS_POP_APPR SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_CLS_POP_DETAIL', 'APPROVED_DATE');
		if @ex > 0
		begin
			UPDATE NC_CLS_POP_DETAIL SET APPROVED_DATE = DATEADD(MI, @timeDifferece, APPROVED_DATE) WHERE APPROVED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_CLS_POPUP', 'L_I_C_DATE');
		if @ex > 0
		begin
			UPDATE NC_CLS_POPUP SET L_I_C_DATE = DATEADD(MI, @timeDifferece, L_I_C_DATE) WHERE L_I_C_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_CLS_POPUP', 'INSP_DATE');
		if @ex > 0
		begin
			UPDATE NC_CLS_POPUP SET INSP_DATE = DATEADD(MI, @timeDifferece, INSP_DATE) WHERE INSP_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_CLS_POPUP', 'PBM_DATE');
		if @ex > 0
		begin
			UPDATE NC_CLS_POPUP SET PBM_DATE = DATEADD(MI, @timeDifferece, PBM_DATE) WHERE PBM_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_CLS_POPUP', 'MFG_DATE');
		if @ex > 0
		begin
			UPDATE NC_CLS_POPUP SET MFG_DATE = DATEADD(MI, @timeDifferece, MFG_DATE) WHERE MFG_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_CONCESSION_POPUP', 'DATE_MODIFIED_ADVERSE');
		if @ex > 0
		begin
			UPDATE NC_CONCESSION_POPUP SET DATE_MODIFIED_ADVERSE = DATEADD(MI, @timeDifferece, DATE_MODIFIED_ADVERSE) WHERE DATE_MODIFIED_ADVERSE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_CONCESSION_POPUP', 'DATE_MODIFIED_REASON');
		if @ex > 0
		begin
			UPDATE NC_CONCESSION_POPUP SET DATE_MODIFIED_REASON = DATEADD(MI, @timeDifferece, DATE_MODIFIED_REASON) WHERE DATE_MODIFIED_REASON IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_CONCLUSION_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_CONCLUSION_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_CONCESSION_POPUP', 'DATE_MODIFIED_EFFECT');
		if @ex > 0
		begin
			UPDATE NC_CONCESSION_POPUP SET DATE_MODIFIED_EFFECT = DATEADD(MI, @timeDifferece, DATE_MODIFIED_EFFECT) WHERE DATE_MODIFIED_EFFECT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_CONCLUSION_POPUP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_CONCLUSION_POPUP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_CUST_INTERFACE_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_CUST_INTERFACE_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_CUST_INTERFACE_POPUP2', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_CUST_INTERFACE_POPUP2 SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_CUSTOM_DATA', 'DATE_VALUE');
		if @ex > 0
		begin
			UPDATE NC_CUSTOM_DATA SET DATE_VALUE = DATEADD(MI, @timeDifferece, DATE_VALUE) WHERE DATE_VALUE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_CUSTOM_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_CUSTOM_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_DEVICE_HISTORY_POPUP', 'MANUFACTURE_DATE');
		if @ex > 0
		begin
			UPDATE NC_DEVICE_HISTORY_POPUP SET MANUFACTURE_DATE = DATEADD(MI, @timeDifferece, MANUFACTURE_DATE) WHERE MANUFACTURE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_DEVICE_HISTORY_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_DEVICE_HISTORY_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_DEVICE_HISTORY_POPUP', 'EXPIRATION_DATE');
		if @ex > 0
		begin
			UPDATE NC_DEVICE_HISTORY_POPUP SET EXPIRATION_DATE = DATEADD(MI, @timeDifferece, EXPIRATION_DATE) WHERE EXPIRATION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_DEVICE_HISTORY_POPUP_HIST', 'MANUFACTURE_DATE');
		if @ex > 0
		begin
			UPDATE NC_DEVICE_HISTORY_POPUP_HIST SET MANUFACTURE_DATE = DATEADD(MI, @timeDifferece, MANUFACTURE_DATE) WHERE MANUFACTURE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_DEVICE_HISTORY_POPUP_HIST', 'EXPIRATION_DATE');
		if @ex > 0
		begin
			UPDATE NC_DEVICE_HISTORY_POPUP_HIST SET EXPIRATION_DATE = DATEADD(MI, @timeDifferece, EXPIRATION_DATE) WHERE EXPIRATION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_DEVICE_HISTORY_POPUP', 'DATE_INVEST_ASSIGNED');
		if @ex > 0
		begin
			UPDATE NC_DEVICE_HISTORY_POPUP SET DATE_INVEST_ASSIGNED = DATEADD(MI, @timeDifferece, DATE_INVEST_ASSIGNED) WHERE DATE_INVEST_ASSIGNED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_DEVICE_HISTORY_POPUP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_DEVICE_HISTORY_POPUP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_DEVICE_HISTORY_POPUP_HIST', 'DATE_INVEST_ASSIGNED');
		if @ex > 0
		begin
			UPDATE NC_DEVICE_HISTORY_POPUP_HIST SET DATE_INVEST_ASSIGNED = DATEADD(MI, @timeDifferece, DATE_INVEST_ASSIGNED) WHERE DATE_INVEST_ASSIGNED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_DIS_POPUP', 'T_DATE');
		if @ex > 0
		begin
			UPDATE NC_DIS_POPUP SET T_DATE = DATEADD(MI, @timeDifferece, T_DATE) WHERE T_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_DIS_POPUP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_DIS_POPUP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_DISP_MANAGER', 'DATE_INSPECTED');
		if @ex > 0
		begin
			UPDATE NC_DISP_MANAGER SET DATE_INSPECTED = DATEADD(MI, @timeDifferece, DATE_INSPECTED) WHERE DATE_INSPECTED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_DISP_MANAGER', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_DISP_MANAGER SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_DISP_MANAGER_HIST', 'DATE_ACTION_COMPLETED');
		if @ex > 0
		begin
			UPDATE NC_DISP_MANAGER_HIST SET DATE_ACTION_COMPLETED = DATEADD(MI, @timeDifferece, DATE_ACTION_COMPLETED) WHERE DATE_ACTION_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_DISP_MANAGER_HIST', 'DATE_INSPECTED');
		if @ex > 0
		begin
			UPDATE NC_DISP_MANAGER_HIST SET DATE_INSPECTED = DATEADD(MI, @timeDifferece, DATE_INSPECTED) WHERE DATE_INSPECTED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_DISP_MANAGER_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_DISP_MANAGER_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_FAILURE_DATA_POPUP', 'FINDING_DATE');
		if @ex > 0
		begin
			UPDATE NC_FAILURE_DATA_POPUP SET FINDING_DATE = DATEADD(MI, @timeDifferece, FINDING_DATE) WHERE FINDING_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_FAILURE_DATA_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_FAILURE_DATA_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_DISP_MANAGER', 'DATE_ACTION_COMPLETED');
		if @ex > 0
		begin
			UPDATE NC_DISP_MANAGER SET DATE_ACTION_COMPLETED = DATEADD(MI, @timeDifferece, DATE_ACTION_COMPLETED) WHERE DATE_ACTION_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_DIS_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_DIS_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_FAILURE_DATA_POPUP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_FAILURE_DATA_POPUP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_FAILURE_DATA_POPUP_HIST', 'FINDING_DATE');
		if @ex > 0
		begin
			UPDATE NC_FAILURE_DATA_POPUP_HIST SET FINDING_DATE = DATEADD(MI, @timeDifferece, FINDING_DATE) WHERE FINDING_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_FAILURE_LEVEL_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_FAILURE_LEVEL_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_FAILURE_LEVEL_POPUP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_FAILURE_LEVEL_POPUP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_GENERIC_POP1', 'OPER_DATE_FAILURE');
		if @ex > 0
		begin
			UPDATE NC_GENERIC_POP1 SET OPER_DATE_FAILURE = DATEADD(MI, @timeDifferece, OPER_DATE_FAILURE) WHERE OPER_DATE_FAILURE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_GENERIC_POP1', 'QUAL_DATE_FAILURE');
		if @ex > 0
		begin
			UPDATE NC_GENERIC_POP1 SET QUAL_DATE_FAILURE = DATEADD(MI, @timeDifferece, QUAL_DATE_FAILURE) WHERE QUAL_DATE_FAILURE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_GENERIC_POP13', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_GENERIC_POP13 SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_GENERIC_POP1', 'QUAL_DATE_REMOVE');
		if @ex > 0
		begin
			UPDATE NC_GENERIC_POP1 SET QUAL_DATE_REMOVE = DATEADD(MI, @timeDifferece, QUAL_DATE_REMOVE) WHERE QUAL_DATE_REMOVE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_GENERIC_POP1', 'OPER_DATE_REMOVE');
		if @ex > 0
		begin
			UPDATE NC_GENERIC_POP1 SET OPER_DATE_REMOVE = DATEADD(MI, @timeDifferece, OPER_DATE_REMOVE) WHERE OPER_DATE_REMOVE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_GENERIC_POP1', 'TEST_TECH_DATE');
		if @ex > 0
		begin
			UPDATE NC_GENERIC_POP1 SET TEST_TECH_DATE = DATEADD(MI, @timeDifferece, TEST_TECH_DATE) WHERE TEST_TECH_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_GENERIC_POP13_HIST', 'DATE_EMAIL_SENT');
		if @ex > 0
		begin
			UPDATE NC_GENERIC_POP13_HIST SET DATE_EMAIL_SENT = DATEADD(MI, @timeDifferece, DATE_EMAIL_SENT) WHERE DATE_EMAIL_SENT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_GENERIC_POP13', 'DATE_EMAIL_SENT');
		if @ex > 0
		begin
			UPDATE NC_GENERIC_POP13 SET DATE_EMAIL_SENT = DATEADD(MI, @timeDifferece, DATE_EMAIL_SENT) WHERE DATE_EMAIL_SENT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_GENERIC_POP13_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_GENERIC_POP13_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_GENERIC_POP2', 'USER_DATE_2');
		if @ex > 0
		begin
			UPDATE NC_GENERIC_POP2 SET USER_DATE_2 = DATEADD(MI, @timeDifferece, USER_DATE_2) WHERE USER_DATE_2 IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_GENERIC_POP2', 'USER_DATE_1');
		if @ex > 0
		begin
			UPDATE NC_GENERIC_POP2 SET USER_DATE_1 = DATEADD(MI, @timeDifferece, USER_DATE_1) WHERE USER_DATE_1 IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_GENERIC_POP2', 'USER_DATE_3');
		if @ex > 0
		begin
			UPDATE NC_GENERIC_POP2 SET USER_DATE_3 = DATEADD(MI, @timeDifferece, USER_DATE_3) WHERE USER_DATE_3 IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_GENERIC_POP2', 'USER_DATE_5');
		if @ex > 0
		begin
			UPDATE NC_GENERIC_POP2 SET USER_DATE_5 = DATEADD(MI, @timeDifferece, USER_DATE_5) WHERE USER_DATE_5 IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_GENERIC_POP2', 'USER_DATE_6');
		if @ex > 0
		begin
			UPDATE NC_GENERIC_POP2 SET USER_DATE_6 = DATEADD(MI, @timeDifferece, USER_DATE_6) WHERE USER_DATE_6 IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_GENERIC_POP2', 'USER_DATE_9');
		if @ex > 0
		begin
			UPDATE NC_GENERIC_POP2 SET USER_DATE_9 = DATEADD(MI, @timeDifferece, USER_DATE_9) WHERE USER_DATE_9 IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_GENERIC_POP2', 'USER_DATE_8');
		if @ex > 0
		begin
			UPDATE NC_GENERIC_POP2 SET USER_DATE_8 = DATEADD(MI, @timeDifferece, USER_DATE_8) WHERE USER_DATE_8 IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_GENERIC_POP2', 'USER_DATE_10');
		if @ex > 0
		begin
			UPDATE NC_GENERIC_POP2 SET USER_DATE_10 = DATEADD(MI, @timeDifferece, USER_DATE_10) WHERE USER_DATE_10 IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_GENERIC_POP3', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_GENERIC_POP3 SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_GENERIC_POP6', 'DATE_DISCOVERED');
		if @ex > 0
		begin
			UPDATE NC_GENERIC_POP6 SET DATE_DISCOVERED = DATEADD(MI, @timeDifferece, DATE_DISCOVERED) WHERE DATE_DISCOVERED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_GENERIC_POP2', 'USER_DATE_4');
		if @ex > 0
		begin
			UPDATE NC_GENERIC_POP2 SET USER_DATE_4 = DATEADD(MI, @timeDifferece, USER_DATE_4) WHERE USER_DATE_4 IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_HOLD_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_HOLD_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_HOLD_REL_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_HOLD_REL_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_MARINE_LOCATION_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_MARINE_LOCATION_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_PD_POPUP', 'BUYERS_DATE');
		if @ex > 0
		begin
			UPDATE NC_PD_POPUP SET BUYERS_DATE = DATEADD(MI, @timeDifferece, BUYERS_DATE) WHERE BUYERS_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_MRB_POPUP', 'SUBMITTAL_DATE');
		if @ex > 0
		begin
			UPDATE NC_MRB_POPUP SET SUBMITTAL_DATE = DATEADD(MI, @timeDifferece, SUBMITTAL_DATE) WHERE SUBMITTAL_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_MRB_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_MRB_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_ROOT_CAUSE_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_ROOT_CAUSE_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_ROOT_CAUSE_POPUP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_ROOT_CAUSE_POPUP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_POPUP', 'MFG_OPER_DATE');
		if @ex > 0
		begin
			UPDATE NC_POPUP SET MFG_OPER_DATE = DATEADD(MI, @timeDifferece, MFG_OPER_DATE) WHERE MFG_OPER_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_MRB_POPUP', 'RETURNED_DATE');
		if @ex > 0
		begin
			UPDATE NC_MRB_POPUP SET RETURNED_DATE = DATEADD(MI, @timeDifferece, RETURNED_DATE) WHERE RETURNED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TASK_PLAN', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE NC_TASK_PLAN SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_SUBSCRIPTION_RELATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_SUBSCRIPTION_RELATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TASK_PLAN', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_TASK_PLAN SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TASK_PLAN', 'DATE_INSPECTED');
		if @ex > 0
		begin
			UPDATE NC_TASK_PLAN SET DATE_INSPECTED = DATEADD(MI, @timeDifferece, DATE_INSPECTED) WHERE DATE_INSPECTED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TASK_PLAN_HIST', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE NC_TASK_PLAN_HIST SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TASK_PLAN', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE NC_TASK_PLAN SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TASK_PLAN_HIST', 'DATE_INSPECTED');
		if @ex > 0
		begin
			UPDATE NC_TASK_PLAN_HIST SET DATE_INSPECTED = DATEADD(MI, @timeDifferece, DATE_INSPECTED) WHERE DATE_INSPECTED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TASK_PLAN_HIST', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE NC_TASK_PLAN_HIST SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TASK_PLAN_TEMPLATE_UPPER', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_TASK_PLAN_TEMPLATE_UPPER SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TEST_DATA_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_TEST_DATA_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TASK_CODE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE NC_TASK_CODE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TASK_PLAN_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_TASK_PLAN_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TRACE_POPUP_DETAIL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_TRACE_POPUP_DETAIL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TROUBLESHOOT_POPUP_DETAIL', 'DATE_MODIFIED_TROUBLE');
		if @ex > 0
		begin
			UPDATE NC_TROUBLESHOOT_POPUP_DETAIL SET DATE_MODIFIED_TROUBLE = DATEADD(MI, @timeDifferece, DATE_MODIFIED_TROUBLE) WHERE DATE_MODIFIED_TROUBLE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TROUBLESHOOT_POPUP_HEADER', 'DATE_INSPECTED');
		if @ex > 0
		begin
			UPDATE NC_TROUBLESHOOT_POPUP_HEADER SET DATE_INSPECTED = DATEADD(MI, @timeDifferece, DATE_INSPECTED) WHERE DATE_INSPECTED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TROUBLESHOOT_POPUP_DETAIL', 'DATE_MODIFIED_REMOVAL');
		if @ex > 0
		begin
			UPDATE NC_TROUBLESHOOT_POPUP_DETAIL SET DATE_MODIFIED_REMOVAL = DATEADD(MI, @timeDifferece, DATE_MODIFIED_REMOVAL) WHERE DATE_MODIFIED_REMOVAL IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TROUBLESHOOT_POPUP_HEADER', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_TROUBLESHOOT_POPUP_HEADER SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TRACE_POPUP_HEADER', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_TRACE_POPUP_HEADER SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TYP_DIS_CD_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_TYP_DIS_CD_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_GENERIC_POP2', 'USER_DATE_7');
		if @ex > 0
		begin
			UPDATE NC_GENERIC_POP2 SET USER_DATE_7 = DATEADD(MI, @timeDifferece, USER_DATE_7) WHERE USER_DATE_7 IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TYPE_HIST', 'REV_DATE');
		if @ex > 0
		begin
			UPDATE NC_TYPE_HIST SET REV_DATE = DATEADD(MI, @timeDifferece, REV_DATE) WHERE REV_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TYPE_CC_CD_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_TYPE_CC_CD_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TYPE', 'REV_DATE');
		if @ex > 0
		begin
			UPDATE NC_TYPE SET REV_DATE = DATEADD(MI, @timeDifferece, REV_DATE) WHERE REV_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TYP_DEF_CD_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_TYP_DEF_CD_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TYPE_TASK_PLAN_TEMPLATE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_TYPE_TASK_PLAN_TEMPLATE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NC_TYPE_RPT_TYPE_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NC_TYPE_RPT_TYPE_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NCLINE_C', 'NDATE');
		if @ex > 0
		begin
			UPDATE NCLINE_C SET NDATE = DATEADD(MI, @timeDifferece, NDATE) WHERE NDATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NCLINE_C_HIST', 'NDATE');
		if @ex > 0
		begin
			UPDATE NCLINE_C_HIST SET NDATE = DATEADD(MI, @timeDifferece, NDATE) WHERE NDATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NCLINE_CLS_HIST', 'NDATE');
		if @ex > 0
		begin
			UPDATE NCLINE_CLS_HIST SET NDATE = DATEADD(MI, @timeDifferece, NDATE) WHERE NDATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NCLINE_D', 'NDATE');
		if @ex > 0
		begin
			UPDATE NCLINE_D SET NDATE = DATEADD(MI, @timeDifferece, NDATE) WHERE NDATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NCLINE_CLS', 'NDATE');
		if @ex > 0
		begin
			UPDATE NCLINE_CLS SET NDATE = DATEADD(MI, @timeDifferece, NDATE) WHERE NDATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NCLINE_D_HIST', 'NDATE');
		if @ex > 0
		begin
			UPDATE NCLINE_D_HIST SET NDATE = DATEADD(MI, @timeDifferece, NDATE) WHERE NDATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NCM_TRIAGE_POPUP', 'NCM_DATE_CREATED');
		if @ex > 0
		begin
			UPDATE NCM_TRIAGE_POPUP SET NCM_DATE_CREATED = DATEADD(MI, @timeDifferece, NCM_DATE_CREATED) WHERE NCM_DATE_CREATED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NCM_TRIAGE_POPUP', 'TRIAGE_COMPLETION_DATE');
		if @ex > 0
		begin
			UPDATE NCM_TRIAGE_POPUP SET TRIAGE_COMPLETION_DATE = DATEADD(MI, @timeDifferece, TRIAGE_COMPLETION_DATE) WHERE TRIAGE_COMPLETION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NCLINE', 'NDATE');
		if @ex > 0
		begin
			UPDATE NCLINE SET NDATE = DATEADD(MI, @timeDifferece, NDATE) WHERE NDATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NCLINE_HIST', 'NDATE');
		if @ex > 0
		begin
			UPDATE NCLINE_HIST SET NDATE = DATEADD(MI, @timeDifferece, NDATE) WHERE NDATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NCM_TRIAGE_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NCM_TRIAGE_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NCM_TRIAGE_POPUP_HIST', 'TRIAGE_COMPLETION_DATE');
		if @ex > 0
		begin
			UPDATE NCM_TRIAGE_POPUP_HIST SET TRIAGE_COMPLETION_DATE = DATEADD(MI, @timeDifferece, TRIAGE_COMPLETION_DATE) WHERE TRIAGE_COMPLETION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NCM_TRIAGE_POPUP_HIST', 'NCM_DATE_CREATED');
		if @ex > 0
		begin
			UPDATE NCM_TRIAGE_POPUP_HIST SET NCM_DATE_CREATED = DATEADD(MI, @timeDifferece, NCM_DATE_CREATED) WHERE NCM_DATE_CREATED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NCM_TRIAGE_POPUP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NCM_TRIAGE_POPUP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM', 'NC_DATE_CREAT');
		if @ex > 0
		begin
			UPDATE NONCONFORM SET NC_DATE_CREAT = DATEADD(MI, @timeDifferece, NC_DATE_CREAT) WHERE NC_DATE_CREAT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM', 'NC_DATE_PRE');
		if @ex > 0
		begin
			UPDATE NONCONFORM SET NC_DATE_PRE = DATEADD(MI, @timeDifferece, NC_DATE_PRE) WHERE NC_DATE_PRE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM', 'NC_DATE_APPR');
		if @ex > 0
		begin
			UPDATE NONCONFORM SET NC_DATE_APPR = DATEADD(MI, @timeDifferece, NC_DATE_APPR) WHERE NC_DATE_APPR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NONCONFORM SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM', 'NC_DATE_CLS');
		if @ex > 0
		begin
			UPDATE NONCONFORM SET NC_DATE_CLS = DATEADD(MI, @timeDifferece, NC_DATE_CLS) WHERE NC_DATE_CLS IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM', 'NC_DATE_CCA');
		if @ex > 0
		begin
			UPDATE NONCONFORM SET NC_DATE_CCA = DATEADD(MI, @timeDifferece, NC_DATE_CCA) WHERE NC_DATE_CCA IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM', 'DATE_CHECKED_IN');
		if @ex > 0
		begin
			UPDATE NONCONFORM SET DATE_CHECKED_IN = DATEADD(MI, @timeDifferece, DATE_CHECKED_IN) WHERE DATE_CHECKED_IN IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE NONCONFORM SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM', 'NC_DATE_DIS');
		if @ex > 0
		begin
			UPDATE NONCONFORM SET NC_DATE_DIS = DATEADD(MI, @timeDifferece, NC_DATE_DIS) WHERE NC_DATE_DIS IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM', 'DATE_RELEASED');
		if @ex > 0
		begin
			UPDATE NONCONFORM SET DATE_RELEASED = DATEADD(MI, @timeDifferece, DATE_RELEASED) WHERE DATE_RELEASED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM_HIST', 'NC_DATE_DIS');
		if @ex > 0
		begin
			UPDATE NONCONFORM_HIST SET NC_DATE_DIS = DATEADD(MI, @timeDifferece, NC_DATE_DIS) WHERE NC_DATE_DIS IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM_HIST', 'NC_DATE_CREAT');
		if @ex > 0
		begin
			UPDATE NONCONFORM_HIST SET NC_DATE_CREAT = DATEADD(MI, @timeDifferece, NC_DATE_CREAT) WHERE NC_DATE_CREAT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM_HIST', 'NC_DATE_CLS');
		if @ex > 0
		begin
			UPDATE NONCONFORM_HIST SET NC_DATE_CLS = DATEADD(MI, @timeDifferece, NC_DATE_CLS) WHERE NC_DATE_CLS IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM_HIST', 'NC_DATE_APPR');
		if @ex > 0
		begin
			UPDATE NONCONFORM_HIST SET NC_DATE_APPR = DATEADD(MI, @timeDifferece, NC_DATE_APPR) WHERE NC_DATE_APPR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM_HIST', 'NC_DATE_CCA');
		if @ex > 0
		begin
			UPDATE NONCONFORM_HIST SET NC_DATE_CCA = DATEADD(MI, @timeDifferece, NC_DATE_CCA) WHERE NC_DATE_CCA IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE NONCONFORM_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM_HIST', 'NC_DATE_PRE');
		if @ex > 0
		begin
			UPDATE NONCONFORM_HIST SET NC_DATE_PRE = DATEADD(MI, @timeDifferece, NC_DATE_PRE) WHERE NC_DATE_PRE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE NONCONFORM SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM', 'DATE_CHECKED_OUT');
		if @ex > 0
		begin
			UPDATE NONCONFORM SET DATE_CHECKED_OUT = DATEADD(MI, @timeDifferece, DATE_CHECKED_OUT) WHERE DATE_CHECKED_OUT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM_HIST', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE NONCONFORM_HIST SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_IP_CURR_AUTO_LEVEL', 'CHANGE_DATE');
		if @ex > 0
		begin
			UPDATE OLD_IP_CURR_AUTO_LEVEL SET CHANGE_DATE = DATEADD(MI, @timeDifferece, CHANGE_DATE) WHERE CHANGE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_IP_CURR_AUTO_LEVEL', 'NC_START_DATE');
		if @ex > 0
		begin
			UPDATE OLD_IP_CURR_AUTO_LEVEL SET NC_START_DATE = DATEADD(MI, @timeDifferece, NC_START_DATE) WHERE NC_START_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM_HIST', 'DATE_CHECKED_IN');
		if @ex > 0
		begin
			UPDATE NONCONFORM_HIST SET DATE_CHECKED_IN = DATEADD(MI, @timeDifferece, DATE_CHECKED_IN) WHERE DATE_CHECKED_IN IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM_HIST', 'DATE_CHECKED_OUT');
		if @ex > 0
		begin
			UPDATE NONCONFORM_HIST SET DATE_CHECKED_OUT = DATEADD(MI, @timeDifferece, DATE_CHECKED_OUT) WHERE DATE_CHECKED_OUT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_IP_CURR_AUTO_LEVEL', 'IP_START_DATE');
		if @ex > 0
		begin
			UPDATE OLD_IP_CURR_AUTO_LEVEL SET IP_START_DATE = DATEADD(MI, @timeDifferece, IP_START_DATE) WHERE IP_START_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM_HIST', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE NONCONFORM_HIST SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_IP_CURR_AUTO_LEVEL', 'Z14_CHNG_DATE');
		if @ex > 0
		begin
			UPDATE OLD_IP_CURR_AUTO_LEVEL SET Z14_CHNG_DATE = DATEADD(MI, @timeDifferece, Z14_CHNG_DATE) WHERE Z14_CHNG_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_IP_CURR_AUTO_LEVEL', 'SCR_START_DATE');
		if @ex > 0
		begin
			UPDATE OLD_IP_CURR_AUTO_LEVEL SET SCR_START_DATE = DATEADD(MI, @timeDifferece, SCR_START_DATE) WHERE SCR_START_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_IP_CURR_AUTO_LEVEL', 'Z14_CHNG_EVENT');
		if @ex > 0
		begin
			UPDATE OLD_IP_CURR_AUTO_LEVEL SET Z14_CHNG_EVENT = DATEADD(MI, @timeDifferece, Z14_CHNG_EVENT) WHERE Z14_CHNG_EVENT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('NONCONFORM_HIST', 'DATE_RELEASED');
		if @ex > 0
		begin
			UPDATE NONCONFORM_HIST SET DATE_RELEASED = DATEADD(MI, @timeDifferece, DATE_RELEASED) WHERE DATE_RELEASED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_IP_SAMP_HIST', 'CHANGE_DATE');
		if @ex > 0
		begin
			UPDATE OLD_IP_SAMP_HIST SET CHANGE_DATE = DATEADD(MI, @timeDifferece, CHANGE_DATE) WHERE CHANGE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_IP_SAMP_HIST', 'NC_START_DATE');
		if @ex > 0
		begin
			UPDATE OLD_IP_SAMP_HIST SET NC_START_DATE = DATEADD(MI, @timeDifferece, NC_START_DATE) WHERE NC_START_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_IP_SAMP_HIST', 'IP_START_DATE');
		if @ex > 0
		begin
			UPDATE OLD_IP_SAMP_HIST SET IP_START_DATE = DATEADD(MI, @timeDifferece, IP_START_DATE) WHERE IP_START_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_IP_SAMP_HIST', 'SCR_START_DATE');
		if @ex > 0
		begin
			UPDATE OLD_IP_SAMP_HIST SET SCR_START_DATE = DATEADD(MI, @timeDifferece, SCR_START_DATE) WHERE SCR_START_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_IP_SAMP_HIST', 'Z14_CHNG_EVENT');
		if @ex > 0
		begin
			UPDATE OLD_IP_SAMP_HIST SET Z14_CHNG_EVENT = DATEADD(MI, @timeDifferece, Z14_CHNG_EVENT) WHERE Z14_CHNG_EVENT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_RI_MASTER', 'LAST_SKIP_DATE');
		if @ex > 0
		begin
			UPDATE OLD_RI_MASTER SET LAST_SKIP_DATE = DATEADD(MI, @timeDifferece, LAST_SKIP_DATE) WHERE LAST_SKIP_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_IP_SAMP_HIST', 'Z14_CHNG_DATE');
		if @ex > 0
		begin
			UPDATE OLD_IP_SAMP_HIST SET Z14_CHNG_DATE = DATEADD(MI, @timeDifferece, Z14_CHNG_DATE) WHERE Z14_CHNG_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_RI_MASTER', 'LAST_INSPECTION');
		if @ex > 0
		begin
			UPDATE OLD_RI_MASTER SET LAST_INSPECTION = DATEADD(MI, @timeDifferece, LAST_INSPECTION) WHERE LAST_INSPECTION IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_RI_MASTER', 'FIRST_DATE');
		if @ex > 0
		begin
			UPDATE OLD_RI_MASTER SET FIRST_DATE = DATEADD(MI, @timeDifferece, FIRST_DATE) WHERE FIRST_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_RI_MASTER', 'Z14_CHNG_DATE');
		if @ex > 0
		begin
			UPDATE OLD_RI_MASTER SET Z14_CHNG_DATE = DATEADD(MI, @timeDifferece, Z14_CHNG_DATE) WHERE Z14_CHNG_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_RI_MASTER', 'Z14_CHNG_EVENT');
		if @ex > 0
		begin
			UPDATE OLD_RI_MASTER SET Z14_CHNG_EVENT = DATEADD(MI, @timeDifferece, Z14_CHNG_EVENT) WHERE Z14_CHNG_EVENT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_RI_MASTER', 'CHANGE_DATE');
		if @ex > 0
		begin
			UPDATE OLD_RI_MASTER SET CHANGE_DATE = DATEADD(MI, @timeDifferece, CHANGE_DATE) WHERE CHANGE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_RI_MASTER', 'FRST_RCPT_DATE_MOD');
		if @ex > 0
		begin
			UPDATE OLD_RI_MASTER SET FRST_RCPT_DATE_MOD = DATEADD(MI, @timeDifferece, FRST_RCPT_DATE_MOD) WHERE FRST_RCPT_DATE_MOD IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_RI_PO_DISTRIBUTIONS', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE OLD_RI_PO_DISTRIBUTIONS SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_RI_SAMP_HIST', 'CHANGE_DATE');
		if @ex > 0
		begin
			UPDATE OLD_RI_SAMP_HIST SET CHANGE_DATE = DATEADD(MI, @timeDifferece, CHANGE_DATE) WHERE CHANGE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_RI_MASTER', 'SKIP_DATE_MOD');
		if @ex > 0
		begin
			UPDATE OLD_RI_MASTER SET SKIP_DATE_MOD = DATEADD(MI, @timeDifferece, SKIP_DATE_MOD) WHERE SKIP_DATE_MOD IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_RI_SAMP_HIST', 'Z14_CHNG_DATE');
		if @ex > 0
		begin
			UPDATE OLD_RI_SAMP_HIST SET Z14_CHNG_DATE = DATEADD(MI, @timeDifferece, Z14_CHNG_DATE) WHERE Z14_CHNG_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('POPUP_MIGRATION_STATUS', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE POPUP_MIGRATION_STATUS SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OLD_RI_SAMP_HIST', 'Z14_CHNG_EVENT');
		if @ex > 0
		begin
			UPDATE OLD_RI_SAMP_HIST SET Z14_CHNG_EVENT = DATEADD(MI, @timeDifferece, Z14_CHNG_EVENT) WHERE Z14_CHNG_EVENT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('Q_SAVED_MACHINE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE Q_SAVED_MACHINE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_ATTACH_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RI_ATTACH_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('Q_SAVED_QUERY_SEC_GRP_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE Q_SAVED_QUERY_SEC_GRP_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_CLAUSE_TO_CRIT_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE RI_CLAUSE_TO_CRIT_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_COMM_CRIT', 'CRIT_DATE');
		if @ex > 0
		begin
			UPDATE RI_COMM_CRIT SET CRIT_DATE = DATEADD(MI, @timeDifferece, CRIT_DATE) WHERE CRIT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_COMM_CRIT', 'DATE_APPROVED');
		if @ex > 0
		begin
			UPDATE RI_COMM_CRIT SET DATE_APPROVED = DATEADD(MI, @timeDifferece, DATE_APPROVED) WHERE DATE_APPROVED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_COMM_CRIT_HIST', 'CRIT_DATE');
		if @ex > 0
		begin
			UPDATE RI_COMM_CRIT_HIST SET CRIT_DATE = DATEADD(MI, @timeDifferece, CRIT_DATE) WHERE CRIT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('OP_TIME_LAPSE_BATCH_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE OP_TIME_LAPSE_BATCH_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_COMM_TO_CRIT_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE RI_COMM_TO_CRIT_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_COMM_CRIT_HIST', 'DATE_APPROVED');
		if @ex > 0
		begin
			UPDATE RI_COMM_CRIT_HIST SET DATE_APPROVED = DATEADD(MI, @timeDifferece, DATE_APPROVED) WHERE DATE_APPROVED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_CUSTOM_DATA', 'DATE_VALUE');
		if @ex > 0
		begin
			UPDATE RI_CUSTOM_DATA SET DATE_VALUE = DATEADD(MI, @timeDifferece, DATE_VALUE) WHERE DATE_VALUE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_CRITERIA', 'DATE_APPROVED');
		if @ex > 0
		begin
			UPDATE RI_CRITERIA SET DATE_APPROVED = DATEADD(MI, @timeDifferece, DATE_APPROVED) WHERE DATE_APPROVED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_CRITERIA', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE RI_CRITERIA SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_CRITERIA', 'DATE_NEXT_LOAD');
		if @ex > 0
		begin
			UPDATE RI_CRITERIA SET DATE_NEXT_LOAD = DATEADD(MI, @timeDifferece, DATE_NEXT_LOAD) WHERE DATE_NEXT_LOAD IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_CUSTOM_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RI_CUSTOM_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_FIRST_ARTICLE', 'FIRST_DATE');
		if @ex > 0
		begin
			UPDATE RI_FIRST_ARTICLE SET FIRST_DATE = DATEADD(MI, @timeDifferece, FIRST_DATE) WHERE FIRST_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_FIRST_ARTICLE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RI_FIRST_ARTICLE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_CRITERIA', 'CRIT_DATE');
		if @ex > 0
		begin
			UPDATE RI_CRITERIA SET CRIT_DATE = DATEADD(MI, @timeDifferece, CRIT_DATE) WHERE CRIT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_FIRST_ARTICLE', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE RI_FIRST_ARTICLE SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_FIRST_ARTICLE_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RI_FIRST_ARTICLE_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_FIRST_ARTICLE_AUDIT', 'FIRST_DATE');
		if @ex > 0
		begin
			UPDATE RI_FIRST_ARTICLE_AUDIT SET FIRST_DATE = DATEADD(MI, @timeDifferece, FIRST_DATE) WHERE FIRST_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_FIRST_RCPT_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RI_FIRST_RCPT_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_FIRST_ARTICLE_AUDIT', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE RI_FIRST_ARTICLE_AUDIT SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_FIRST_RCPT_HIST', 'FIRST_DATE');
		if @ex > 0
		begin
			UPDATE RI_FIRST_RCPT_HIST SET FIRST_DATE = DATEADD(MI, @timeDifferece, FIRST_DATE) WHERE FIRST_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_LOG', 'DATE_REC');
		if @ex > 0
		begin
			UPDATE RI_LOG SET DATE_REC = DATEADD(MI, @timeDifferece, DATE_REC) WHERE DATE_REC IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_MASTER', 'LAST_INSPECTION');
		if @ex > 0
		begin
			UPDATE RI_MASTER SET LAST_INSPECTION = DATEADD(MI, @timeDifferece, LAST_INSPECTION) WHERE LAST_INSPECTION IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_MASTER', 'LAST_SKIP_DATE');
		if @ex > 0
		begin
			UPDATE RI_MASTER SET LAST_SKIP_DATE = DATEADD(MI, @timeDifferece, LAST_SKIP_DATE) WHERE LAST_SKIP_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_MASTER', 'FIRST_DATE');
		if @ex > 0
		begin
			UPDATE RI_MASTER SET FIRST_DATE = DATEADD(MI, @timeDifferece, FIRST_DATE) WHERE FIRST_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_MASTER', 'SKIP_DATE_MOD');
		if @ex > 0
		begin
			UPDATE RI_MASTER SET SKIP_DATE_MOD = DATEADD(MI, @timeDifferece, SKIP_DATE_MOD) WHERE SKIP_DATE_MOD IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_MASTER', 'CHANGE_DATE');
		if @ex > 0
		begin
			UPDATE RI_MASTER SET CHANGE_DATE = DATEADD(MI, @timeDifferece, CHANGE_DATE) WHERE CHANGE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_NUM_CUST_DATA_CALC_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RI_NUM_CUST_DATA_CALC_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_NUM_RESULT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RI_NUM_RESULT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_MASTER', 'FRST_RCPT_DATE_MOD');
		if @ex > 0
		begin
			UPDATE RI_MASTER SET FRST_RCPT_DATE_MOD = DATEADD(MI, @timeDifferece, FRST_RCPT_DATE_MOD) WHERE FRST_RCPT_DATE_MOD IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_PO_DISTRIBUTIONS', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE RI_PO_DISTRIBUTIONS SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_PGRP_TO_CRIT_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE RI_PGRP_TO_CRIT_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_PO_LINE_ITEM', 'DATE_ORG_PROMISED');
		if @ex > 0
		begin
			UPDATE RI_PO_LINE_ITEM SET DATE_ORG_PROMISED = DATEADD(MI, @timeDifferece, DATE_ORG_PROMISED) WHERE DATE_ORG_PROMISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_PO_LINE_ITEM', 'SCHEDULE_DATE');
		if @ex > 0
		begin
			UPDATE RI_PO_LINE_ITEM SET SCHEDULE_DATE = DATEADD(MI, @timeDifferece, SCHEDULE_DATE) WHERE SCHEDULE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_PO_LINE_ITEM', 'PROCESS_DATE');
		if @ex > 0
		begin
			UPDATE RI_PO_LINE_ITEM SET PROCESS_DATE = DATEADD(MI, @timeDifferece, PROCESS_DATE) WHERE PROCESS_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_PO_LINE_ITEM', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RI_PO_LINE_ITEM SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_PO_LINE_ITEM', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE RI_PO_LINE_ITEM SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_PO_LINE_ITEM_AUDIT', 'SCHEDULE_DATE');
		if @ex > 0
		begin
			UPDATE RI_PO_LINE_ITEM_AUDIT SET SCHEDULE_DATE = DATEADD(MI, @timeDifferece, SCHEDULE_DATE) WHERE SCHEDULE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_PO_LINE_ITEM_AUDIT', 'DATE_ORG_PROMISED');
		if @ex > 0
		begin
			UPDATE RI_PO_LINE_ITEM_AUDIT SET DATE_ORG_PROMISED = DATEADD(MI, @timeDifferece, DATE_ORG_PROMISED) WHERE DATE_ORG_PROMISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_PO_LINE_ITEM_AUDIT', 'PROCESS_DATE');
		if @ex > 0
		begin
			UPDATE RI_PO_LINE_ITEM_AUDIT SET PROCESS_DATE = DATEADD(MI, @timeDifferece, PROCESS_DATE) WHERE PROCESS_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_PO_LINE_ITEM_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RI_PO_LINE_ITEM_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_PO_LINE_ITEM_AUDIT', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE RI_PO_LINE_ITEM_AUDIT SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_PO_LINE_SHIPMENT', 'SCHEDULE_DATE');
		if @ex > 0
		begin
			UPDATE RI_PO_LINE_SHIPMENT SET SCHEDULE_DATE = DATEADD(MI, @timeDifferece, SCHEDULE_DATE) WHERE SCHEDULE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_PO_LINE_SHIPMENT', 'DATE_ORG_PROMISED');
		if @ex > 0
		begin
			UPDATE RI_PO_LINE_SHIPMENT SET DATE_ORG_PROMISED = DATEADD(MI, @timeDifferece, DATE_ORG_PROMISED) WHERE DATE_ORG_PROMISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_PO_LINE_SHIPMENT', 'DATE_MRP_NEEDED');
		if @ex > 0
		begin
			UPDATE RI_PO_LINE_SHIPMENT SET DATE_MRP_NEEDED = DATEADD(MI, @timeDifferece, DATE_MRP_NEEDED) WHERE DATE_MRP_NEEDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_RECORD', 'DATE_INSP');
		if @ex > 0
		begin
			UPDATE RI_RECORD SET DATE_INSP = DATEADD(MI, @timeDifferece, DATE_INSP) WHERE DATE_INSP IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_PRIORITY', 'DATE_ADDED');
		if @ex > 0
		begin
			UPDATE RI_PRIORITY SET DATE_ADDED = DATEADD(MI, @timeDifferece, DATE_ADDED) WHERE DATE_ADDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_RECORD', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE RI_RECORD SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_PRIORITY', 'EDIT_DATE');
		if @ex > 0
		begin
			UPDATE RI_PRIORITY SET EDIT_DATE = DATEADD(MI, @timeDifferece, EDIT_DATE) WHERE EDIT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_RECORD', 'SHELF_LIFE_EXPIRE');
		if @ex > 0
		begin
			UPDATE RI_RECORD SET SHELF_LIFE_EXPIRE = DATEADD(MI, @timeDifferece, SHELF_LIFE_EXPIRE) WHERE SHELF_LIFE_EXPIRE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_RECORD', 'DATE_CREATED');
		if @ex > 0
		begin
			UPDATE RI_RECORD SET DATE_CREATED = DATEADD(MI, @timeDifferece, DATE_CREATED) WHERE DATE_CREATED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_RECORD', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE RI_RECORD SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_RECORD', 'SRC_DATE_INSERTED');
		if @ex > 0
		begin
			UPDATE RI_RECORD SET SRC_DATE_INSERTED = DATEADD(MI, @timeDifferece, SRC_DATE_INSERTED) WHERE SRC_DATE_INSERTED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_RECORD', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RI_RECORD SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_RECORD', 'DATE_APPROVED');
		if @ex > 0
		begin
			UPDATE RI_RECORD SET DATE_APPROVED = DATEADD(MI, @timeDifferece, DATE_APPROVED) WHERE DATE_APPROVED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_RECORD_AUDIT', 'DATE_INSP');
		if @ex > 0
		begin
			UPDATE RI_RECORD_AUDIT SET DATE_INSP = DATEADD(MI, @timeDifferece, DATE_INSP) WHERE DATE_INSP IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_RECORD_AUDIT', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE RI_RECORD_AUDIT SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_RECORD_AUDIT', 'SRC_DATE_INSERTED');
		if @ex > 0
		begin
			UPDATE RI_RECORD_AUDIT SET SRC_DATE_INSERTED = DATEADD(MI, @timeDifferece, SRC_DATE_INSERTED) WHERE SRC_DATE_INSERTED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_RECORD_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RI_RECORD_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_RECORD_AUDIT', 'DUE_DATE');
		if @ex > 0
		begin
			UPDATE RI_RECORD_AUDIT SET DUE_DATE = DATEADD(MI, @timeDifferece, DUE_DATE) WHERE DUE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_RECORD_AUDIT', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE RI_RECORD_AUDIT SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_RESULT_AUDIT', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE RI_RESULT_AUDIT SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_RESULT', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE RI_RESULT SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_RESULT_TOOL_USAGE', 'DATE_USED');
		if @ex > 0
		begin
			UPDATE RI_RESULT_TOOL_USAGE SET DATE_USED = DATEADD(MI, @timeDifferece, DATE_USED) WHERE DATE_USED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_RESULT_TOOL_USAGE_HIST', 'DATE_USED');
		if @ex > 0
		begin
			UPDATE RI_RESULT_TOOL_USAGE_HIST SET DATE_USED = DATEADD(MI, @timeDifferece, DATE_USED) WHERE DATE_USED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_RECORD_AUDIT', 'DATE_CREATED');
		if @ex > 0
		begin
			UPDATE RI_RECORD_AUDIT SET DATE_CREATED = DATEADD(MI, @timeDifferece, DATE_CREATED) WHERE DATE_CREATED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SAMP_LEVEL', 'CHANGE_DATE');
		if @ex > 0
		begin
			UPDATE RI_SAMP_LEVEL SET CHANGE_DATE = DATEADD(MI, @timeDifferece, CHANGE_DATE) WHERE CHANGE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SAMP_LEVEL', 'CHANGE_EVENT');
		if @ex > 0
		begin
			UPDATE RI_SAMP_LEVEL SET CHANGE_EVENT = DATEADD(MI, @timeDifferece, CHANGE_EVENT) WHERE CHANGE_EVENT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SAMP_OVERRIDE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RI_SAMP_OVERRIDE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SAMP_OVERRIDE', 'LAST_INSPECTION');
		if @ex > 0
		begin
			UPDATE RI_SAMP_OVERRIDE SET LAST_INSPECTION = DATEADD(MI, @timeDifferece, LAST_INSPECTION) WHERE LAST_INSPECTION IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SAMP_OVERRIDE_AUDIT', 'LAST_INSPECTION');
		if @ex > 0
		begin
			UPDATE RI_SAMP_OVERRIDE_AUDIT SET LAST_INSPECTION = DATEADD(MI, @timeDifferece, LAST_INSPECTION) WHERE LAST_INSPECTION IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SAMP_LEVEL_HIST', 'CHANGE_DATE');
		if @ex > 0
		begin
			UPDATE RI_SAMP_LEVEL_HIST SET CHANGE_DATE = DATEADD(MI, @timeDifferece, CHANGE_DATE) WHERE CHANGE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SAMP_OVERRIDE_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RI_SAMP_OVERRIDE_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SETUP', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE RI_SETUP SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SETUP', 'AUTO_SAMP_RUN_DATE');
		if @ex > 0
		begin
			UPDATE RI_SETUP SET AUTO_SAMP_RUN_DATE = DATEADD(MI, @timeDifferece, AUTO_SAMP_RUN_DATE) WHERE AUTO_SAMP_RUN_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SKILLS_TO_EMP', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE RI_SKILLS_TO_EMP SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SKILLS_TO_EMP_HIST', 'DATE_SKILL_OBTAINED');
		if @ex > 0
		begin
			UPDATE RI_SKILLS_TO_EMP_HIST SET DATE_SKILL_OBTAINED = DATEADD(MI, @timeDifferece, DATE_SKILL_OBTAINED) WHERE DATE_SKILL_OBTAINED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SKILLS_TO_EMP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RI_SKILLS_TO_EMP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SKILLS_TO_EMP_HIST', 'DATE_SKILL_EXPIRES');
		if @ex > 0
		begin
			UPDATE RI_SKILLS_TO_EMP_HIST SET DATE_SKILL_EXPIRES = DATEADD(MI, @timeDifferece, DATE_SKILL_EXPIRES) WHERE DATE_SKILL_EXPIRES IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SKILLS_TO_EMP_HIST', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE RI_SKILLS_TO_EMP_HIST SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SAMP_LEVEL_HIST', 'CHANGE_EVENT');
		if @ex > 0
		begin
			UPDATE RI_SAMP_LEVEL_HIST SET CHANGE_EVENT = DATEADD(MI, @timeDifferece, CHANGE_EVENT) WHERE CHANGE_EVENT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SKILLS_TO_EMP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RI_SKILLS_TO_EMP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SKILLS_TO_EMP', 'DATE_SKILL_OBTAINED');
		if @ex > 0
		begin
			UPDATE RI_SKILLS_TO_EMP SET DATE_SKILL_OBTAINED = DATEADD(MI, @timeDifferece, DATE_SKILL_OBTAINED) WHERE DATE_SKILL_OBTAINED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SKILLS_TO_EMP', 'DATE_SKILL_EXPIRES');
		if @ex > 0
		begin
			UPDATE RI_SKILLS_TO_EMP SET DATE_SKILL_EXPIRES = DATEADD(MI, @timeDifferece, DATE_SKILL_EXPIRES) WHERE DATE_SKILL_EXPIRES IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SKIP_LOT_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RI_SKIP_LOT_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SUB_TIER_ASSO_AUDIT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE RI_SUB_TIER_ASSO_AUDIT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SRC_RESULT', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE RI_SRC_RESULT SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SRC_RESULT_AUDIT', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE RI_SRC_RESULT_AUDIT SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SUB_TIER_ASSOCIATION', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE RI_SUB_TIER_ASSOCIATION SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_SKIP_LOT_HIST', 'LAST_INSPECTION');
		if @ex > 0
		begin
			UPDATE RI_SKIP_LOT_HIST SET LAST_INSPECTION = DATEADD(MI, @timeDifferece, LAST_INSPECTION) WHERE LAST_INSPECTION IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_TIME', 'END_DATE_TIME');
		if @ex > 0
		begin
			UPDATE RI_TIME SET END_DATE_TIME = DATEADD(MI, @timeDifferece, END_DATE_TIME) WHERE END_DATE_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_TIME', 'START_DATE_TIME');
		if @ex > 0
		begin
			UPDATE RI_TIME SET START_DATE_TIME = DATEADD(MI, @timeDifferece, START_DATE_TIME) WHERE START_DATE_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_TRANSACT', 'SHELF_LIFE_EXPIRE');
		if @ex > 0
		begin
			UPDATE RI_TRANSACT SET SHELF_LIFE_EXPIRE = DATEADD(MI, @timeDifferece, SHELF_LIFE_EXPIRE) WHERE SHELF_LIFE_EXPIRE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_TRANSACT_HIST', 'DATE_TRANSACT');
		if @ex > 0
		begin
			UPDATE RI_TRANSACT_HIST SET DATE_TRANSACT = DATEADD(MI, @timeDifferece, DATE_TRANSACT) WHERE DATE_TRANSACT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_TRANSACT', 'DATE_TRANSACT');
		if @ex > 0
		begin
			UPDATE RI_TRANSACT SET DATE_TRANSACT = DATEADD(MI, @timeDifferece, DATE_TRANSACT) WHERE DATE_TRANSACT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_TRANSACT', 'DATE_CONFIRMED');
		if @ex > 0
		begin
			UPDATE RI_TRANSACT SET DATE_CONFIRMED = DATEADD(MI, @timeDifferece, DATE_CONFIRMED) WHERE DATE_CONFIRMED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_TRANSACT_HIST', 'SHELF_LIFE_EXPIRE');
		if @ex > 0
		begin
			UPDATE RI_TRANSACT_HIST SET SHELF_LIFE_EXPIRE = DATEADD(MI, @timeDifferece, SHELF_LIFE_EXPIRE) WHERE SHELF_LIFE_EXPIRE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_AGING', 'ACTION_DATE');
		if @ex > 0
		begin
			UPDATE RSK_AGING SET ACTION_DATE = DATEADD(MI, @timeDifferece, ACTION_DATE) WHERE ACTION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_AGING', 'PREV_ACTION_DATE');
		if @ex > 0
		begin
			UPDATE RSK_AGING SET PREV_ACTION_DATE = DATEADD(MI, @timeDifferece, PREV_ACTION_DATE) WHERE PREV_ACTION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_APPR', 'DATETIME_APPR');
		if @ex > 0
		begin
			UPDATE RSK_APPR SET DATETIME_APPR = DATEADD(MI, @timeDifferece, DATETIME_APPR) WHERE DATETIME_APPR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_APPROVALS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RSK_APPROVALS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_CUSTOM_DATA', 'DATE_VALUE');
		if @ex > 0
		begin
			UPDATE RSK_CUSTOM_DATA SET DATE_VALUE = DATEADD(MI, @timeDifferece, DATE_VALUE) WHERE DATE_VALUE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_CUSTOM_DATA', 'START_TIME');
		if @ex > 0
		begin
			UPDATE RSK_CUSTOM_DATA SET START_TIME = DATEADD(MI, @timeDifferece, START_TIME) WHERE START_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_CUSTOM_DATA', 'END_TIME');
		if @ex > 0
		begin
			UPDATE RSK_CUSTOM_DATA SET END_TIME = DATEADD(MI, @timeDifferece, END_TIME) WHERE END_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RI_TRANSACT_HIST', 'DATE_CONFIRMED');
		if @ex > 0
		begin
			UPDATE RI_TRANSACT_HIST SET DATE_CONFIRMED = DATEADD(MI, @timeDifferece, DATE_CONFIRMED) WHERE DATE_CONFIRMED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_CUSTOM_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RSK_CUSTOM_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_POT_AREA_OF_IMPACT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE RSK_POT_AREA_OF_IMPACT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_RECORD', 'RSK_DATE_CREAT');
		if @ex > 0
		begin
			UPDATE RSK_RECORD SET RSK_DATE_CREAT = DATEADD(MI, @timeDifferece, RSK_DATE_CREAT) WHERE RSK_DATE_CREAT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_RECORD', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RSK_RECORD SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_RECORD', 'DUE_DATE');
		if @ex > 0
		begin
			UPDATE RSK_RECORD SET DUE_DATE = DATEADD(MI, @timeDifferece, DUE_DATE) WHERE DUE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_RECORD', 'RSK_EXTENSION');
		if @ex > 0
		begin
			UPDATE RSK_RECORD SET RSK_EXTENSION = DATEADD(MI, @timeDifferece, RSK_EXTENSION) WHERE RSK_EXTENSION IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_RECORD', 'PROCESS_DATE_APPR');
		if @ex > 0
		begin
			UPDATE RSK_RECORD SET PROCESS_DATE_APPR = DATEADD(MI, @timeDifferece, PROCESS_DATE_APPR) WHERE PROCESS_DATE_APPR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_RECORD', 'PROCESS_DATE_WP');
		if @ex > 0
		begin
			UPDATE RSK_RECORD SET PROCESS_DATE_WP = DATEADD(MI, @timeDifferece, PROCESS_DATE_WP) WHERE PROCESS_DATE_WP IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_RECORD', 'PROCESS_DATE_WCL');
		if @ex > 0
		begin
			UPDATE RSK_RECORD SET PROCESS_DATE_WCL = DATEADD(MI, @timeDifferece, PROCESS_DATE_WCL) WHERE PROCESS_DATE_WCL IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_RECORD', 'PROCESS_DATE_CLS');
		if @ex > 0
		begin
			UPDATE RSK_RECORD SET PROCESS_DATE_CLS = DATEADD(MI, @timeDifferece, PROCESS_DATE_CLS) WHERE PROCESS_DATE_CLS IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_RECORD', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE RSK_RECORD SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_RECORD_HIST', 'RSK_DATE_CREAT');
		if @ex > 0
		begin
			UPDATE RSK_RECORD_HIST SET RSK_DATE_CREAT = DATEADD(MI, @timeDifferece, RSK_DATE_CREAT) WHERE RSK_DATE_CREAT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_RECORD_HIST', 'RSK_EXTENSION');
		if @ex > 0
		begin
			UPDATE RSK_RECORD_HIST SET RSK_EXTENSION = DATEADD(MI, @timeDifferece, RSK_EXTENSION) WHERE RSK_EXTENSION IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_RECORD_HIST', 'PROCESS_DATE_WP');
		if @ex > 0
		begin
			UPDATE RSK_RECORD_HIST SET PROCESS_DATE_WP = DATEADD(MI, @timeDifferece, PROCESS_DATE_WP) WHERE PROCESS_DATE_WP IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_RECORD_HIST', 'DUE_DATE');
		if @ex > 0
		begin
			UPDATE RSK_RECORD_HIST SET DUE_DATE = DATEADD(MI, @timeDifferece, DUE_DATE) WHERE DUE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_RECORD_HIST', 'PROCESS_DATE_APPR');
		if @ex > 0
		begin
			UPDATE RSK_RECORD_HIST SET PROCESS_DATE_APPR = DATEADD(MI, @timeDifferece, PROCESS_DATE_APPR) WHERE PROCESS_DATE_APPR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_RECORD_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RSK_RECORD_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_RECORD_HIST', 'PROCESS_DATE_WCL');
		if @ex > 0
		begin
			UPDATE RSK_RECORD_HIST SET PROCESS_DATE_WCL = DATEADD(MI, @timeDifferece, PROCESS_DATE_WCL) WHERE PROCESS_DATE_WCL IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_RECORD_HIST', 'PROCESS_DATE_CLS');
		if @ex > 0
		begin
			UPDATE RSK_RECORD_HIST SET PROCESS_DATE_CLS = DATEADD(MI, @timeDifferece, PROCESS_DATE_CLS) WHERE PROCESS_DATE_CLS IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_RECORD_HIST', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE RSK_RECORD_HIST SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_TASK_PLAN', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RSK_TASK_PLAN SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_SUBSCRIPTION_RELATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RSK_SUBSCRIPTION_RELATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_TASK_PLAN', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE RSK_TASK_PLAN SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_TASK_PLAN', 'DATE_ACTION_DUE');
		if @ex > 0
		begin
			UPDATE RSK_TASK_PLAN SET DATE_ACTION_DUE = DATEADD(MI, @timeDifferece, DATE_ACTION_DUE) WHERE DATE_ACTION_DUE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_TASK_PLAN', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE RSK_TASK_PLAN SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_TASK_PLAN', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE RSK_TASK_PLAN SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_TASK_PLAN', 'LAST_ESC_DATE');
		if @ex > 0
		begin
			UPDATE RSK_TASK_PLAN SET LAST_ESC_DATE = DATEADD(MI, @timeDifferece, LAST_ESC_DATE) WHERE LAST_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE RSK_TASK_PLAN_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE RSK_TASK_PLAN_HIST SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'DATE_ACTION_DUE');
		if @ex > 0
		begin
			UPDATE RSK_TASK_PLAN_HIST SET DATE_ACTION_DUE = DATEADD(MI, @timeDifferece, DATE_ACTION_DUE) WHERE DATE_ACTION_DUE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE RSK_TASK_PLAN_HIST SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'LAST_ESC_DATE');
		if @ex > 0
		begin
			UPDATE RSK_TASK_PLAN_HIST SET LAST_ESC_DATE = DATEADD(MI, @timeDifferece, LAST_ESC_DATE) WHERE LAST_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_TASK_PLAN_HIST', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE RSK_TASK_PLAN_HIST SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_TYPE_CA_TYPE_REL', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE RSK_TYPE_CA_TYPE_REL SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_TYPE', 'REV_DATE');
		if @ex > 0
		begin
			UPDATE RSK_TYPE SET REV_DATE = DATEADD(MI, @timeDifferece, REV_DATE) WHERE REV_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_TYPE_HIST', 'REV_DATE');
		if @ex > 0
		begin
			UPDATE RSK_TYPE_HIST SET REV_DATE = DATEADD(MI, @timeDifferece, REV_DATE) WHERE REV_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('RSK_TYPE_RPT_TYPE_REL', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE RSK_TYPE_RPT_TYPE_REL SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SERVICE_REG', 'CREATED');
		if @ex > 0
		begin
			UPDATE SERVICE_REG SET CREATED = DATEADD(MI, @timeDifferece, CREATED) WHERE CREATED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SERVICE_REG', 'UPDATED');
		if @ex > 0
		begin
			UPDATE SERVICE_REG SET UPDATED = DATEADD(MI, @timeDifferece, UPDATED) WHERE UPDATED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SFE_BATCH_RECORDS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SFE_BATCH_RECORDS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SFE_BATCH_RECORDS_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SFE_BATCH_RECORDS_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SFE_CLOCK', 'CLOCK_IN_OUT_TIME');
		if @ex > 0
		begin
			UPDATE SFE_CLOCK SET CLOCK_IN_OUT_TIME = DATEADD(MI, @timeDifferece, CLOCK_IN_OUT_TIME) WHERE CLOCK_IN_OUT_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SFE_BATCH_TO_SERIAL_NUMS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SFE_BATCH_TO_SERIAL_NUMS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SFE_MACHINE_DEFAULTS_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SFE_MACHINE_DEFAULTS_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SFE_MACHINE_DEFAULTS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SFE_MACHINE_DEFAULTS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SFE_PRIORITY', 'DATE_ADDED');
		if @ex > 0
		begin
			UPDATE SFE_PRIORITY SET DATE_ADDED = DATEADD(MI, @timeDifferece, DATE_ADDED) WHERE DATE_ADDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SFE_PRIORITY', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SFE_PRIORITY SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SFE_USER_DEFAULTS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SFE_USER_DEFAULTS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SFE_USER_DEFAULTS_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SFE_USER_DEFAULTS_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SFE_WITNESS_TRANS', 'DATE_WITNESSED');
		if @ex > 0
		begin
			UPDATE SFE_WITNESS_TRANS SET DATE_WITNESSED = DATEADD(MI, @timeDifferece, DATE_WITNESSED) WHERE DATE_WITNESSED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SFE_WORK_ORDER_GROUPS', 'START_DATE_TIME');
		if @ex > 0
		begin
			UPDATE SFE_WORK_ORDER_GROUPS SET START_DATE_TIME = DATEADD(MI, @timeDifferece, START_DATE_TIME) WHERE START_DATE_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SFE_WORK_ORDER_GROUPS', 'STOP_DATE_TIME');
		if @ex > 0
		begin
			UPDATE SFE_WORK_ORDER_GROUPS SET STOP_DATE_TIME = DATEADD(MI, @timeDifferece, STOP_DATE_TIME) WHERE STOP_DATE_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SFE_WORK_ORDER_GROUPS_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SFE_WORK_ORDER_GROUPS_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SFE_WORK_ORDER_GROUPS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SFE_WORK_ORDER_GROUPS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SFE_WORK_ORDER_GROUPS_HIST', 'START_DATE_TIME');
		if @ex > 0
		begin
			UPDATE SFE_WORK_ORDER_GROUPS_HIST SET START_DATE_TIME = DATEADD(MI, @timeDifferece, START_DATE_TIME) WHERE START_DATE_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SFE_WORK_ORDER_GROUPS_HIST', 'STOP_DATE_TIME');
		if @ex > 0
		begin
			UPDATE SFE_WORK_ORDER_GROUPS_HIST SET STOP_DATE_TIME = DATEADD(MI, @timeDifferece, STOP_DATE_TIME) WHERE STOP_DATE_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_ATTACH_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SN_ATTACH_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_ASSET_CUSTOM_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SN_ASSET_CUSTOM_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_BOM_LOWER', 'LL_EFFECT_START_DATE');
		if @ex > 0
		begin
			UPDATE SN_BOM_LOWER SET LL_EFFECT_START_DATE = DATEADD(MI, @timeDifferece, LL_EFFECT_START_DATE) WHERE LL_EFFECT_START_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_BOM_UPPER', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SN_BOM_UPPER SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_BOM_LOWER', 'LL_COMPONENT_RELEASE_DATE');
		if @ex > 0
		begin
			UPDATE SN_BOM_LOWER SET LL_COMPONENT_RELEASE_DATE = DATEADD(MI, @timeDifferece, LL_COMPONENT_RELEASE_DATE) WHERE LL_COMPONENT_RELEASE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_BOM_UPPER', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE SN_BOM_UPPER SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_CUST_DATA_CALC_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SN_CUST_DATA_CALC_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_CUSTOM_DATA', 'DATE_VALUE');
		if @ex > 0
		begin
			UPDATE SN_CUSTOM_DATA SET DATE_VALUE = DATEADD(MI, @timeDifferece, DATE_VALUE) WHERE DATE_VALUE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_CUSTOM_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SN_CUSTOM_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_CUSTOM_DATA', 'START_TIME');
		if @ex > 0
		begin
			UPDATE SN_CUSTOM_DATA SET START_TIME = DATEADD(MI, @timeDifferece, START_TIME) WHERE START_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_CUSTOM_DATA', 'END_TIME');
		if @ex > 0
		begin
			UPDATE SN_CUSTOM_DATA SET END_TIME = DATEADD(MI, @timeDifferece, END_TIME) WHERE END_TIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_HRS_TEMPLATE', 'SCHED_DATE');
		if @ex > 0
		begin
			UPDATE SN_HRS_TEMPLATE SET SCHED_DATE = DATEADD(MI, @timeDifferece, SCHED_DATE) WHERE SCHED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_LOWER_LEVEL', 'LL_EFFECT_START_DATE');
		if @ex > 0
		begin
			UPDATE SN_LOWER_LEVEL SET LL_EFFECT_START_DATE = DATEADD(MI, @timeDifferece, LL_EFFECT_START_DATE) WHERE LL_EFFECT_START_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_LOWER_LEVEL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SN_LOWER_LEVEL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_SCHEDULE', 'SCHED_DATE');
		if @ex > 0
		begin
			UPDATE SN_SCHEDULE SET SCHED_DATE = DATEADD(MI, @timeDifferece, SCHED_DATE) WHERE SCHED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_SETUP', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE SN_SETUP SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_SKILLS_TO_EMP', 'DATE_SKILL_OBTAINED');
		if @ex > 0
		begin
			UPDATE SN_SKILLS_TO_EMP SET DATE_SKILL_OBTAINED = DATEADD(MI, @timeDifferece, DATE_SKILL_OBTAINED) WHERE DATE_SKILL_OBTAINED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_SKILLS_TO_EMP', 'DATE_SKILL_EXPIRES');
		if @ex > 0
		begin
			UPDATE SN_SKILLS_TO_EMP SET DATE_SKILL_EXPIRES = DATEADD(MI, @timeDifferece, DATE_SKILL_EXPIRES) WHERE DATE_SKILL_EXPIRES IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_SKILLS_TO_EMP', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE SN_SKILLS_TO_EMP SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_SKILLS_TO_EMP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SN_SKILLS_TO_EMP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_SKILLS_TO_EMP_HIST', 'DATE_SKILL_OBTAINED');
		if @ex > 0
		begin
			UPDATE SN_SKILLS_TO_EMP_HIST SET DATE_SKILL_OBTAINED = DATEADD(MI, @timeDifferece, DATE_SKILL_OBTAINED) WHERE DATE_SKILL_OBTAINED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_SKILLS_TO_EMP_HIST', 'DATE_SKILL_EXPIRES');
		if @ex > 0
		begin
			UPDATE SN_SKILLS_TO_EMP_HIST SET DATE_SKILL_EXPIRES = DATEADD(MI, @timeDifferece, DATE_SKILL_EXPIRES) WHERE DATE_SKILL_EXPIRES IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_SKILLS_TO_EMP_HIST', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE SN_SKILLS_TO_EMP_HIST SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_SKILLS_TO_EMP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SN_SKILLS_TO_EMP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_SPEC_INST_REVIEW_HIST', 'DATE_ACKNOWLEDGED');
		if @ex > 0
		begin
			UPDATE SN_SPEC_INST_REVIEW_HIST SET DATE_ACKNOWLEDGED = DATEADD(MI, @timeDifferece, DATE_ACKNOWLEDGED) WHERE DATE_ACKNOWLEDGED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_SPEC_INSTRUCTIONS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SN_SPEC_INSTRUCTIONS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_BOM_LOWER', 'LL_EFFECT_END_DATE');
		if @ex > 0
		begin
			UPDATE SN_BOM_LOWER SET LL_EFFECT_END_DATE = DATEADD(MI, @timeDifferece, LL_EFFECT_END_DATE) WHERE LL_EFFECT_END_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_TRANS_CURR', 'OPDATETIME');
		if @ex > 0
		begin
			UPDATE SN_TRANS_CURR SET OPDATETIME = DATEADD(MI, @timeDifferece, OPDATETIME) WHERE OPDATETIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_TRANS_CURR', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SN_TRANS_CURR SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_TRANS_CURR_AUDIT', 'OPDATETIME');
		if @ex > 0
		begin
			UPDATE SN_TRANS_CURR_AUDIT SET OPDATETIME = DATEADD(MI, @timeDifferece, OPDATETIME) WHERE OPDATETIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_TRANS_CURR_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SN_TRANS_CURR_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_TRANS_CURR', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE SN_TRANS_CURR SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_TRANS_HIST', 'OPDATETIME');
		if @ex > 0
		begin
			UPDATE SN_TRANS_HIST SET OPDATETIME = DATEADD(MI, @timeDifferece, OPDATETIME) WHERE OPDATETIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_LOWER_LEVEL_EXT', 'SHELF_LIFE_EXPIRATION');
		if @ex > 0
		begin
			UPDATE SN_LOWER_LEVEL_EXT SET SHELF_LIFE_EXPIRATION = DATEADD(MI, @timeDifferece, SHELF_LIFE_EXPIRATION) WHERE SHELF_LIFE_EXPIRATION IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_LOWER_LEVEL_EXT', 'SHELF_LIFE_WIP_EXPIRATION');
		if @ex > 0
		begin
			UPDATE SN_LOWER_LEVEL_EXT SET SHELF_LIFE_WIP_EXPIRATION = DATEADD(MI, @timeDifferece, SHELF_LIFE_WIP_EXPIRATION) WHERE SHELF_LIFE_WIP_EXPIRATION IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_TRANS_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SN_TRANS_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_TRANS_CURR_AUDIT', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE SN_TRANS_CURR_AUDIT SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_TRANS_HIST_AUDIT', 'OPDATETIME');
		if @ex > 0
		begin
			UPDATE SN_TRANS_HIST_AUDIT SET OPDATETIME = DATEADD(MI, @timeDifferece, OPDATETIME) WHERE OPDATETIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_TRANS_HIST_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SN_TRANS_HIST_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_TRANS_HIST', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE SN_TRANS_HIST SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_TRANS_HIST_PART_MOD', 'DATE_APPLIED');
		if @ex > 0
		begin
			UPDATE SN_TRANS_HIST_PART_MOD SET DATE_APPLIED = DATEADD(MI, @timeDifferece, DATE_APPLIED) WHERE DATE_APPLIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_TRANS_HIST_PART_MOD', 'DATE_REMOVED');
		if @ex > 0
		begin
			UPDATE SN_TRANS_HIST_PART_MOD SET DATE_REMOVED = DATEADD(MI, @timeDifferece, DATE_REMOVED) WHERE DATE_REMOVED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_TRANS_MATERIAL', 'OPDATETIME');
		if @ex > 0
		begin
			UPDATE SN_TRANS_MATERIAL SET OPDATETIME = DATEADD(MI, @timeDifferece, OPDATETIME) WHERE OPDATETIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_TRANS_HIST_AUDIT', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE SN_TRANS_HIST_AUDIT SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_UPPER_LEVEL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SN_UPPER_LEVEL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_UPPER_LEVEL', 'DATE_CONFIRMED');
		if @ex > 0
		begin
			UPDATE SN_UPPER_LEVEL SET DATE_CONFIRMED = DATEADD(MI, @timeDifferece, DATE_CONFIRMED) WHERE DATE_CONFIRMED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_UPPER_LEVEL', 'CONFIG_EFF_DATE');
		if @ex > 0
		begin
			UPDATE SN_UPPER_LEVEL SET CONFIG_EFF_DATE = DATEADD(MI, @timeDifferece, CONFIG_EFF_DATE) WHERE CONFIG_EFF_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_WO_STAT', 'OPERATION_DUE_DATE');
		if @ex > 0
		begin
			UPDATE SN_WO_STAT SET OPERATION_DUE_DATE = DATEADD(MI, @timeDifferece, OPERATION_DUE_DATE) WHERE OPERATION_DUE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_WAVE_PARAM', 'REVDATE');
		if @ex > 0
		begin
			UPDATE SN_WAVE_PARAM SET REVDATE = DATEADD(MI, @timeDifferece, REVDATE) WHERE REVDATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPC_COMM_CRIT', 'CRIT_DATE');
		if @ex > 0
		begin
			UPDATE SPC_COMM_CRIT SET CRIT_DATE = DATEADD(MI, @timeDifferece, CRIT_DATE) WHERE CRIT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPC_COMM_CRIT_HIST', 'CRIT_DATE');
		if @ex > 0
		begin
			UPDATE SPC_COMM_CRIT_HIST SET CRIT_DATE = DATEADD(MI, @timeDifferece, CRIT_DATE) WHERE CRIT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPC_CRITERIA', 'CRIT_DATE');
		if @ex > 0
		begin
			UPDATE SPC_CRITERIA SET CRIT_DATE = DATEADD(MI, @timeDifferece, CRIT_DATE) WHERE CRIT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPC_CRITERIA_HIST', 'CRIT_DATE');
		if @ex > 0
		begin
			UPDATE SPC_CRITERIA_HIST SET CRIT_DATE = DATEADD(MI, @timeDifferece, CRIT_DATE) WHERE CRIT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPC_MACHINES', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE SPC_MACHINES SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPC_NUM_RESULT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SPC_NUM_RESULT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPC_SESSION', 'SESSION_DATE');
		if @ex > 0
		begin
			UPDATE SPC_SESSION SET SESSION_DATE = DATEADD(MI, @timeDifferece, SESSION_DATE) WHERE SESSION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_LOWER_LEVEL', 'DATE_QA_CONFIRMED');
		if @ex > 0
		begin
			UPDATE SN_LOWER_LEVEL SET DATE_QA_CONFIRMED = DATEADD(MI, @timeDifferece, DATE_QA_CONFIRMED) WHERE DATE_QA_CONFIRMED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPC_SETUP', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE SPC_SETUP SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_LOWER_LEVEL', 'LL_EFFECT_END_DATE');
		if @ex > 0
		begin
			UPDATE SN_LOWER_LEVEL SET LL_EFFECT_END_DATE = DATEADD(MI, @timeDifferece, LL_EFFECT_END_DATE) WHERE LL_EFFECT_END_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPC_WECO_SETUP', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE SPC_WECO_SETUP SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_AGING', 'ACTION_DATE');
		if @ex > 0
		begin
			UPDATE SPR_AGING SET ACTION_DATE = DATEADD(MI, @timeDifferece, ACTION_DATE) WHERE ACTION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_AGING', 'PREV_ACTION_DATE');
		if @ex > 0
		begin
			UPDATE SPR_AGING SET PREV_ACTION_DATE = DATEADD(MI, @timeDifferece, PREV_ACTION_DATE) WHERE PREV_ACTION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_ANALYSIS_HIST', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE SPR_ANALYSIS_HIST SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_APPR', 'DATETIME_APPR');
		if @ex > 0
		begin
			UPDATE SPR_APPR SET DATETIME_APPR = DATEADD(MI, @timeDifferece, DATETIME_APPR) WHERE DATETIME_APPR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION', 'DATE_CREATED');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION SET DATE_CREATED = DATEADD(MI, @timeDifferece, DATE_CREATED) WHERE DATE_CREATED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_ATTACH_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SPR_ATTACH_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION', 'DATE_IDENTIFIED');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION SET DATE_IDENTIFIED = DATEADD(MI, @timeDifferece, DATE_IDENTIFIED) WHERE DATE_IDENTIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION', 'DATE_ACTION_DUE');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION SET DATE_ACTION_DUE = DATEADD(MI, @timeDifferece, DATE_ACTION_DUE) WHERE DATE_ACTION_DUE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SN_LOWER_LEVEL', 'LL_COMPONENT_RELEASE_DATE');
		if @ex > 0
		begin
			UPDATE SN_LOWER_LEVEL SET LL_COMPONENT_RELEASE_DATE = DATEADD(MI, @timeDifferece, LL_COMPONENT_RELEASE_DATE) WHERE LL_COMPONENT_RELEASE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_ANALYSIS', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE SPR_ANALYSIS SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION', 'PROCESS_DATE_PROB');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION SET PROCESS_DATE_PROB = DATEADD(MI, @timeDifferece, PROCESS_DATE_PROB) WHERE PROCESS_DATE_PROB IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION', 'PROCESS_DATE_WAR');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION SET PROCESS_DATE_WAR = DATEADD(MI, @timeDifferece, PROCESS_DATE_WAR) WHERE PROCESS_DATE_WAR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION', 'PROCESS_DATE_APPR');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION SET PROCESS_DATE_APPR = DATEADD(MI, @timeDifferece, PROCESS_DATE_APPR) WHERE PROCESS_DATE_APPR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION', 'PROCESS_DATE_PROG');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION SET PROCESS_DATE_PROG = DATEADD(MI, @timeDifferece, PROCESS_DATE_PROG) WHERE PROCESS_DATE_PROG IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION', 'PROCESS_DATE_REL');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION SET PROCESS_DATE_REL = DATEADD(MI, @timeDifferece, PROCESS_DATE_REL) WHERE PROCESS_DATE_REL IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION_HIST', 'DATE_CREATED');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION_HIST SET DATE_CREATED = DATEADD(MI, @timeDifferece, DATE_CREATED) WHERE DATE_CREATED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION_HIST', 'DATE_IDENTIFIED');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION_HIST SET DATE_IDENTIFIED = DATEADD(MI, @timeDifferece, DATE_IDENTIFIED) WHERE DATE_IDENTIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION_HIST', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION_HIST SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION_HIST', 'DATE_ACTION_DUE');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION_HIST SET DATE_ACTION_DUE = DATEADD(MI, @timeDifferece, DATE_ACTION_DUE) WHERE DATE_ACTION_DUE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION', 'PROCESS_DATE_TEST');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION SET PROCESS_DATE_TEST = DATEADD(MI, @timeDifferece, PROCESS_DATE_TEST) WHERE PROCESS_DATE_TEST IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION_HIST', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION_HIST SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION_HIST', 'PROCESS_DATE_PROB');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION_HIST SET PROCESS_DATE_PROB = DATEADD(MI, @timeDifferece, PROCESS_DATE_PROB) WHERE PROCESS_DATE_PROB IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION_HIST', 'PROCESS_DATE_WAR');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION_HIST SET PROCESS_DATE_WAR = DATEADD(MI, @timeDifferece, PROCESS_DATE_WAR) WHERE PROCESS_DATE_WAR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION_HIST', 'PROCESS_DATE_APPR');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION_HIST SET PROCESS_DATE_APPR = DATEADD(MI, @timeDifferece, PROCESS_DATE_APPR) WHERE PROCESS_DATE_APPR IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION_HIST', 'PROCESS_DATE_PROG');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION_HIST SET PROCESS_DATE_PROG = DATEADD(MI, @timeDifferece, PROCESS_DATE_PROG) WHERE PROCESS_DATE_PROG IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION_HIST', 'PROCESS_DATE_TEST');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION_HIST SET PROCESS_DATE_TEST = DATEADD(MI, @timeDifferece, PROCESS_DATE_TEST) WHERE PROCESS_DATE_TEST IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_IDENTIFICATION_HIST', 'PROCESS_DATE_REL');
		if @ex > 0
		begin
			UPDATE SPR_IDENTIFICATION_HIST SET PROCESS_DATE_REL = DATEADD(MI, @timeDifferece, PROCESS_DATE_REL) WHERE PROCESS_DATE_REL IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_PROBLEM_HIST', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE SPR_PROBLEM_HIST SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_PROGRAMMING', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE SPR_PROGRAMMING SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_PROBLEM', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE SPR_PROBLEM SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_RELEASE', 'RELEASE_SCHED_DATE');
		if @ex > 0
		begin
			UPDATE SPR_RELEASE SET RELEASE_SCHED_DATE = DATEADD(MI, @timeDifferece, RELEASE_SCHED_DATE) WHERE RELEASE_SCHED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_PROGRAMMING_HIST', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE SPR_PROGRAMMING_HIST SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_RELEASE', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE SPR_RELEASE SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_RELEASE_HIST', 'RELEASE_SCHED_DATE');
		if @ex > 0
		begin
			UPDATE SPR_RELEASE_HIST SET RELEASE_SCHED_DATE = DATEADD(MI, @timeDifferece, RELEASE_SCHED_DATE) WHERE RELEASE_SCHED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_RELEASE_HIST', 'RELEASED_DATE');
		if @ex > 0
		begin
			UPDATE SPR_RELEASE_HIST SET RELEASED_DATE = DATEADD(MI, @timeDifferece, RELEASED_DATE) WHERE RELEASED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_RELEASE_HIST', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE SPR_RELEASE_HIST SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_RELEASE', 'RELEASED_DATE');
		if @ex > 0
		begin
			UPDATE SPR_RELEASE SET RELEASED_DATE = DATEADD(MI, @timeDifferece, RELEASED_DATE) WHERE RELEASED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_TASK_PLAN', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SPR_TASK_PLAN SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_TASK_PLAN', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE SPR_TASK_PLAN SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_TASK_PLAN_HIST', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE SPR_TASK_PLAN_HIST SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_TASK_PLAN', 'DATE_INSPECTED');
		if @ex > 0
		begin
			UPDATE SPR_TASK_PLAN SET DATE_INSPECTED = DATEADD(MI, @timeDifferece, DATE_INSPECTED) WHERE DATE_INSPECTED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_TASK_PLAN_HIST', 'DATE_INSPECTED');
		if @ex > 0
		begin
			UPDATE SPR_TASK_PLAN_HIST SET DATE_INSPECTED = DATEADD(MI, @timeDifferece, DATE_INSPECTED) WHERE DATE_INSPECTED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_TEST_RESULTS', 'VERIFIED_DATE');
		if @ex > 0
		begin
			UPDATE SPR_TEST_RESULTS SET VERIFIED_DATE = DATEADD(MI, @timeDifferece, VERIFIED_DATE) WHERE VERIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_TASK_PLAN_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SPR_TASK_PLAN_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_TEST_RESULTS', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE SPR_TEST_RESULTS SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_TEST_RESULTS_HIST', 'VERIFIED_DATE');
		if @ex > 0
		begin
			UPDATE SPR_TEST_RESULTS_HIST SET VERIFIED_DATE = DATEADD(MI, @timeDifferece, VERIFIED_DATE) WHERE VERIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_TYPE', 'REV_DATE');
		if @ex > 0
		begin
			UPDATE SPR_TYPE SET REV_DATE = DATEADD(MI, @timeDifferece, REV_DATE) WHERE REV_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_TEST_RESULTS_HIST', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE SPR_TEST_RESULTS_HIST SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SPR_TYPE_HIST', 'REV_DATE');
		if @ex > 0
		begin
			UPDATE SPR_TYPE_HIST SET REV_DATE = DATEADD(MI, @timeDifferece, REV_DATE) WHERE REV_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SQL_UPDATE', 'STARTED');
		if @ex > 0
		begin
			UPDATE SQL_UPDATE SET STARTED = DATEADD(MI, @timeDifferece, STARTED) WHERE STARTED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_COMMODITY_STATUS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SR_COMMODITY_STATUS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_ATTACH_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SR_ATTACH_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SQL_UPDATE', 'COMPLETED');
		if @ex > 0
		begin
			UPDATE SQL_UPDATE SET COMPLETED = DATEADD(MI, @timeDifferece, COMPLETED) WHERE COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_COMMODITY_STATUS', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE SR_COMMODITY_STATUS SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_COMMODITY_STATUS_AUDIT', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE SR_COMMODITY_STATUS_AUDIT SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_COMMODITY_STATUS_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SR_COMMODITY_STATUS_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_CUSTOM_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SR_CUSTOM_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_LETTER_DISTRIBUTION', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE SR_LETTER_DISTRIBUTION SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_P_CODES_HIST', 'ADD_DATE');
		if @ex > 0
		begin
			UPDATE SR_P_CODES_HIST SET ADD_DATE = DATEADD(MI, @timeDifferece, ADD_DATE) WHERE ADD_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_PART_NUMBER_STATUS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SR_PART_NUMBER_STATUS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_PART_NUMBER_STATUS', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE SR_PART_NUMBER_STATUS SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_P_CODES', 'ADD_DATE');
		if @ex > 0
		begin
			UPDATE SR_P_CODES SET ADD_DATE = DATEADD(MI, @timeDifferece, ADD_DATE) WHERE ADD_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_P_CODE_STATUS', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE SR_P_CODE_STATUS SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_PART_NUMBER_STATUS_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE SR_PART_NUMBER_STATUS_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_PN_CERT', 'CHANGE_DATE');
		if @ex > 0
		begin
			UPDATE SR_PN_CERT SET CHANGE_DATE = DATEADD(MI, @timeDifferece, CHANGE_DATE) WHERE CHANGE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_PART_NUMBER_STATUS_AUDIT', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE SR_PART_NUMBER_STATUS_AUDIT SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_PN_CERT_AUDIT', 'CHANGE_DATE');
		if @ex > 0
		begin
			UPDATE SR_PN_CERT_AUDIT SET CHANGE_DATE = DATEADD(MI, @timeDifferece, CHANGE_DATE) WHERE CHANGE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_QIC_CODES', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE SR_QIC_CODES SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_QIC_RANKS', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE SR_QIC_RANKS SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_RECEIVER', 'DATE_ORG_PROMISED');
		if @ex > 0
		begin
			UPDATE SR_RECEIVER SET DATE_ORG_PROMISED = DATEADD(MI, @timeDifferece, DATE_ORG_PROMISED) WHERE DATE_ORG_PROMISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_RECEIVER', 'SCHEDULE_DATE');
		if @ex > 0
		begin
			UPDATE SR_RECEIVER SET SCHEDULE_DATE = DATEADD(MI, @timeDifferece, SCHEDULE_DATE) WHERE SCHEDULE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_QIC_RANKS_AUDIT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE SR_QIC_RANKS_AUDIT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_SETUP', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE SR_SETUP SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_STAT_CHANGE', 'C_DATETIME');
		if @ex > 0
		begin
			UPDATE SR_STAT_CHANGE SET C_DATETIME = DATEADD(MI, @timeDifferece, C_DATETIME) WHERE C_DATETIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_SETUP_HIST', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE SR_SETUP_HIST SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_STAT_CHANGE_HIST', 'C_DATETIME');
		if @ex > 0
		begin
			UPDATE SR_STAT_CHANGE_HIST SET C_DATETIME = DATEADD(MI, @timeDifferece, C_DATETIME) WHERE C_DATETIME IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_VALID_STATUS', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE SR_VALID_STATUS SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_VALID_STATUS', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE SR_VALID_STATUS SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_VENDOR_LETTER', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE SR_VENDOR_LETTER SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_ALT_ITEM', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_ALT_ITEM SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('SR_VENDOR_TYPE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE SR_VENDOR_TYPE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_ASL', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_ASL SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_ALT_ITEM', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_ALT_ITEM SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_ASL', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_ASL SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_ASL_STATUS', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_ASL_STATUS SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_BOM_UPPER', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_BOM_UPPER SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_ASL_STATUS', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_ASL_STATUS SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_BOM_LOWER', 'LL_EFFECT_START_DATE');
		if @ex > 0
		begin
			UPDATE STG_BOM_LOWER SET LL_EFFECT_START_DATE = DATEADD(MI, @timeDifferece, LL_EFFECT_START_DATE) WHERE LL_EFFECT_START_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_BOM_LOWER', 'LL_COMPONENT_RELEASE_DATE');
		if @ex > 0
		begin
			UPDATE STG_BOM_LOWER SET LL_COMPONENT_RELEASE_DATE = DATEADD(MI, @timeDifferece, LL_COMPONENT_RELEASE_DATE) WHERE LL_COMPONENT_RELEASE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_CLAUSE_CODE', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_CLAUSE_CODE SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_CLAUSE_CODE', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_CLAUSE_CODE SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_COMM_CODE', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_COMM_CODE SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_CUSTOMER', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_CUSTOMER SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_COMM_CODE', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_COMM_CODE SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_DEPARTMENT', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_DEPARTMENT SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_DEPARTMENT', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_DEPARTMENT SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_BOM_UPPER', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_BOM_UPPER SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_GAGE_MASTER', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE STG_GAGE_MASTER SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_CUSTOMER', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_CUSTOMER SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_GAGE_MASTER', 'STATUS_CODE_DATE');
		if @ex > 0
		begin
			UPDATE STG_GAGE_MASTER SET STATUS_CODE_DATE = DATEADD(MI, @timeDifferece, STATUS_CODE_DATE) WHERE STATUS_CODE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_GT_CAL_RECORD', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE STG_GT_CAL_RECORD SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_BOM_LOWER', 'LL_EFFECT_END_DATE');
		if @ex > 0
		begin
			UPDATE STG_BOM_LOWER SET LL_EFFECT_END_DATE = DATEADD(MI, @timeDifferece, LL_EFFECT_END_DATE) WHERE LL_EFFECT_END_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_GAGE_MASTER', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_GAGE_MASTER SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_GT_CAL_RECORD', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_GT_CAL_RECORD SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_GT_CAL_RESULT', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE STG_GT_CAL_RESULT SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_GT_TST_STATION', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_GT_TST_STATION SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_INV_TRANSACTIONS', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_INV_TRANSACTIONS SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_ITEM_MASTER', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_ITEM_MASTER SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_LOCATION_CODES', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_LOCATION_CODES SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_ITEM_MASTER', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_ITEM_MASTER SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_LOT_TRANSACTIONS', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_LOT_TRANSACTIONS SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_LOT_TRANSACTIONS', 'EXPIRATION_DATE');
		if @ex > 0
		begin
			UPDATE STG_LOT_TRANSACTIONS SET EXPIRATION_DATE = DATEADD(MI, @timeDifferece, EXPIRATION_DATE) WHERE EXPIRATION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_NC_HEADER', 'NC_DATE_CREAT');
		if @ex > 0
		begin
			UPDATE STG_NC_HEADER SET NC_DATE_CREAT = DATEADD(MI, @timeDifferece, NC_DATE_CREAT) WHERE NC_DATE_CREAT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_OPERATION', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_OPERATION SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_NC_HEADER', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_NC_HEADER SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_PERSONNEL', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_PERSONNEL SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_PO_DISTRIBUTIONS', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_PO_DISTRIBUTIONS SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_PO_DISTRIBUTIONS', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_PO_DISTRIBUTIONS SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_OPERATION', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_OPERATION SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_PO_LINE_ITEM', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_PO_LINE_ITEM SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_PO_LINE_ITEM_CLAUSE', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_PO_LINE_ITEM_CLAUSE SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_PO_LINE_ITEM', 'DATE_MRP_NEEDED');
		if @ex > 0
		begin
			UPDATE STG_PO_LINE_ITEM SET DATE_MRP_NEEDED = DATEADD(MI, @timeDifferece, DATE_MRP_NEEDED) WHERE DATE_MRP_NEEDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_PO_LINE_ITEM', 'DATE_ORG_PROMISED');
		if @ex > 0
		begin
			UPDATE STG_PO_LINE_ITEM SET DATE_ORG_PROMISED = DATEADD(MI, @timeDifferece, DATE_ORG_PROMISED) WHERE DATE_ORG_PROMISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_PO_LINE_ITEM_CLAUSE', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_PO_LINE_ITEM_CLAUSE SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_PO_LINE_ITEM', 'PROCESS_DATE');
		if @ex > 0
		begin
			UPDATE STG_PO_LINE_ITEM SET PROCESS_DATE = DATEADD(MI, @timeDifferece, PROCESS_DATE) WHERE PROCESS_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_PO_LINE_ITEM', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_PO_LINE_ITEM SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_PROJECT', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_PROJECT SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_PO_LINE_ITEM', 'SCHEDULE_DATE');
		if @ex > 0
		begin
			UPDATE STG_PO_LINE_ITEM SET SCHEDULE_DATE = DATEADD(MI, @timeDifferece, SCHEDULE_DATE) WHERE SCHEDULE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_PROJECT', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_PROJECT SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_RECEIVER', 'DATE_REC');
		if @ex > 0
		begin
			UPDATE STG_RECEIVER SET DATE_REC = DATEADD(MI, @timeDifferece, DATE_REC) WHERE DATE_REC IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_RECEIVER', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_RECEIVER SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_RECEIVER_DATES', 'SCHEDULE_DATE');
		if @ex > 0
		begin
			UPDATE STG_RECEIVER_DATES SET SCHEDULE_DATE = DATEADD(MI, @timeDifferece, SCHEDULE_DATE) WHERE SCHEDULE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_RECEIVER', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_RECEIVER SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_RECEIVER_DATES', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_RECEIVER_DATES SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_REPAIR_ORDER', 'DATE_CLOSED');
		if @ex > 0
		begin
			UPDATE STG_REPAIR_ORDER SET DATE_CLOSED = DATEADD(MI, @timeDifferece, DATE_CLOSED) WHERE DATE_CLOSED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_RECEIVER_STOCK', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_RECEIVER_STOCK SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_REPAIR_ORDER', 'DATE_CREATED');
		if @ex > 0
		begin
			UPDATE STG_REPAIR_ORDER SET DATE_CREATED = DATEADD(MI, @timeDifferece, DATE_CREATED) WHERE DATE_CREATED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_REPAIR_ORDER', 'PROMISE_DATE');
		if @ex > 0
		begin
			UPDATE STG_REPAIR_ORDER SET PROMISE_DATE = DATEADD(MI, @timeDifferece, PROMISE_DATE) WHERE PROMISE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_REPAIR_ORDER', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_REPAIR_ORDER SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_REPAIR_ORDER', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_REPAIR_ORDER SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_RECEIVER_DATES', 'DATE_ORG_PROMISED');
		if @ex > 0
		begin
			UPDATE STG_RECEIVER_DATES SET DATE_ORG_PROMISED = DATEADD(MI, @timeDifferece, DATE_ORG_PROMISED) WHERE DATE_ORG_PROMISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_ROUTE_CODE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE STG_ROUTE_CODE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_ROUTE_CODE', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_ROUTE_CODE SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_SN_CONFIG', 'LL_COMPONENT_RELEASE_DATE');
		if @ex > 0
		begin
			UPDATE STG_SN_CONFIG SET LL_COMPONENT_RELEASE_DATE = DATEADD(MI, @timeDifferece, LL_COMPONENT_RELEASE_DATE) WHERE LL_COMPONENT_RELEASE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_SN_CONFIG', 'LL_EFFECT_END_DATE');
		if @ex > 0
		begin
			UPDATE STG_SN_CONFIG SET LL_EFFECT_END_DATE = DATEADD(MI, @timeDifferece, LL_EFFECT_END_DATE) WHERE LL_EFFECT_END_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_ROUTE_CODE', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_ROUTE_CODE SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_SN_CONFIG', 'LL_EFFECT_START_DATE');
		if @ex > 0
		begin
			UPDATE STG_SN_CONFIG SET LL_EFFECT_START_DATE = DATEADD(MI, @timeDifferece, LL_EFFECT_START_DATE) WHERE LL_EFFECT_START_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_SN_CONFIG', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_SN_CONFIG SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_SN_CONFIG', 'CONFIG_EFF_DATE');
		if @ex > 0
		begin
			UPDATE STG_SN_CONFIG SET CONFIG_EFF_DATE = DATEADD(MI, @timeDifferece, CONFIG_EFF_DATE) WHERE CONFIG_EFF_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_SN_CONFIG', 'LL_SHELF_LIFE_EXPIRATION');
		if @ex > 0
		begin
			UPDATE STG_SN_CONFIG SET LL_SHELF_LIFE_EXPIRATION = DATEADD(MI, @timeDifferece, LL_SHELF_LIFE_EXPIRATION) WHERE LL_SHELF_LIFE_EXPIRATION IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_SN_TRANSACTIONS', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_SN_TRANSACTIONS SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_SN_CONFIG', 'LL_SHELF_LIFE_WIP_EXPIRATION');
		if @ex > 0
		begin
			UPDATE STG_SN_CONFIG SET LL_SHELF_LIFE_WIP_EXPIRATION = DATEADD(MI, @timeDifferece, LL_SHELF_LIFE_WIP_EXPIRATION) WHERE LL_SHELF_LIFE_WIP_EXPIRATION IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_SERIAL_NUM', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_SERIAL_NUM SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_VENDOR', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_VENDOR SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_WO_PICK_LIST', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_WO_PICK_LIST SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_VENDOR', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_VENDOR SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_WORK_CENTER', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_WORK_CENTER SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_WORK_CENTER', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_WORK_CENTER SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_WORK_ORDER', 'SCH_COMPLETE_DATE');
		if @ex > 0
		begin
			UPDATE STG_WORK_ORDER SET SCH_COMPLETE_DATE = DATEADD(MI, @timeDifferece, SCH_COMPLETE_DATE) WHERE SCH_COMPLETE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_WORK_ORDER', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_WORK_ORDER SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_WO_PICK_LIST', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_WO_PICK_LIST SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_WORK_ORDER', 'CONFIG_EFF_DATE');
		if @ex > 0
		begin
			UPDATE STG_WORK_ORDER SET CONFIG_EFF_DATE = DATEADD(MI, @timeDifferece, CONFIG_EFF_DATE) WHERE CONFIG_EFF_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_SPECIFIC_CRITERIA', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_SPECIFIC_CRITERIA SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_WORK_ORDER', 'JOB_DATE');
		if @ex > 0
		begin
			UPDATE STG_WORK_ORDER SET JOB_DATE = DATEADD(MI, @timeDifferece, JOB_DATE) WHERE JOB_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_WORK_ORDER_CUSTOMER', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_WORK_ORDER_CUSTOMER SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_WORK_ORDER', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_WORK_ORDER SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_WORK_ORDER_OPERATION_STEPS', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_WORK_ORDER_OPERATION_STEPS SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_ALLOC_STAT', 'AUTHORED_AT');
		if @ex > 0
		begin
			UPDATE TCM_ALLOC_STAT SET AUTHORED_AT = DATEADD(MI, @timeDifferece, AUTHORED_AT) WHERE AUTHORED_AT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_WORK_ORDER_ROUTE_HEADER', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_WORK_ORDER_ROUTE_HEADER SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_INV_STAT', 'AUTHORED_AT');
		if @ex > 0
		begin
			UPDATE TCM_INV_STAT SET AUTHORED_AT = DATEADD(MI, @timeDifferece, AUTHORED_AT) WHERE AUTHORED_AT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_INVENTORY', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE TCM_INVENTORY SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_INVENTORY', 'SHELF_LIFE_EXPIRATION_DATE');
		if @ex > 0
		begin
			UPDATE TCM_INVENTORY SET SHELF_LIFE_EXPIRATION_DATE = DATEADD(MI, @timeDifferece, SHELF_LIFE_EXPIRATION_DATE) WHERE SHELF_LIFE_EXPIRATION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_INVENTORY', 'DATE_RECEIVER_COMPLETED');
		if @ex > 0
		begin
			UPDATE TCM_INVENTORY SET DATE_RECEIVER_COMPLETED = DATEADD(MI, @timeDifferece, DATE_RECEIVER_COMPLETED) WHERE DATE_RECEIVER_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_INVENTORY', 'DATE_CONTAINER_OPENED');
		if @ex > 0
		begin
			UPDATE TCM_INVENTORY SET DATE_CONTAINER_OPENED = DATEADD(MI, @timeDifferece, DATE_CONTAINER_OPENED) WHERE DATE_CONTAINER_OPENED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_INVENTORY', 'SHELF_LIFE_WIP_EXPIRATION_DATE');
		if @ex > 0
		begin
			UPDATE TCM_INVENTORY SET SHELF_LIFE_WIP_EXPIRATION_DATE = DATEADD(MI, @timeDifferece, SHELF_LIFE_WIP_EXPIRATION_DATE) WHERE SHELF_LIFE_WIP_EXPIRATION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_WORK_ORDER_ROUTE_HEADER', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE STG_WORK_ORDER_ROUTE_HEADER SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('STG_WORK_ORDER_CUSTOMER', 'HOST_LAST_MODIFIED_DATE');
		if @ex > 0
		begin
			UPDATE STG_WORK_ORDER_CUSTOMER SET HOST_LAST_MODIFIED_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_MODIFIED_DATE) WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE TCM_INVENTORY_HIST SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'SHELF_LIFE_EXPIRATION_DATE');
		if @ex > 0
		begin
			UPDATE TCM_INVENTORY_HIST SET SHELF_LIFE_EXPIRATION_DATE = DATEADD(MI, @timeDifferece, SHELF_LIFE_EXPIRATION_DATE) WHERE SHELF_LIFE_EXPIRATION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'DATE_RECEIVER_COMPLETED');
		if @ex > 0
		begin
			UPDATE TCM_INVENTORY_HIST SET DATE_RECEIVER_COMPLETED = DATEADD(MI, @timeDifferece, DATE_RECEIVER_COMPLETED) WHERE DATE_RECEIVER_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'SHELF_LIFE_WIP_EXPIRATION_DATE');
		if @ex > 0
		begin
			UPDATE TCM_INVENTORY_HIST SET SHELF_LIFE_WIP_EXPIRATION_DATE = DATEADD(MI, @timeDifferece, SHELF_LIFE_WIP_EXPIRATION_DATE) WHERE SHELF_LIFE_WIP_EXPIRATION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'DATE_CONTAINER_OPENED');
		if @ex > 0
		begin
			UPDATE TCM_INVENTORY_HIST SET DATE_CONTAINER_OPENED = DATEADD(MI, @timeDifferece, DATE_CONTAINER_OPENED) WHERE DATE_CONTAINER_OPENED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_SETUP', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE TCM_SETUP SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_INVENTORY_REQUALIFICATION', 'DATE_OF_REQUALIFICATION');
		if @ex > 0
		begin
			UPDATE TCM_INVENTORY_REQUALIFICATION SET DATE_OF_REQUALIFICATION = DATEADD(MI, @timeDifferece, DATE_OF_REQUALIFICATION) WHERE DATE_OF_REQUALIFICATION IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_TRANSACTION', 'DATE_OF_INVENTORY');
		if @ex > 0
		begin
			UPDATE TCM_TRANSACTION SET DATE_OF_INVENTORY = DATEADD(MI, @timeDifferece, DATE_OF_INVENTORY) WHERE DATE_OF_INVENTORY IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_TRANSACTION', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE TCM_TRANSACTION SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_TRANSACTION', 'SHELF_LIFE_EXPIRATION_DATE');
		if @ex > 0
		begin
			UPDATE TCM_TRANSACTION SET SHELF_LIFE_EXPIRATION_DATE = DATEADD(MI, @timeDifferece, SHELF_LIFE_EXPIRATION_DATE) WHERE SHELF_LIFE_EXPIRATION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_TRANSACTION', 'ROOM_TEMP_EXPIRATION');
		if @ex > 0
		begin
			UPDATE TCM_TRANSACTION SET ROOM_TEMP_EXPIRATION = DATEADD(MI, @timeDifferece, ROOM_TEMP_EXPIRATION) WHERE ROOM_TEMP_EXPIRATION IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_TRANSACTION', 'DATE_RECEIVER_COMPLETED');
		if @ex > 0
		begin
			UPDATE TCM_TRANSACTION SET DATE_RECEIVER_COMPLETED = DATEADD(MI, @timeDifferece, DATE_RECEIVER_COMPLETED) WHERE DATE_RECEIVER_COMPLETED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_TRANSACTION', 'IN_DATE');
		if @ex > 0
		begin
			UPDATE TCM_TRANSACTION SET IN_DATE = DATEADD(MI, @timeDifferece, IN_DATE) WHERE IN_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_TRANSACTION', 'OUT_DATE');
		if @ex > 0
		begin
			UPDATE TCM_TRANSACTION SET OUT_DATE = DATEADD(MI, @timeDifferece, OUT_DATE) WHERE OUT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_WO_RELATION', 'SCH_COMPLETE_DATE');
		if @ex > 0
		begin
			UPDATE TCM_WO_RELATION SET SCH_COMPLETE_DATE = DATEADD(MI, @timeDifferece, SCH_COMPLETE_DATE) WHERE SCH_COMPLETE_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_WO_RELATION', 'JOB_DATE');
		if @ex > 0
		begin
			UPDATE TCM_WO_RELATION SET JOB_DATE = DATEADD(MI, @timeDifferece, JOB_DATE) WHERE JOB_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TCM_WO_RELATION', 'AUTHORED_AT');
		if @ex > 0
		begin
			UPDATE TCM_WO_RELATION SET AUTHORED_AT = DATEADD(MI, @timeDifferece, AUTHORED_AT) WHERE AUTHORED_AT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_CLASS_SCHEDULE', 'DATE_ADDED');
		if @ex > 0
		begin
			UPDATE TM_CLASS_SCHEDULE SET DATE_ADDED = DATEADD(MI, @timeDifferece, DATE_ADDED) WHERE DATE_ADDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_CLASS_SCHEDULE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE TM_CLASS_SCHEDULE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_CLASS_SCHEDULE', 'DATE_TESTED');
		if @ex > 0
		begin
			UPDATE TM_CLASS_SCHEDULE SET DATE_TESTED = DATEADD(MI, @timeDifferece, DATE_TESTED) WHERE DATE_TESTED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_CLASS_SCHEDULE', 'DATE_CLASS_TAKEN');
		if @ex > 0
		begin
			UPDATE TM_CLASS_SCHEDULE SET DATE_CLASS_TAKEN = DATEADD(MI, @timeDifferece, DATE_CLASS_TAKEN) WHERE DATE_CLASS_TAKEN IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_CLASS_SCHEDULE_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE TM_CLASS_SCHEDULE_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_CLASS_SCHEDULE_HIST', 'DATE_ADDED');
		if @ex > 0
		begin
			UPDATE TM_CLASS_SCHEDULE_HIST SET DATE_ADDED = DATEADD(MI, @timeDifferece, DATE_ADDED) WHERE DATE_ADDED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_CLASS_SCHEDULE_HIST', 'DATE_TESTED');
		if @ex > 0
		begin
			UPDATE TM_CLASS_SCHEDULE_HIST SET DATE_TESTED = DATEADD(MI, @timeDifferece, DATE_TESTED) WHERE DATE_TESTED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_CLASS_SCHEDULE_HIST', 'DATE_CLASS_TAKEN');
		if @ex > 0
		begin
			UPDATE TM_CLASS_SCHEDULE_HIST SET DATE_CLASS_TAKEN = DATEADD(MI, @timeDifferece, DATE_CLASS_TAKEN) WHERE DATE_CLASS_TAKEN IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_PERSONNEL', 'DATE_ASSIGNED');
		if @ex > 0
		begin
			UPDATE TM_PERSONNEL SET DATE_ASSIGNED = DATEADD(MI, @timeDifferece, DATE_ASSIGNED) WHERE DATE_ASSIGNED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_COURSE_TEMPLATES', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE TM_COURSE_TEMPLATES SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_JOB_CODE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE TM_JOB_CODE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_PERSONNEL', 'DATE_HIRED');
		if @ex > 0
		begin
			UPDATE TM_PERSONNEL SET DATE_HIRED = DATEADD(MI, @timeDifferece, DATE_HIRED) WHERE DATE_HIRED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_PERSONNEL', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE TM_PERSONNEL SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_PERSONNEL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE TM_PERSONNEL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_PERSONNEL_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE TM_PERSONNEL_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_PERSONNEL_BUM', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE TM_PERSONNEL_BUM SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_PERSONNEL_BUM_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE TM_PERSONNEL_BUM_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_PERSONNEL_CLASS', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE TM_PERSONNEL_CLASS SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_PERSONNEL_TYPE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE TM_PERSONNEL_TYPE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_ROOM_SETUP', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE TM_ROOM_SETUP SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_SETUP', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE TM_SETUP SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_SURVEY_FREQ', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE TM_SURVEY_FREQ SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_TRAINING_CLASS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE TM_TRAINING_CLASS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_TRAINING_CLASS_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE TM_TRAINING_CLASS_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_TRAINING_METHOD', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE TM_TRAINING_METHOD SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_TRAINING_TYPE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE TM_TRAINING_TYPE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_WORK_SHIFT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE TM_WORK_SHIFT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('XFR', 'TIME_ENTERED');
		if @ex > 0
		begin
			UPDATE XFR SET TIME_ENTERED = DATEADD(MI, @timeDifferece, TIME_ENTERED) WHERE TIME_ENTERED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('XFR', 'TIME_SENT');
		if @ex > 0
		begin
			UPDATE XFR SET TIME_SENT = DATEADD(MI, @timeDifferece, TIME_SENT) WHERE TIME_SENT IS NOT NULL;
		end;

		set @ex = dbo.columnExists('XFR', 'TIME_CONFIRMED');
		if @ex > 0
		begin
			UPDATE XFR SET TIME_CONFIRMED = DATEADD(MI, @timeDifferece, TIME_CONFIRMED) WHERE TIME_CONFIRMED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_PERSONNEL_AUDIT', 'DATE_ASSIGNED');
		if @ex > 0
		begin
			UPDATE TM_PERSONNEL_AUDIT SET DATE_ASSIGNED = DATEADD(MI, @timeDifferece, DATE_ASSIGNED) WHERE DATE_ASSIGNED IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_PERSONNEL_AUDIT', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE TM_PERSONNEL_AUDIT SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;

		set @ex = dbo.columnExists('TM_PERSONNEL_AUDIT', 'DATE_HIRED');
		if @ex > 0
		begin
			UPDATE TM_PERSONNEL_AUDIT SET DATE_HIRED = DATEADD(MI, @timeDifferece, DATE_HIRED) WHERE DATE_HIRED IS NOT NULL;
		end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
