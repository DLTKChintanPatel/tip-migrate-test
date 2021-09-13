/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/03/2021
   versions: 10.0.0.16
      issue: TWJ-4543
       desc: Convert all database datetime to UTC date time
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @timeDifferece INT =  DATEDIFF(MI, GETDATE(), GETUTCDATE());
DECLARE @currentFileName varchar(15);
SELECT @filename = 'm210903b'
DECLARE @version varchar(10) = '10.0.0.16'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = @version;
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

    set @currentFileName = 'm210903b1';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_EXPORT_CLASSIFICATION', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE AC_EXPORT_CLASSIFICATION SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b2';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_EXPORT_LICENSE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_EXPORT_LICENSE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b3';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_EXPORT_LICENSE_DETAIL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_EXPORT_LICENSE_DETAIL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b4';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_EXPORT_LICENSE_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_EXPORT_LICENSE_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b5';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_EXPORT_LICENSE_DETAIL_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_EXPORT_LICENSE_DETAIL_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b6';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_GT_ACCESS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_GT_ACCESS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b7';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_ID_ASSOCIATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_ID_ASSOCIATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b8';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_ID_ASSOCIATION_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_ID_ASSOCIATION_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b9';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_ID_COUNTRY_CODE_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_ID_COUNTRY_CODE_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b10';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_ID_COUNTRY_CODE_REL_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_ID_COUNTRY_CODE_REL_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b11';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_ID_SECGRP_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_ID_SECGRP_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b12';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_ID_SECGRP_REL_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_ID_SECGRP_REL_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b13';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_ID_SUPPLIER_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_ID_SUPPLIER_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b14';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_ID_SUPPLIER_REL_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_ID_SUPPLIER_REL_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b15';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_IDS', 'PASSWORD_CHG_DATE');
		if @ex > 0
		begin
			UPDATE AC_IDS SET PASSWORD_CHG_DATE = DATEADD(MI, @timeDifferece, PASSWORD_CHG_DATE) WHERE PASSWORD_CHG_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b16';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_IDS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_IDS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b17';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_IDS', 'LAST_LOGGED_IN_DATE');
		if @ex > 0
		begin
			UPDATE AC_IDS SET LAST_LOGGED_IN_DATE = DATEADD(MI, @timeDifferece, LAST_LOGGED_IN_DATE) WHERE LAST_LOGGED_IN_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b18';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_IDS_AUDIT', 'PASSWORD_CHG_DATE');
		if @ex > 0
		begin
			UPDATE AC_IDS_AUDIT SET PASSWORD_CHG_DATE = DATEADD(MI, @timeDifferece, PASSWORD_CHG_DATE) WHERE PASSWORD_CHG_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b19';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_IDS_AUDIT', 'LAST_LOGGED_IN_DATE');
		if @ex > 0
		begin
			UPDATE AC_IDS_AUDIT SET LAST_LOGGED_IN_DATE = DATEADD(MI, @timeDifferece, LAST_LOGGED_IN_DATE) WHERE LAST_LOGGED_IN_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b20';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_IDS_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AC_IDS_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b21';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_IDS_BUM', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE AC_IDS_BUM SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b22';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_ATTACH_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_ATTACH_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b23';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_PERSONNEL_TITLE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE AC_PERSONNEL_TITLE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b24';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AC_IDS_BUM_AUDIT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE AC_IDS_BUM_AUDIT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b25';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_AUDIT_COST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_AUDIT_COST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b26';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_AUDIT_TO_COMM', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_AUDIT_TO_COMM SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b27';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_AUDIT_TO_CRIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_AUDIT_TO_CRIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b28';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_AUDIT_TO_CRIT_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_AUDIT_TO_CRIT_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b29';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_AUDIT_TO_PGRP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_AUDIT_TO_PGRP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b30';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_AUDIT_TO_PN', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_AUDIT_TO_PN SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b31';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_AUDIT_TO_PROC', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_AUDIT_TO_PROC SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b32';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_CRITERIA', 'CRIT_DATE');
		if @ex > 0
		begin
			UPDATE AM_CRITERIA SET CRIT_DATE = DATEADD(MI, @timeDifferece, CRIT_DATE) WHERE CRIT_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b33';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_COMM_CRIT', 'CRIT_DATE');
		if @ex > 0
		begin
			UPDATE AM_COMM_CRIT SET CRIT_DATE = DATEADD(MI, @timeDifferece, CRIT_DATE) WHERE CRIT_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b34';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_COMM_TO_CRIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_COMM_TO_CRIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b35';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_COMM_TO_CRIT_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_COMM_TO_CRIT_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b36';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_CUSTOM_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_CUSTOM_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b37';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_MARINE_LOCATION_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_MARINE_LOCATION_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b38';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_PF_CODES', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE AM_PF_CODES SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b39';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_PGRP_TO_CRIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_PGRP_TO_CRIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b40';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_PGRP_TO_CRIT_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_PGRP_TO_CRIT_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b41';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_OBJ_COMMENTS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_OBJ_COMMENTS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b42';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_PROCESS_TO_CRIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_PROCESS_TO_CRIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b43';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_PROCESS_TO_CRIT_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_PROCESS_TO_CRIT_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b44';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_RECORD', 'DATE_STARTED');
		if @ex > 0
		begin
			UPDATE AM_RECORD SET DATE_STARTED = DATEADD(MI, @timeDifferece, DATE_STARTED) WHERE DATE_STARTED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b45';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_RECORD', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE AM_RECORD SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b46';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_RECORD', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_RECORD SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b47';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_RECORD_HIST', 'DATE_STARTED');
		if @ex > 0
		begin
			UPDATE AM_RECORD_HIST SET DATE_STARTED = DATEADD(MI, @timeDifferece, DATE_STARTED) WHERE DATE_STARTED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b48';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_RECORD_HIST', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE AM_RECORD_HIST SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b49';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_RECORD_HIST', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE AM_RECORD_HIST SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b50';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_RECORD_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_RECORD_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b51';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_RECORD_HIST', 'DATE_APPROVED');
		if @ex > 0
		begin
			UPDATE AM_RECORD_HIST SET DATE_APPROVED = DATEADD(MI, @timeDifferece, DATE_APPROVED) WHERE DATE_APPROVED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b52';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_RESULT', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE AM_RESULT SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b53';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_RESULT_HIST', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE AM_RESULT_HIST SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b54';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_SKILLS_TO_EMP', 'DATE_SKILL_OBTAINED');
		if @ex > 0
		begin
			UPDATE AM_SKILLS_TO_EMP SET DATE_SKILL_OBTAINED = DATEADD(MI, @timeDifferece, DATE_SKILL_OBTAINED) WHERE DATE_SKILL_OBTAINED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b55';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_SKILLS_TO_EMP', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE AM_SKILLS_TO_EMP SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b56';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_SKILLS_TO_EMP', 'DATE_SKILL_EXPIRES');
		if @ex > 0
		begin
			UPDATE AM_SKILLS_TO_EMP SET DATE_SKILL_EXPIRES = DATEADD(MI, @timeDifferece, DATE_SKILL_EXPIRES) WHERE DATE_SKILL_EXPIRES IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b57';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_SKILLS_TO_EMP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_SKILLS_TO_EMP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b58';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_SKILLS_TO_EMP_HIST', 'DATE_SKILL_OBTAINED');
		if @ex > 0
		begin
			UPDATE AM_SKILLS_TO_EMP_HIST SET DATE_SKILL_OBTAINED = DATEADD(MI, @timeDifferece, DATE_SKILL_OBTAINED) WHERE DATE_SKILL_OBTAINED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b59';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_SKILLS_TO_EMP_HIST', 'DATE_SKILL_EXPIRES');
		if @ex > 0
		begin
			UPDATE AM_SKILLS_TO_EMP_HIST SET DATE_SKILL_EXPIRES = DATEADD(MI, @timeDifferece, DATE_SKILL_EXPIRES) WHERE DATE_SKILL_EXPIRES IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b60';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_SKILLS_TO_EMP_HIST', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE AM_SKILLS_TO_EMP_HIST SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b61';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AP_ARCHIVE_RECORDS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AP_ARCHIVE_RECORDS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b62';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_SKILLS_TO_EMP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AM_SKILLS_TO_EMP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b63';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_TYPE', 'REV_DATE');
		if @ex > 0
		begin
			UPDATE AM_TYPE SET REV_DATE = DATEADD(MI, @timeDifferece, REV_DATE) WHERE REV_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b64';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AP_PURGE_RECORDS', 'DATE_APPROVED');
		if @ex > 0
		begin
			UPDATE AP_PURGE_RECORDS SET DATE_APPROVED = DATEADD(MI, @timeDifferece, DATE_APPROVED) WHERE DATE_APPROVED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b65';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AP_PURGE_RECORDS', 'DATE_DESTROY');
		if @ex > 0
		begin
			UPDATE AP_PURGE_RECORDS SET DATE_DESTROY = DATEADD(MI, @timeDifferece, DATE_DESTROY) WHERE DATE_DESTROY IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b66';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AP_PURGE_RECORDS', 'DATE_SCHEDULED');
		if @ex > 0
		begin
			UPDATE AP_PURGE_RECORDS SET DATE_SCHEDULED = DATEADD(MI, @timeDifferece, DATE_SCHEDULED) WHERE DATE_SCHEDULED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b67';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AP_ARCHIVE_RECORDS', 'REFERENCE_DATE');
		if @ex > 0
		begin
			UPDATE AP_ARCHIVE_RECORDS SET REFERENCE_DATE = DATEADD(MI, @timeDifferece, REFERENCE_DATE) WHERE REFERENCE_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b68';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_AGING', 'ACTION_DATE');
		if @ex > 0
		begin
			UPDATE APQ_AGING SET ACTION_DATE = DATEADD(MI, @timeDifferece, ACTION_DATE) WHERE ACTION_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b69';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AP_PURGE_RECORDS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE AP_PURGE_RECORDS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b70';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_APPROVALS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE APQ_APPROVALS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b71';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_APPR', 'DATETIME_APPR');
		if @ex > 0
		begin
			UPDATE APQ_APPR SET DATETIME_APPR = DATEADD(MI, @timeDifferece, DATETIME_APPR) WHERE DATETIME_APPR IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b72';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_CUSTOM_DATA', 'DATE_VALUE');
		if @ex > 0
		begin
			UPDATE APQ_CUSTOM_DATA SET DATE_VALUE = DATEADD(MI, @timeDifferece, DATE_VALUE) WHERE DATE_VALUE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b73';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_AGING', 'PREV_ACTION_DATE');
		if @ex > 0
		begin
			UPDATE APQ_AGING SET PREV_ACTION_DATE = DATEADD(MI, @timeDifferece, PREV_ACTION_DATE) WHERE PREV_ACTION_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b74';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_CUSTOM_DATA', 'END_TIME');
		if @ex > 0
		begin
			UPDATE APQ_CUSTOM_DATA SET END_TIME = DATEADD(MI, @timeDifferece, END_TIME) WHERE END_TIME IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b75';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_CUSTOM_DATA', 'START_TIME');
		if @ex > 0
		begin
			UPDATE APQ_CUSTOM_DATA SET START_TIME = DATEADD(MI, @timeDifferece, START_TIME) WHERE START_TIME IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b76';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_CUSTOM_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE APQ_CUSTOM_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b77';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_RECORD', 'DUE_DATE');
		if @ex > 0
		begin
			UPDATE APQ_RECORD SET DUE_DATE = DATEADD(MI, @timeDifferece, DUE_DATE) WHERE DUE_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b78';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_RECORD', 'APQ_EXTENSION');
		if @ex > 0
		begin
			UPDATE APQ_RECORD SET APQ_EXTENSION = DATEADD(MI, @timeDifferece, APQ_EXTENSION) WHERE APQ_EXTENSION IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b79';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_RECORD', 'DATE_RISK_COMPLETED');
		if @ex > 0
		begin
			UPDATE APQ_RECORD SET DATE_RISK_COMPLETED = DATEADD(MI, @timeDifferece, DATE_RISK_COMPLETED) WHERE DATE_RISK_COMPLETED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b80';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_RECORD', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE APQ_RECORD SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b81';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_RECORD', 'APQ_DATE_CREAT');
		if @ex > 0
		begin
			UPDATE APQ_RECORD SET APQ_DATE_CREAT = DATEADD(MI, @timeDifferece, APQ_DATE_CREAT) WHERE APQ_DATE_CREAT IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b82';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_RECORD', 'PROCESS_DATE_APPR');
		if @ex > 0
		begin
			UPDATE APQ_RECORD SET PROCESS_DATE_APPR = DATEADD(MI, @timeDifferece, PROCESS_DATE_APPR) WHERE PROCESS_DATE_APPR IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b83';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_RECORD', 'PROCESS_DATE_WP');
		if @ex > 0
		begin
			UPDATE APQ_RECORD SET PROCESS_DATE_WP = DATEADD(MI, @timeDifferece, PROCESS_DATE_WP) WHERE PROCESS_DATE_WP IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b84';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_RECORD_HIST', 'APQ_DATE_CREAT');
		if @ex > 0
		begin
			UPDATE APQ_RECORD_HIST SET APQ_DATE_CREAT = DATEADD(MI, @timeDifferece, APQ_DATE_CREAT) WHERE APQ_DATE_CREAT IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b85';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_RECORD_HIST', 'DUE_DATE');
		if @ex > 0
		begin
			UPDATE APQ_RECORD_HIST SET DUE_DATE = DATEADD(MI, @timeDifferece, DUE_DATE) WHERE DUE_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b86';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_RECORD_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE APQ_RECORD_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b87';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_RECORD_HIST', 'APQ_EXTENSION');
		if @ex > 0
		begin
			UPDATE APQ_RECORD_HIST SET APQ_EXTENSION = DATEADD(MI, @timeDifferece, APQ_EXTENSION) WHERE APQ_EXTENSION IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b88';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_RECORD', 'PROCESS_DATE_CLS');
		if @ex > 0
		begin
			UPDATE APQ_RECORD SET PROCESS_DATE_CLS = DATEADD(MI, @timeDifferece, PROCESS_DATE_CLS) WHERE PROCESS_DATE_CLS IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b89';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_RECORD_HIST', 'DATE_RISK_COMPLETED');
		if @ex > 0
		begin
			UPDATE APQ_RECORD_HIST SET DATE_RISK_COMPLETED = DATEADD(MI, @timeDifferece, DATE_RISK_COMPLETED) WHERE DATE_RISK_COMPLETED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b90';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_RECORD_HIST', 'PROCESS_DATE_WP');
		if @ex > 0
		begin
			UPDATE APQ_RECORD_HIST SET PROCESS_DATE_WP = DATEADD(MI, @timeDifferece, PROCESS_DATE_WP) WHERE PROCESS_DATE_WP IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b91';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_RECORD_HIST', 'PROCESS_DATE_APPR');
		if @ex > 0
		begin
			UPDATE APQ_RECORD_HIST SET PROCESS_DATE_APPR = DATEADD(MI, @timeDifferece, PROCESS_DATE_APPR) WHERE PROCESS_DATE_APPR IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b92';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_RECORD_HIST', 'PROCESS_DATE_CLS');
		if @ex > 0
		begin
			UPDATE APQ_RECORD_HIST SET PROCESS_DATE_CLS = DATEADD(MI, @timeDifferece, PROCESS_DATE_CLS) WHERE PROCESS_DATE_CLS IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b93';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_RECORD', 'PROCESS_DATE_WCL');
		if @ex > 0
		begin
			UPDATE APQ_RECORD SET PROCESS_DATE_WCL = DATEADD(MI, @timeDifferece, PROCESS_DATE_WCL) WHERE PROCESS_DATE_WCL IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b94';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_RECORD_HIST', 'PROCESS_DATE_WCL');
		if @ex > 0
		begin
			UPDATE APQ_RECORD_HIST SET PROCESS_DATE_WCL = DATEADD(MI, @timeDifferece, PROCESS_DATE_WCL) WHERE PROCESS_DATE_WCL IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b95';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_SUBSCRIPTION_RELATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE APQ_SUBSCRIPTION_RELATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b96';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_TASK_PLAN', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE APQ_TASK_PLAN SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b97';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_TASK_PLAN', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE APQ_TASK_PLAN SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b98';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_TASK_PLAN', 'DATE_ACTION_DUE');
		if @ex > 0
		begin
			UPDATE APQ_TASK_PLAN SET DATE_ACTION_DUE = DATEADD(MI, @timeDifferece, DATE_ACTION_DUE) WHERE DATE_ACTION_DUE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b99';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_TASK_PLAN', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE APQ_TASK_PLAN SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b100';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_TASK_PLAN', 'SCHEDULED_START_DATE');
		if @ex > 0
		begin
			UPDATE APQ_TASK_PLAN SET SCHEDULED_START_DATE = DATEADD(MI, @timeDifferece, SCHEDULED_START_DATE) WHERE SCHEDULED_START_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b101';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_TASK_PLAN_HIST', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE APQ_TASK_PLAN_HIST SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b102';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_TASK_PLAN_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE APQ_TASK_PLAN_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b103';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_TASK_PLAN_HIST', 'DATE_ACTION_DUE');
		if @ex > 0
		begin
			UPDATE APQ_TASK_PLAN_HIST SET DATE_ACTION_DUE = DATEADD(MI, @timeDifferece, DATE_ACTION_DUE) WHERE DATE_ACTION_DUE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b104';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_TASK_PLAN_HIST', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE APQ_TASK_PLAN_HIST SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b105';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_TASK_PLAN_HIST', 'SCHEDULED_START_DATE');
		if @ex > 0
		begin
			UPDATE APQ_TASK_PLAN_HIST SET SCHEDULED_START_DATE = DATEADD(MI, @timeDifferece, SCHEDULED_START_DATE) WHERE SCHEDULED_START_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b106';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_TYPE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE APQ_TYPE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b107';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_TYPE', 'NEXT_RUN_DATE');
		if @ex > 0
		begin
			UPDATE APQ_TYPE SET NEXT_RUN_DATE = DATEADD(MI, @timeDifferece, NEXT_RUN_DATE) WHERE NEXT_RUN_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b108';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_TYPE_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE APQ_TYPE_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b109';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('APQ_TYPE_HIST', 'NEXT_RUN_DATE');
		if @ex > 0
		begin
			UPDATE APQ_TYPE_HIST SET NEXT_RUN_DATE = DATEADD(MI, @timeDifferece, NEXT_RUN_DATE) WHERE NEXT_RUN_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b110';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_5WHY_POPUP_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_5WHY_POPUP_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b111';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_6M_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_6M_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b112';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_AGING', 'ACTION_DATE');
		if @ex > 0
		begin
			UPDATE CA_AGING SET ACTION_DATE = DATEADD(MI, @timeDifferece, ACTION_DATE) WHERE ACTION_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b113';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_AGING', 'PREV_ACTION_DATE');
		if @ex > 0
		begin
			UPDATE CA_AGING SET PREV_ACTION_DATE = DATEADD(MI, @timeDifferece, PREV_ACTION_DATE) WHERE PREV_ACTION_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b114';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_APPR', 'DATETIME_APPR');
		if @ex > 0
		begin
			UPDATE CA_APPR SET DATETIME_APPR = DATEADD(MI, @timeDifferece, DATETIME_APPR) WHERE DATETIME_APPR IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b115';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_APPROVALS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_APPROVALS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b116';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_5WHY_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_5WHY_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b117';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_ATTACH_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_ATTACH_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b118';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_CATEGORY', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CA_CATEGORY SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b119';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_CLS_POPUP', 'MFG_DATE');
		if @ex > 0
		begin
			UPDATE CA_CLS_POPUP SET MFG_DATE = DATEADD(MI, @timeDifferece, MFG_DATE) WHERE MFG_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b120';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_CLS_POPUP', 'INSP_DATE');
		if @ex > 0
		begin
			UPDATE CA_CLS_POPUP SET INSP_DATE = DATEADD(MI, @timeDifferece, INSP_DATE) WHERE INSP_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b121';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_CLS_POPUP', 'L_I_C_DATE');
		if @ex > 0
		begin
			UPDATE CA_CLS_POPUP SET L_I_C_DATE = DATEADD(MI, @timeDifferece, L_I_C_DATE) WHERE L_I_C_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b122';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_CONCESSION_POPUP', 'DATE_MODIFIED_REASON');
		if @ex > 0
		begin
			UPDATE CA_CONCESSION_POPUP SET DATE_MODIFIED_REASON = DATEADD(MI, @timeDifferece, DATE_MODIFIED_REASON) WHERE DATE_MODIFIED_REASON IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b123';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_CLS_POPUP', 'PBM_DATE');
		if @ex > 0
		begin
			UPDATE CA_CLS_POPUP SET PBM_DATE = DATEADD(MI, @timeDifferece, PBM_DATE) WHERE PBM_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b124';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_CONCESSION_POPUP', 'DATE_MODIFIED_ADVERSE');
		if @ex > 0
		begin
			UPDATE CA_CONCESSION_POPUP SET DATE_MODIFIED_ADVERSE = DATEADD(MI, @timeDifferece, DATE_MODIFIED_ADVERSE) WHERE DATE_MODIFIED_ADVERSE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b125';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_CONCLUSION_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_CONCLUSION_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b126';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_CONCESSION_POPUP', 'DATE_MODIFIED_EFFECT');
		if @ex > 0
		begin
			UPDATE CA_CONCESSION_POPUP SET DATE_MODIFIED_EFFECT = DATEADD(MI, @timeDifferece, DATE_MODIFIED_EFFECT) WHERE DATE_MODIFIED_EFFECT IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b127';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_BUYER_POPUP', 'SHORT_BY_DATE');
		if @ex > 0
		begin
			UPDATE CA_BUYER_POPUP SET SHORT_BY_DATE = DATEADD(MI, @timeDifferece, SHORT_BY_DATE) WHERE SHORT_BY_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b128';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_CONCLUSION_POPUP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_CONCLUSION_POPUP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b129';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_ENVIRONMENT_POPUP', 'DATE_OF_BIRTH');
		if @ex > 0
		begin
			UPDATE CA_ENVIRONMENT_POPUP SET DATE_OF_BIRTH = DATEADD(MI, @timeDifferece, DATE_OF_BIRTH) WHERE DATE_OF_BIRTH IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b130';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_CUSTOM_DATA', 'DATE_VALUE');
		if @ex > 0
		begin
			UPDATE CA_CUSTOM_DATA SET DATE_VALUE = DATEADD(MI, @timeDifferece, DATE_VALUE) WHERE DATE_VALUE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b131';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_ENVIRONMENT_POPUP', 'DATE_OF_INCIDENT');
		if @ex > 0
		begin
			UPDATE CA_ENVIRONMENT_POPUP SET DATE_OF_INCIDENT = DATEADD(MI, @timeDifferece, DATE_OF_INCIDENT) WHERE DATE_OF_INCIDENT IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b132';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_ENVIRONMENT_WITNESS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_ENVIRONMENT_WITNESS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b133';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_FOLLOWUP_HIST', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE CA_FOLLOWUP_HIST SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b134';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_GENERIC_POP1', 'DATE_DISCOVERED');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP1 SET DATE_DISCOVERED = DATEADD(MI, @timeDifferece, DATE_DISCOVERED) WHERE DATE_DISCOVERED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b135';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_ENVIRONMENT_POPUP', 'DATE_REPORTED');
		if @ex > 0
		begin
			UPDATE CA_ENVIRONMENT_POPUP SET DATE_REPORTED = DATEADD(MI, @timeDifferece, DATE_REPORTED) WHERE DATE_REPORTED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b136';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_CUSTOM_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_CUSTOM_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b137';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_FOUND');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_FOUND = DATEADD(MI, @timeDifferece, DATE_FOUND) WHERE DATE_FOUND IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b138';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_ENVIRONMENT_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_ENVIRONMENT_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b139';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_RESP_CMPLT');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_RESP_CMPLT = DATEADD(MI, @timeDifferece, DATE_RESP_CMPLT) WHERE DATE_RESP_CMPLT IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b140';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_FLWUP_CMPLT');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_FLWUP_CMPLT = DATEADD(MI, @timeDifferece, DATE_FLWUP_CMPLT) WHERE DATE_FLWUP_CMPLT IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b141';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_ENG_APPROVAL');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_ENG_APPROVAL = DATEADD(MI, @timeDifferece, DATE_ENG_APPROVAL) WHERE DATE_ENG_APPROVAL IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b142';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_CUST_SUBMIT');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_CUST_SUBMIT = DATEADD(MI, @timeDifferece, DATE_CUST_SUBMIT) WHERE DATE_CUST_SUBMIT IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b143';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_DRAFT_SUBMIT');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_DRAFT_SUBMIT = DATEADD(MI, @timeDifferece, DATE_DRAFT_SUBMIT) WHERE DATE_DRAFT_SUBMIT IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b144';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_ADV_RELEASE');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_ADV_RELEASE = DATEADD(MI, @timeDifferece, DATE_ADV_RELEASE) WHERE DATE_ADV_RELEASE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b145';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_CUST_DISP');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_CUST_DISP = DATEADD(MI, @timeDifferece, DATE_CUST_DISP) WHERE DATE_CUST_DISP IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b146';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_ATTACHMENT');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_ATTACHMENT = DATEADD(MI, @timeDifferece, DATE_ATTACHMENT) WHERE DATE_ATTACHMENT IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b147';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'CHANGE_DOC_START_DATE');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET CHANGE_DOC_START_DATE = DATEADD(MI, @timeDifferece, CHANGE_DOC_START_DATE) WHERE CHANGE_DOC_START_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b148';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_MFG_RELEASE');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_MFG_RELEASE = DATEADD(MI, @timeDifferece, DATE_MFG_RELEASE) WHERE DATE_MFG_RELEASE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b149';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_CHNG_DOC_CMPLT');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_CHNG_DOC_CMPLT = DATEADD(MI, @timeDifferece, DATE_CHNG_DOC_CMPLT) WHERE DATE_CHNG_DOC_CMPLT IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b150';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'PLANNED_DATE_ENG_APPROVAL');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET PLANNED_DATE_ENG_APPROVAL = DATEADD(MI, @timeDifferece, PLANNED_DATE_ENG_APPROVAL) WHERE PLANNED_DATE_ENG_APPROVAL IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b151';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_MARINE_LOCATION_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_MARINE_LOCATION_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b152';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_HUMAN_FACTOR_CATEGORY', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CA_HUMAN_FACTOR_CATEGORY SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b153';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_GENERIC_POP2', 'DATE_REQ_RELEASE');
		if @ex > 0
		begin
			UPDATE CA_GENERIC_POP2 SET DATE_REQ_RELEASE = DATEADD(MI, @timeDifferece, DATE_REQ_RELEASE) WHERE DATE_REQ_RELEASE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b154';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_POPUP_CA', 'MFG_PURCH_DATE');
		if @ex > 0
		begin
			UPDATE CA_POPUP_CA SET MFG_PURCH_DATE = DATEADD(MI, @timeDifferece, MFG_PURCH_DATE) WHERE MFG_PURCH_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b155';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_SUPREC_POP_HEADER', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_SUPREC_POP_HEADER SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b156';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_SUPREC_POP_DETAIL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_SUPREC_POP_DETAIL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b157';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_SUPREC_POP_HEADER_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_SUPREC_POP_HEADER_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b158';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_TASK_PLAN', 'DATE_VERIFIED');
		if @ex > 0
		begin
			UPDATE CA_TASK_PLAN SET DATE_VERIFIED = DATEADD(MI, @timeDifferece, DATE_VERIFIED) WHERE DATE_VERIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b159';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_SUBSCRIPTION_RELATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_SUBSCRIPTION_RELATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b160';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_SUPREC_POP_DETAIL_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_SUPREC_POP_DETAIL_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b161';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_TASK_PLAN_HIST', 'DATE_VERIFIED');
		if @ex > 0
		begin
			UPDATE CA_TASK_PLAN_HIST SET DATE_VERIFIED = DATEADD(MI, @timeDifferece, DATE_VERIFIED) WHERE DATE_VERIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b162';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_TASK_PLAN', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_TASK_PLAN SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b163';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_TYPE', 'REV_DATE');
		if @ex > 0
		begin
			UPDATE CA_TYPE SET REV_DATE = DATEADD(MI, @timeDifferece, REV_DATE) WHERE REV_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b164';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_TASK_PLAN_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CA_TASK_PLAN_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b165';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CA_TYPE_HIST', 'REV_DATE');
		if @ex > 0
		begin
			UPDATE CA_TYPE_HIST SET REV_DATE = DATEADD(MI, @timeDifferece, REV_DATE) WHERE REV_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b166';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CALINE_CA_CO', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE CALINE_CA_CO SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b167';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CALINE_CA_CO_HIST', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE CALINE_CA_CO_HIST SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b168';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CALINE_CLS', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE CALINE_CLS SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b169';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CALINE_CLS_HIST', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE CALINE_CLS_HIST SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b170';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CALINE_CLS', 'DATE_TEAM_RECOGNIZED');
		if @ex > 0
		begin
			UPDATE CALINE_CLS SET DATE_TEAM_RECOGNIZED = DATEADD(MI, @timeDifferece, DATE_TEAM_RECOGNIZED) WHERE DATE_TEAM_RECOGNIZED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b171';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CALINE_CLS_HIST', 'DATE_TEAM_RECOGNIZED');
		if @ex > 0
		begin
			UPDATE CALINE_CLS_HIST SET DATE_TEAM_RECOGNIZED = DATEADD(MI, @timeDifferece, DATE_TEAM_RECOGNIZED) WHERE DATE_TEAM_RECOGNIZED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b172';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CALINE_D', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE CALINE_D SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b173';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CALINE_D', 'DATE_ERA_COMPLETE');
		if @ex > 0
		begin
			UPDATE CALINE_D SET DATE_ERA_COMPLETE = DATEADD(MI, @timeDifferece, DATE_ERA_COMPLETE) WHERE DATE_ERA_COMPLETE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b174';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CALINE_D', 'DATE_CONTAIN_COMPLETE');
		if @ex > 0
		begin
			UPDATE CALINE_D SET DATE_CONTAIN_COMPLETE = DATEADD(MI, @timeDifferece, DATE_CONTAIN_COMPLETE) WHERE DATE_CONTAIN_COMPLETE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b175';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CALINE_D', 'DATE_CONTAINMENT_DUE');
		if @ex > 0
		begin
			UPDATE CALINE_D SET DATE_CONTAINMENT_DUE = DATEADD(MI, @timeDifferece, DATE_CONTAINMENT_DUE) WHERE DATE_CONTAINMENT_DUE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b176';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CALINE_D', 'DATE_RISK_COMPLETED');
		if @ex > 0
		begin
			UPDATE CALINE_D SET DATE_RISK_COMPLETED = DATEADD(MI, @timeDifferece, DATE_RISK_COMPLETED) WHERE DATE_RISK_COMPLETED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b177';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CALINE_D_HIST', 'DATE_ERA_COMPLETE');
		if @ex > 0
		begin
			UPDATE CALINE_D_HIST SET DATE_ERA_COMPLETE = DATEADD(MI, @timeDifferece, DATE_ERA_COMPLETE) WHERE DATE_ERA_COMPLETE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b178';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CALINE_D_HIST', 'DATE_CONTAIN_COMPLETE');
		if @ex > 0
		begin
			UPDATE CALINE_D_HIST SET DATE_CONTAIN_COMPLETE = DATEADD(MI, @timeDifferece, DATE_CONTAIN_COMPLETE) WHERE DATE_CONTAIN_COMPLETE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b179';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CALINE_D_HIST', 'DATE_CONTAINMENT_DUE');
		if @ex > 0
		begin
			UPDATE CALINE_D_HIST SET DATE_CONTAINMENT_DUE = DATEADD(MI, @timeDifferece, DATE_CONTAINMENT_DUE) WHERE DATE_CONTAINMENT_DUE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b180';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CALINE_D_HIST', 'REVISED_DATE');
		if @ex > 0
		begin
			UPDATE CALINE_D_HIST SET REVISED_DATE = DATEADD(MI, @timeDifferece, REVISED_DATE) WHERE REVISED_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b181';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CALINE_D_HIST', 'DATE_RISK_COMPLETED');
		if @ex > 0
		begin
			UPDATE CALINE_D_HIST SET DATE_RISK_COMPLETED = DATEADD(MI, @timeDifferece, DATE_RISK_COMPLETED) WHERE DATE_RISK_COMPLETED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b182';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CFG_WORK_ORDERS_EXCLUSION', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CFG_WORK_ORDERS_EXCLUSION SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b183';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_5WHY_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_5WHY_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b184';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_5WHY_POPUP_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_5WHY_POPUP_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b185';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_APPR', 'DATETIME_APPR');
		if @ex > 0
		begin
			UPDATE CH_APPR SET DATETIME_APPR = DATEADD(MI, @timeDifferece, DATETIME_APPR) WHERE DATETIME_APPR IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b186';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_AGING', 'PREV_ACTION_DATE');
		if @ex > 0
		begin
			UPDATE CH_AGING SET PREV_ACTION_DATE = DATEADD(MI, @timeDifferece, PREV_ACTION_DATE) WHERE PREV_ACTION_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b187';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_AGING', 'ACTION_DATE');
		if @ex > 0
		begin
			UPDATE CH_AGING SET ACTION_DATE = DATEADD(MI, @timeDifferece, ACTION_DATE) WHERE ACTION_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b188';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_ATTACH_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_ATTACH_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b189';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_CCA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_CCA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b190';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_CCA_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_CCA_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b191';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_CLOSURE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_CLOSURE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b192';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_CLOSURE_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_CLOSURE_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b193';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_COMPLAINT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_COMPLAINT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b194';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_COMPLAINT_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_COMPLAINT_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b195';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_COMPLAINT_MED', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_COMPLAINT_MED SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b196';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_COMPLAINT_MED_AUDIT', 'DATE_OF_IMPLANT');
		if @ex > 0
		begin
			UPDATE CH_COMPLAINT_MED_AUDIT SET DATE_OF_IMPLANT = DATEADD(MI, @timeDifferece, DATE_OF_IMPLANT) WHERE DATE_OF_IMPLANT IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b197';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_COMPLAINT_MED_AUDIT', 'DATE_OF_EXPLANT');
		if @ex > 0
		begin
			UPDATE CH_COMPLAINT_MED_AUDIT SET DATE_OF_EXPLANT = DATEADD(MI, @timeDifferece, DATE_OF_EXPLANT) WHERE DATE_OF_EXPLANT IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b198';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_COMPLAINT_MED_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_COMPLAINT_MED_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b199';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_COMPLAINT_STD', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_COMPLAINT_STD SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b200';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_COMPLAINT_STD_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_COMPLAINT_STD_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b201';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_CONCLUSION_POPUP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_CONCLUSION_POPUP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b202';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_CONCLUSION_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_CONCLUSION_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b203';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_COST_WORK_TYPE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CH_COST_WORK_TYPE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b204';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_CUSTOM_DATA', 'DATE_VALUE');
		if @ex > 0
		begin
			UPDATE CH_CUSTOM_DATA SET DATE_VALUE = DATEADD(MI, @timeDifferece, DATE_VALUE) WHERE DATE_VALUE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b205';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_CUSTOM_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_CUSTOM_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b206';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_CUSTOMER_RETURN_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_CUSTOMER_RETURN_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b207';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_CUSTOMER_RETURN_POPUP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_CUSTOMER_RETURN_POPUP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b208';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_CUSTOMER_TYPE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CH_CUSTOMER_TYPE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b209';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_DEVICE_HISTORY_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_DEVICE_HISTORY_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b210';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_DEVICE_HISTORY_POPUP', 'MANUFACTURE_DATE');
		if @ex > 0
		begin
			UPDATE CH_DEVICE_HISTORY_POPUP SET MANUFACTURE_DATE = DATEADD(MI, @timeDifferece, MANUFACTURE_DATE) WHERE MANUFACTURE_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b211';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_DEVICE_HISTORY_POPUP', 'EXPIRATION_DATE');
		if @ex > 0
		begin
			UPDATE CH_DEVICE_HISTORY_POPUP SET EXPIRATION_DATE = DATEADD(MI, @timeDifferece, EXPIRATION_DATE) WHERE EXPIRATION_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b212';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_DEVICE_HISTORY_POPUP', 'DATE_INVEST_ASSIGNED');
		if @ex > 0
		begin
			UPDATE CH_DEVICE_HISTORY_POPUP SET DATE_INVEST_ASSIGNED = DATEADD(MI, @timeDifferece, DATE_INVEST_ASSIGNED) WHERE DATE_INVEST_ASSIGNED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b213';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_DEVICE_HISTORY_POPUP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_DEVICE_HISTORY_POPUP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b214';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_DEVICE_HISTORY_POPUP_HIST', 'MANUFACTURE_DATE');
		if @ex > 0
		begin
			UPDATE CH_DEVICE_HISTORY_POPUP_HIST SET MANUFACTURE_DATE = DATEADD(MI, @timeDifferece, MANUFACTURE_DATE) WHERE MANUFACTURE_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b215';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_DEVICE_HISTORY_POPUP_HIST', 'DATE_INVEST_ASSIGNED');
		if @ex > 0
		begin
			UPDATE CH_DEVICE_HISTORY_POPUP_HIST SET DATE_INVEST_ASSIGNED = DATEADD(MI, @timeDifferece, DATE_INVEST_ASSIGNED) WHERE DATE_INVEST_ASSIGNED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b216';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_DEVICE_HISTORY_POPUP_HIST', 'EXPIRATION_DATE');
		if @ex > 0
		begin
			UPDATE CH_DEVICE_HISTORY_POPUP_HIST SET EXPIRATION_DATE = DATEADD(MI, @timeDifferece, EXPIRATION_DATE) WHERE EXPIRATION_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b217';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_ENVIRONMENT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CH_ENVIRONMENT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b218';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_EVALUATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_EVALUATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b219';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_EVALUATION_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_EVALUATION_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b220';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_EVALUATION_MED', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_EVALUATION_MED SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b221';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_EVALUATION_MED_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_EVALUATION_MED_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b222';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_EVALUATION_STD', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_EVALUATION_STD SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b223';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_EVALUATION_STD_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_EVALUATION_STD_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b224';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_EVENT_LOCATION', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CH_EVENT_LOCATION SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b225';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION', 'CH_DATE_CREAT');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION SET CH_DATE_CREAT = DATEADD(MI, @timeDifferece, CH_DATE_CREAT) WHERE CH_DATE_CREAT IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b226';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b227';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION', 'PROCESS_DATE_NEW');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION SET PROCESS_DATE_NEW = DATEADD(MI, @timeDifferece, PROCESS_DATE_NEW) WHERE PROCESS_DATE_NEW IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b228';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION', 'CH_DATE_AWARE');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION SET CH_DATE_AWARE = DATEADD(MI, @timeDifferece, CH_DATE_AWARE) WHERE CH_DATE_AWARE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b229';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION', 'PROCESS_DATE_WC');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION SET PROCESS_DATE_WC = DATEADD(MI, @timeDifferece, PROCESS_DATE_WC) WHERE PROCESS_DATE_WC IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b230';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION', 'PROCESS_DATE_WE');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION SET PROCESS_DATE_WE = DATEADD(MI, @timeDifferece, PROCESS_DATE_WE) WHERE PROCESS_DATE_WE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b231';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION', 'PROCESS_DATE_WA');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION SET PROCESS_DATE_WA = DATEADD(MI, @timeDifferece, PROCESS_DATE_WA) WHERE PROCESS_DATE_WA IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b232';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION', 'PROCESS_DATE_WCA');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION SET PROCESS_DATE_WCA = DATEADD(MI, @timeDifferece, PROCESS_DATE_WCA) WHERE PROCESS_DATE_WCA IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b233';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION', 'PROCESS_DATE_WCL');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION SET PROCESS_DATE_WCL = DATEADD(MI, @timeDifferece, PROCESS_DATE_WCL) WHERE PROCESS_DATE_WCL IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b234';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION_AUDIT', 'CH_DATE_CREAT');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_AUDIT SET CH_DATE_CREAT = DATEADD(MI, @timeDifferece, CH_DATE_CREAT) WHERE CH_DATE_CREAT IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b235';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b236';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION_AUDIT', 'CH_DATE_AWARE');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_AUDIT SET CH_DATE_AWARE = DATEADD(MI, @timeDifferece, CH_DATE_AWARE) WHERE CH_DATE_AWARE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b237';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b238';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION_AUDIT', 'PROCESS_DATE_NEW');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_AUDIT SET PROCESS_DATE_NEW = DATEADD(MI, @timeDifferece, PROCESS_DATE_NEW) WHERE PROCESS_DATE_NEW IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b239';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION_AUDIT', 'PROCESS_DATE_WC');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_AUDIT SET PROCESS_DATE_WC = DATEADD(MI, @timeDifferece, PROCESS_DATE_WC) WHERE PROCESS_DATE_WC IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b240';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION_AUDIT', 'PROCESS_DATE_WE');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_AUDIT SET PROCESS_DATE_WE = DATEADD(MI, @timeDifferece, PROCESS_DATE_WE) WHERE PROCESS_DATE_WE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b241';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION_AUDIT', 'PROCESS_DATE_WA');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_AUDIT SET PROCESS_DATE_WA = DATEADD(MI, @timeDifferece, PROCESS_DATE_WA) WHERE PROCESS_DATE_WA IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b242';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION_AUDIT', 'PROCESS_DATE_WCA');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_AUDIT SET PROCESS_DATE_WCA = DATEADD(MI, @timeDifferece, PROCESS_DATE_WCA) WHERE PROCESS_DATE_WCA IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b243';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION_AUDIT', 'PROCESS_DATE_WCL');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_AUDIT SET PROCESS_DATE_WCL = DATEADD(MI, @timeDifferece, PROCESS_DATE_WCL) WHERE PROCESS_DATE_WCL IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b244';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION_MED', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_MED SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b245';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION_MED_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_MED_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b246';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION_AUDIT', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_AUDIT SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b247';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION_STD', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_STD SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b248';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IDENTIFICATION_STD_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_IDENTIFICATION_STD_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b249';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IMPLANT_REPORT_TYPE_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_REPORT_TYPE_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b250';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IMPLANT_REPORT_TYPE_POPUP', 'EU_MDV_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_REPORT_TYPE_POPUP SET EU_MDV_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, EU_MDV_DATE_REPORTABLE) WHERE EU_MDV_DATE_REPORTABLE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b251';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IMPLANT_REPORT_TYPE_POPUP', 'US_FDA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_REPORT_TYPE_POPUP SET US_FDA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, US_FDA_DATE_REPORTABLE) WHERE US_FDA_DATE_REPORTABLE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b252';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IMPLANT_REPORT_TYPE_POPUP', 'JAPAN_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_REPORT_TYPE_POPUP SET JAPAN_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, JAPAN_DATE_REPORTABLE) WHERE JAPAN_DATE_REPORTABLE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b253';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IMPLANT_REPORT_TYPE_POPUP', 'CANADA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_REPORT_TYPE_POPUP SET CANADA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, CANADA_DATE_REPORTABLE) WHERE CANADA_DATE_REPORTABLE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b254';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IMPLANT_RPT_TYPE_POP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_RPT_TYPE_POP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b255';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IMPLANT_RPT_TYPE_POP_HIST', 'US_FDA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_RPT_TYPE_POP_HIST SET US_FDA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, US_FDA_DATE_REPORTABLE) WHERE US_FDA_DATE_REPORTABLE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b256';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IMPLANT_REPORT_TYPE_POPUP', 'AUSTRALIA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_REPORT_TYPE_POPUP SET AUSTRALIA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, AUSTRALIA_DATE_REPORTABLE) WHERE AUSTRALIA_DATE_REPORTABLE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b257';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IMPLANT_RPT_TYPE_POP_HIST', 'CANADA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_RPT_TYPE_POP_HIST SET CANADA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, CANADA_DATE_REPORTABLE) WHERE CANADA_DATE_REPORTABLE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b258';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IMPLANT_RPT_TYPE_POP_HIST', 'JAPAN_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_RPT_TYPE_POP_HIST SET JAPAN_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, JAPAN_DATE_REPORTABLE) WHERE JAPAN_DATE_REPORTABLE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b259';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IMPLANT_RPT_TYPE_POP_HIST', 'EU_MDV_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_RPT_TYPE_POP_HIST SET EU_MDV_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, EU_MDV_DATE_REPORTABLE) WHERE EU_MDV_DATE_REPORTABLE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b260';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_IMPLANT_RPT_TYPE_POP_HIST', 'AUSTRALIA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_IMPLANT_RPT_TYPE_POP_HIST SET AUSTRALIA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, AUSTRALIA_DATE_REPORTABLE) WHERE AUSTRALIA_DATE_REPORTABLE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b261';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_MARINE_LOCATION_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_MARINE_LOCATION_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b262';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_MANUFACTURER_SITE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CH_MANUFACTURER_SITE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b263';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_PRODUCT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_PRODUCT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b264';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_PRODUCT_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_PRODUCT_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b265';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_PRODUCT_GROUP', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CH_PRODUCT_GROUP SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b266';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_PRODUCT_MED', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_PRODUCT_MED SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b267';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_PRODUCT_MED_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_PRODUCT_MED_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b268';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_PRODUCT_STD', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_PRODUCT_STD SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b269';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_PRODUCT_STD_AUDIT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_PRODUCT_STD_AUDIT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b270';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_PRODUCT_SUBGROUP', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CH_PRODUCT_SUBGROUP SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b271';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b272';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP', 'EU_MDV_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP SET EU_MDV_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, EU_MDV_DATE_REPORTABLE) WHERE EU_MDV_DATE_REPORTABLE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b273';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP', 'CANADA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP SET CANADA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, CANADA_DATE_REPORTABLE) WHERE CANADA_DATE_REPORTABLE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b274';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP', 'JAPAN_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP SET JAPAN_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, JAPAN_DATE_REPORTABLE) WHERE JAPAN_DATE_REPORTABLE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b275';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP', 'AUSTRALIA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP SET AUSTRALIA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, AUSTRALIA_DATE_REPORTABLE) WHERE AUSTRALIA_DATE_REPORTABLE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b276';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP_HIST', 'US_FDA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP_HIST SET US_FDA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, US_FDA_DATE_REPORTABLE) WHERE US_FDA_DATE_REPORTABLE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b277';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b278';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP_HIST', 'EU_MDV_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP_HIST SET EU_MDV_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, EU_MDV_DATE_REPORTABLE) WHERE EU_MDV_DATE_REPORTABLE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b279';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP_HIST', 'CANADA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP_HIST SET CANADA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, CANADA_DATE_REPORTABLE) WHERE CANADA_DATE_REPORTABLE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b280';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP_HIST', 'JAPAN_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP_HIST SET JAPAN_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, JAPAN_DATE_REPORTABLE) WHERE JAPAN_DATE_REPORTABLE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b281';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP', 'US_FDA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP SET US_FDA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, US_FDA_DATE_REPORTABLE) WHERE US_FDA_DATE_REPORTABLE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b282';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_REPORT_TYPE_POPUP_HIST', 'AUSTRALIA_DATE_REPORTABLE');
		if @ex > 0
		begin
			UPDATE CH_REPORT_TYPE_POPUP_HIST SET AUSTRALIA_DATE_REPORTABLE = DATEADD(MI, @timeDifferece, AUSTRALIA_DATE_REPORTABLE) WHERE AUSTRALIA_DATE_REPORTABLE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b283';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_SOURCE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CH_SOURCE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b284';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_SUBSCRIPTION_RELATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_SUBSCRIPTION_RELATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b285';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_TYPE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CH_TYPE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b286';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_WARRANTY_POPUP', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_WARRANTY_POPUP SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b287';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CH_WARRANTY_POPUP_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CH_WARRANTY_POPUP_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b288';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CONDTNL_FRMT_EMAIL_RCPNT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE CONDTNL_FRMT_EMAIL_RCPNT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b289';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT', 'CA_DATE_CREAT');
		if @ex > 0
		begin
			UPDATE CORRECT SET CA_DATE_CREAT = DATEADD(MI, @timeDifferece, CA_DATE_CREAT) WHERE CA_DATE_CREAT IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b290';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CORRECT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b291';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT', 'FLW_DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CORRECT SET FLW_DATE_MODIFIED = DATEADD(MI, @timeDifferece, FLW_DATE_MODIFIED) WHERE FLW_DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b292';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT', 'PROCESS_DATE_DIS');
		if @ex > 0
		begin
			UPDATE CORRECT SET PROCESS_DATE_DIS = DATEADD(MI, @timeDifferece, PROCESS_DATE_DIS) WHERE PROCESS_DATE_DIS IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b293';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT', 'PROCESS_DATE_CCA');
		if @ex > 0
		begin
			UPDATE CORRECT SET PROCESS_DATE_CCA = DATEADD(MI, @timeDifferece, PROCESS_DATE_CCA) WHERE PROCESS_DATE_CCA IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b294';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT', 'PROCESS_DATE_APPR');
		if @ex > 0
		begin
			UPDATE CORRECT SET PROCESS_DATE_APPR = DATEADD(MI, @timeDifferece, PROCESS_DATE_APPR) WHERE PROCESS_DATE_APPR IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b295';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT', 'PROCESS_DATE_FLW');
		if @ex > 0
		begin
			UPDATE CORRECT SET PROCESS_DATE_FLW = DATEADD(MI, @timeDifferece, PROCESS_DATE_FLW) WHERE PROCESS_DATE_FLW IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b296';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT', 'PROCESS_DATE_CLS');
		if @ex > 0
		begin
			UPDATE CORRECT SET PROCESS_DATE_CLS = DATEADD(MI, @timeDifferece, PROCESS_DATE_CLS) WHERE PROCESS_DATE_CLS IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b297';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT', 'DATE_RESPONSE_RECEIVED');
		if @ex > 0
		begin
			UPDATE CORRECT SET DATE_RESPONSE_RECEIVED = DATEADD(MI, @timeDifferece, DATE_RESPONSE_RECEIVED) WHERE DATE_RESPONSE_RECEIVED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b298';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT_HIST', 'CA_DATE_CREAT');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET CA_DATE_CREAT = DATEADD(MI, @timeDifferece, CA_DATE_CREAT) WHERE CA_DATE_CREAT IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b299';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT_HIST', 'CA_DATE_REQ');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET CA_DATE_REQ = DATEADD(MI, @timeDifferece, CA_DATE_REQ) WHERE CA_DATE_REQ IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b300';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT_HIST', 'CA_FLW_DATE');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET CA_FLW_DATE = DATEADD(MI, @timeDifferece, CA_FLW_DATE) WHERE CA_FLW_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b301';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b302';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT_HIST', 'FLW_DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET FLW_DATE_MODIFIED = DATEADD(MI, @timeDifferece, FLW_DATE_MODIFIED) WHERE FLW_DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b303';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT_HIST', 'PROCESS_DATE_DIS');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET PROCESS_DATE_DIS = DATEADD(MI, @timeDifferece, PROCESS_DATE_DIS) WHERE PROCESS_DATE_DIS IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b304';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT_HIST', 'PROCESS_DATE_CCA');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET PROCESS_DATE_CCA = DATEADD(MI, @timeDifferece, PROCESS_DATE_CCA) WHERE PROCESS_DATE_CCA IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b305';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT_HIST', 'PROCESS_DATE_APPR');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET PROCESS_DATE_APPR = DATEADD(MI, @timeDifferece, PROCESS_DATE_APPR) WHERE PROCESS_DATE_APPR IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b306';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT_HIST', 'PROCESS_DATE_FLW');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET PROCESS_DATE_FLW = DATEADD(MI, @timeDifferece, PROCESS_DATE_FLW) WHERE PROCESS_DATE_FLW IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b307';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT_HIST', 'PROCESS_DATE_CLS');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET PROCESS_DATE_CLS = DATEADD(MI, @timeDifferece, PROCESS_DATE_CLS) WHERE PROCESS_DATE_CLS IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b308';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT_HIST', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b309';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT_HIST', 'DATE_RESPONSE_RECEIVED');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET DATE_RESPONSE_RECEIVED = DATEADD(MI, @timeDifferece, DATE_RESPONSE_RECEIVED) WHERE DATE_RESPONSE_RECEIVED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b310';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT_HIST', 'DATE_PCA_VERIFIED');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET DATE_PCA_VERIFIED = DATEADD(MI, @timeDifferece, DATE_PCA_VERIFIED) WHERE DATE_PCA_VERIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b311';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('CORRECT_HIST', 'DATE_EFFECT_VERIFIED');
		if @ex > 0
		begin
			UPDATE CORRECT_HIST SET DATE_EFFECT_VERIFIED = DATEADD(MI, @timeDifferece, DATE_EFFECT_VERIFIED) WHERE DATE_EFFECT_VERIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b312';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DATA_SEGMENT_SUP_OVERRIDE', 'DATE_APPROVED');
		if @ex > 0
		begin
			UPDATE DATA_SEGMENT_SUP_OVERRIDE SET DATE_APPROVED = DATEADD(MI, @timeDifferece, DATE_APPROVED) WHERE DATE_APPROVED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b313';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_AGING', 'ACTION_DATE');
		if @ex > 0
		begin
			UPDATE DM_AGING SET ACTION_DATE = DATEADD(MI, @timeDifferece, ACTION_DATE) WHERE ACTION_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b314';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_AGING', 'PREV_ACTION_DATE');
		if @ex > 0
		begin
			UPDATE DM_AGING SET PREV_ACTION_DATE = DATEADD(MI, @timeDifferece, PREV_ACTION_DATE) WHERE PREV_ACTION_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b315';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_CHILD_DOCS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE DM_CHILD_DOCS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b316';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_CHILD_DOCS_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE DM_CHILD_DOCS_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b317';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_APPR', 'DATETIME_APPR');
		if @ex > 0
		begin
			UPDATE DM_APPR SET DATETIME_APPR = DATEADD(MI, @timeDifferece, DATETIME_APPR) WHERE DATETIME_APPR IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b318';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_CATEGORY_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE DM_CATEGORY_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b319';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_CUSTOM_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE DM_CUSTOM_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b320';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT', 'DATE_CHECKEDOUT');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET DATE_CHECKEDOUT = DATEADD(MI, @timeDifferece, DATE_CHECKEDOUT) WHERE DATE_CHECKEDOUT IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b321';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b322';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT', 'DATE_VERIFIED');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET DATE_VERIFIED = DATEADD(MI, @timeDifferece, DATE_VERIFIED) WHERE DATE_VERIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b323';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT', 'DOC_REVIEW_DATE');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET DOC_REVIEW_DATE = DATEADD(MI, @timeDifferece, DOC_REVIEW_DATE) WHERE DOC_REVIEW_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b324';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b325';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT', 'DATE_CREATE');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET DATE_CREATE = DATEADD(MI, @timeDifferece, DATE_CREATE) WHERE DATE_CREATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b326';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT', 'DATE_RELEASED');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET DATE_RELEASED = DATEADD(MI, @timeDifferece, DATE_RELEASED) WHERE DATE_RELEASED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b327';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT', 'DATE_MODIFIED_SECONDARY');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET DATE_MODIFIED_SECONDARY = DATEADD(MI, @timeDifferece, DATE_MODIFIED_SECONDARY) WHERE DATE_MODIFIED_SECONDARY IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b328';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT', 'DATE_CREATE_SECONDARY');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET DATE_CREATE_SECONDARY = DATEADD(MI, @timeDifferece, DATE_CREATE_SECONDARY) WHERE DATE_CREATE_SECONDARY IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b329';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT', 'DATE_FILE_MODIFIED_PRIMARY');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET DATE_FILE_MODIFIED_PRIMARY = DATEADD(MI, @timeDifferece, DATE_FILE_MODIFIED_PRIMARY) WHERE DATE_FILE_MODIFIED_PRIMARY IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b330';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT', 'DATE_FILE_MODIFIED_SECONDARY');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET DATE_FILE_MODIFIED_SECONDARY = DATEADD(MI, @timeDifferece, DATE_FILE_MODIFIED_SECONDARY) WHERE DATE_FILE_MODIFIED_SECONDARY IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b331';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT', 'DATE_CHECKEDIN');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT SET DATE_CHECKEDIN = DATEADD(MI, @timeDifferece, DATE_CHECKEDIN) WHERE DATE_CHECKEDIN IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b332';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'DATE_CHECKEDOUT');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET DATE_CHECKEDOUT = DATEADD(MI, @timeDifferece, DATE_CHECKEDOUT) WHERE DATE_CHECKEDOUT IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b333';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b334';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'DATE_VERIFIED');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET DATE_VERIFIED = DATEADD(MI, @timeDifferece, DATE_VERIFIED) WHERE DATE_VERIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b335';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'DOC_REVIEW_DATE');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET DOC_REVIEW_DATE = DATEADD(MI, @timeDifferece, DOC_REVIEW_DATE) WHERE DOC_REVIEW_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b336';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'DATE_RELEASED');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET DATE_RELEASED = DATEADD(MI, @timeDifferece, DATE_RELEASED) WHERE DATE_RELEASED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b337';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'DATE_CREATE');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET DATE_CREATE = DATEADD(MI, @timeDifferece, DATE_CREATE) WHERE DATE_CREATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b338';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'DATE_MODIFIED_SECONDARY');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET DATE_MODIFIED_SECONDARY = DATEADD(MI, @timeDifferece, DATE_MODIFIED_SECONDARY) WHERE DATE_MODIFIED_SECONDARY IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b339';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'DATE_CREATE_SECONDARY');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET DATE_CREATE_SECONDARY = DATEADD(MI, @timeDifferece, DATE_CREATE_SECONDARY) WHERE DATE_CREATE_SECONDARY IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b340';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'DATE_FILE_MODIFIED_PRIMARY');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET DATE_FILE_MODIFIED_PRIMARY = DATEADD(MI, @timeDifferece, DATE_FILE_MODIFIED_PRIMARY) WHERE DATE_FILE_MODIFIED_PRIMARY IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b341';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b342';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'DATE_FILE_MODIFIED_SECONDARY');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET DATE_FILE_MODIFIED_SECONDARY = DATEADD(MI, @timeDifferece, DATE_FILE_MODIFIED_SECONDARY) WHERE DATE_FILE_MODIFIED_SECONDARY IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b343';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_DOCUMENT_HIST', 'DATE_CHECKEDIN');
		if @ex > 0
		begin
			UPDATE DM_DOCUMENT_HIST SET DATE_CHECKEDIN = DATEADD(MI, @timeDifferece, DATE_CHECKEDIN) WHERE DATE_CHECKEDIN IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b344';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_PROCESS_REPORT_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE DM_PROCESS_REPORT_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b345';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_RELEASED', 'DATE_RELEASED');
		if @ex > 0
		begin
			UPDATE DM_RELEASED SET DATE_RELEASED = DATEADD(MI, @timeDifferece, DATE_RELEASED) WHERE DATE_RELEASED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b346';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_REPOSITORY', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE DM_REPOSITORY SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b347';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_SUBSCRIPTION_RELATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE DM_SUBSCRIPTION_RELATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b348';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_TYPE', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE DM_TYPE SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b349';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('DM_TYPE_HIST', 'REVISION_DATE');
		if @ex > 0
		begin
			UPDATE DM_TYPE_HIST SET REVISION_DATE = DATEADD(MI, @timeDifferece, REVISION_DATE) WHERE REVISION_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b350';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_AGING', 'ACTION_DATE');
		if @ex > 0
		begin
			UPDATE FME_AGING SET ACTION_DATE = DATEADD(MI, @timeDifferece, ACTION_DATE) WHERE ACTION_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b351';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_AGING', 'PREV_ACTION_DATE');
		if @ex > 0
		begin
			UPDATE FME_AGING SET PREV_ACTION_DATE = DATEADD(MI, @timeDifferece, PREV_ACTION_DATE) WHERE PREV_ACTION_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b352';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_APPR', 'DATETIME_APPR');
		if @ex > 0
		begin
			UPDATE FME_APPR SET DATETIME_APPR = DATEADD(MI, @timeDifferece, DATETIME_APPR) WHERE DATETIME_APPR IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b353';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_APPROVALS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE FME_APPROVALS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b354';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_CUSTOM_DATA', 'DATE_VALUE');
		if @ex > 0
		begin
			UPDATE FME_CUSTOM_DATA SET DATE_VALUE = DATEADD(MI, @timeDifferece, DATE_VALUE) WHERE DATE_VALUE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b355';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_CUSTOM_DATA', 'START_TIME');
		if @ex > 0
		begin
			UPDATE FME_CUSTOM_DATA SET START_TIME = DATEADD(MI, @timeDifferece, START_TIME) WHERE START_TIME IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b356';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_DETECTION_CONTROL', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE FME_DETECTION_CONTROL SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b357';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_CUSTOM_DATA', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE FME_CUSTOM_DATA SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b358';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_CUSTOM_DATA', 'END_TIME');
		if @ex > 0
		begin
			UPDATE FME_CUSTOM_DATA SET END_TIME = DATEADD(MI, @timeDifferece, END_TIME) WHERE END_TIME IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b359';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_FAILURE_MODE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE FME_FAILURE_MODE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b360';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_PREVENTION_CONTROL', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE FME_PREVENTION_CONTROL SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b361';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_RECORD', 'FME_DATE_CREAT');
		if @ex > 0
		begin
			UPDATE FME_RECORD SET FME_DATE_CREAT = DATEADD(MI, @timeDifferece, FME_DATE_CREAT) WHERE FME_DATE_CREAT IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b362';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_RECORD', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE FME_RECORD SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b363';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_RECORD', 'DUE_DATE');
		if @ex > 0
		begin
			UPDATE FME_RECORD SET DUE_DATE = DATEADD(MI, @timeDifferece, DUE_DATE) WHERE DUE_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b364';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_RECORD', 'FME_EXTENSION');
		if @ex > 0
		begin
			UPDATE FME_RECORD SET FME_EXTENSION = DATEADD(MI, @timeDifferece, FME_EXTENSION) WHERE FME_EXTENSION IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b365';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_RECORD', 'PROCESS_DATE_WP');
		if @ex > 0
		begin
			UPDATE FME_RECORD SET PROCESS_DATE_WP = DATEADD(MI, @timeDifferece, PROCESS_DATE_WP) WHERE PROCESS_DATE_WP IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b366';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_RECORD', 'PROCESS_DATE_CLS');
		if @ex > 0
		begin
			UPDATE FME_RECORD SET PROCESS_DATE_CLS = DATEADD(MI, @timeDifferece, PROCESS_DATE_CLS) WHERE PROCESS_DATE_CLS IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b367';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_RECORD', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE FME_RECORD SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b368';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_RECORD', 'PROCESS_DATE_APPR');
		if @ex > 0
		begin
			UPDATE FME_RECORD SET PROCESS_DATE_APPR = DATEADD(MI, @timeDifferece, PROCESS_DATE_APPR) WHERE PROCESS_DATE_APPR IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b369';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_RECORD_HIST', 'FME_DATE_CREAT');
		if @ex > 0
		begin
			UPDATE FME_RECORD_HIST SET FME_DATE_CREAT = DATEADD(MI, @timeDifferece, FME_DATE_CREAT) WHERE FME_DATE_CREAT IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b370';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_RECORD_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE FME_RECORD_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b371';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_RECORD', 'PROCESS_DATE_WCL');
		if @ex > 0
		begin
			UPDATE FME_RECORD SET PROCESS_DATE_WCL = DATEADD(MI, @timeDifferece, PROCESS_DATE_WCL) WHERE PROCESS_DATE_WCL IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b372';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_RECORD_HIST', 'PROCESS_DATE_WP');
		if @ex > 0
		begin
			UPDATE FME_RECORD_HIST SET PROCESS_DATE_WP = DATEADD(MI, @timeDifferece, PROCESS_DATE_WP) WHERE PROCESS_DATE_WP IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b373';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_RECORD_HIST', 'DUE_DATE');
		if @ex > 0
		begin
			UPDATE FME_RECORD_HIST SET DUE_DATE = DATEADD(MI, @timeDifferece, DUE_DATE) WHERE DUE_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b374';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_RECORD_HIST', 'PROCESS_DATE_WCL');
		if @ex > 0
		begin
			UPDATE FME_RECORD_HIST SET PROCESS_DATE_WCL = DATEADD(MI, @timeDifferece, PROCESS_DATE_WCL) WHERE PROCESS_DATE_WCL IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b375';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_RECORD_HIST', 'PROCESS_DATE_APPR');
		if @ex > 0
		begin
			UPDATE FME_RECORD_HIST SET PROCESS_DATE_APPR = DATEADD(MI, @timeDifferece, PROCESS_DATE_APPR) WHERE PROCESS_DATE_APPR IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b376';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_RECORD_HIST', 'PROCESS_DATE_CLS');
		if @ex > 0
		begin
			UPDATE FME_RECORD_HIST SET PROCESS_DATE_CLS = DATEADD(MI, @timeDifferece, PROCESS_DATE_CLS) WHERE PROCESS_DATE_CLS IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b377';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_RECORD_HIST', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE FME_RECORD_HIST SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b378';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_TASK_PLAN', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b379';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_SUBSCRIPTION_RELATION', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE FME_SUBSCRIPTION_RELATION SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b380';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_TASK_PLAN', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b381';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_TASK_PLAN', 'DATE_ACTION_DUE');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN SET DATE_ACTION_DUE = DATEADD(MI, @timeDifferece, DATE_ACTION_DUE) WHERE DATE_ACTION_DUE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b382';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_TASK_PLAN', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b383';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_RECORD_HIST', 'FME_EXTENSION');
		if @ex > 0
		begin
			UPDATE FME_RECORD_HIST SET FME_EXTENSION = DATEADD(MI, @timeDifferece, FME_EXTENSION) WHERE FME_EXTENSION IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b384';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_TASK_PLAN_HIST', 'DATE_COMPLETED');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN_HIST SET DATE_COMPLETED = DATEADD(MI, @timeDifferece, DATE_COMPLETED) WHERE DATE_COMPLETED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b385';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_TASK_PLAN', 'LAST_ESC_DATE');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN SET LAST_ESC_DATE = DATEADD(MI, @timeDifferece, LAST_ESC_DATE) WHERE LAST_ESC_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b386';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_TASK_PLAN_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b387';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_TASK_PLAN_HIST', 'DATE_ACTION_DUE');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN_HIST SET DATE_ACTION_DUE = DATEADD(MI, @timeDifferece, DATE_ACTION_DUE) WHERE DATE_ACTION_DUE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b388';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_TASK_PLAN', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b389';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_TASK_PLAN_HIST', 'LAST_ESC_DATE');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN_HIST SET LAST_ESC_DATE = DATEADD(MI, @timeDifferece, LAST_ESC_DATE) WHERE LAST_ESC_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b390';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_TASK_PLAN_HIST', 'NEXT_ESC_DATE');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN_HIST SET NEXT_ESC_DATE = DATEADD(MI, @timeDifferece, NEXT_ESC_DATE) WHERE NEXT_ESC_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b391';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_TASK_PLAN_HIST', 'DATE_EXTENDED');
		if @ex > 0
		begin
			UPDATE FME_TASK_PLAN_HIST SET DATE_EXTENDED = DATEADD(MI, @timeDifferece, DATE_EXTENDED) WHERE DATE_EXTENDED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b392';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_TYPE_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE FME_TYPE_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b393';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_ACTION_CODES', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_ACTION_CODES SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b394';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('FME_TYPE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE FME_TYPE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b395';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_AGENT_LOG_DETAIL', 'LOG_DATE');
		if @ex > 0
		begin
			UPDATE G_AGENT_LOG_DETAIL SET LOG_DATE = DATEADD(MI, @timeDifferece, LOG_DATE) WHERE LOG_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b396';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_AGENT_SERVERS_V', 'LAST_ACTIVE_TIME');
		if @ex > 0
		begin
			UPDATE G_AGENT_SERVERS_V SET LAST_ACTIVE_TIME = DATEADD(MI, @timeDifferece, LAST_ACTIVE_TIME) WHERE LAST_ACTIVE_TIME IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b397';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_AGENT_SERVICE_TO_SERVER', 'LAST_ACTIVE_TIME');
		if @ex > 0
		begin
			UPDATE G_AGENT_SERVICE_TO_SERVER SET LAST_ACTIVE_TIME = DATEADD(MI, @timeDifferece, LAST_ACTIVE_TIME) WHERE LAST_ACTIVE_TIME IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b398';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_AGENT_STATUS', 'NEXT_START_TIME');
		if @ex > 0
		begin
			UPDATE G_AGENT_STATUS SET NEXT_START_TIME = DATEADD(MI, @timeDifferece, NEXT_START_TIME) WHERE NEXT_START_TIME IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b399';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_AGENT_STATUS', 'LAST_RUN_TIME');
		if @ex > 0
		begin
			UPDATE G_AGENT_STATUS SET LAST_RUN_TIME = DATEADD(MI, @timeDifferece, LAST_RUN_TIME) WHERE LAST_RUN_TIME IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b400';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_AGENT_OPTIONS', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_AGENT_OPTIONS SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b401';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_ALT_ITEM', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_ALT_ITEM SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b402';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_ALT_ITEM', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_ALT_ITEM SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b403';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_APP_CLASS', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_APP_CLASS SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b404';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_APPR_GROUPS_TO_LOGIN_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_APPR_GROUPS_TO_LOGIN_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b405';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_AQL_SAMPLE_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_AQL_SAMPLE_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b406';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_ATTACH_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_ATTACH_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b407';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_APPR_REJECT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_APPR_REJECT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b408';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_AUDIT', 'LOGIN_TIME');
		if @ex > 0
		begin
			UPDATE G_AUDIT SET LOGIN_TIME = DATEADD(MI, @timeDifferece, LOGIN_TIME) WHERE LOGIN_TIME IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b409';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_AUDIT', 'LAST_PING_TIME');
		if @ex > 0
		begin
			UPDATE G_AUDIT SET LAST_PING_TIME = DATEADD(MI, @timeDifferece, LAST_PING_TIME) WHERE LAST_PING_TIME IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b410';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_AUDIT_HOURLY_CNT', 'DATE_HOUR');
		if @ex > 0
		begin
			UPDATE G_AUDIT_HOURLY_CNT SET DATE_HOUR = DATEADD(MI, @timeDifferece, DATE_HOUR) WHERE DATE_HOUR IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b411';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_AUTO_LEVEL_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_AUTO_LEVEL_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b412';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_BIN_LOCATION_CODES', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_BIN_LOCATION_CODES SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b413';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_BUSINESS_UNIT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_BUSINESS_UNIT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b414';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_CA_CODE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_CA_CODE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b415';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_CATEGORY', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_CATEGORY SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b416';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_CAUSE_CODES', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_CAUSE_CODES SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b417';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_AUDIT', 'LOGOUT_TIME');
		if @ex > 0
		begin
			UPDATE G_AUDIT SET LOGOUT_TIME = DATEADD(MI, @timeDifferece, LOGOUT_TIME) WHERE LOGOUT_TIME IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b418';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_CHAR_MANAGEMENT', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_CHAR_MANAGEMENT SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b419';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_DRAWING', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_CHAR_MANAGEMENT_DRAWING SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b420';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_CHAR_MANAGEMENT_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b421';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_CHAR_MNGMNT_BUBBLES_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_CHAR_MNGMNT_BUBBLES_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b422';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_CHAR_MNGMNT_BUBBLES', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_CHAR_MNGMNT_BUBBLES SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b423';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_CLAUSE_CODE', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_CLAUSE_CODE SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b424';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_COMM_CODE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_COMM_CODE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b425';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_COMM_CODE', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_COMM_CODE SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b426';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_CONTRACT', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_CONTRACT SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b427';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_DASHBOARD_CHART', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_DASHBOARD_CHART SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b428';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_DASHBOARD_CONFIG', 'NEXT_START_TIME');
		if @ex > 0
		begin
			UPDATE G_DASHBOARD_CONFIG SET NEXT_START_TIME = DATEADD(MI, @timeDifferece, NEXT_START_TIME) WHERE NEXT_START_TIME IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b429';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_DASHBOARD_CONFIG_WEB', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_DASHBOARD_CONFIG_WEB SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b430';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_DASHBOARD_CONFIG_WEB', 'LAST_RUN_TIME');
		if @ex > 0
		begin
			UPDATE G_DASHBOARD_CONFIG_WEB SET LAST_RUN_TIME = DATEADD(MI, @timeDifferece, LAST_RUN_TIME) WHERE LAST_RUN_TIME IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b431';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_DASHBOARD_CONFIG_WEB', 'NEXT_START_TIME');
		if @ex > 0
		begin
			UPDATE G_DASHBOARD_CONFIG_WEB SET NEXT_START_TIME = DATEADD(MI, @timeDifferece, NEXT_START_TIME) WHERE NEXT_START_TIME IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b432';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_DASHBOARD_VALUE', 'SNAPSHOT_DATETIME');
		if @ex > 0
		begin
			UPDATE G_DASHBOARD_VALUE SET SNAPSHOT_DATETIME = DATEADD(MI, @timeDifferece, SNAPSHOT_DATETIME) WHERE SNAPSHOT_DATETIME IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b433';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_DASHBOARD_VALUE_WEB', 'SNAPSHOT_DATETIME');
		if @ex > 0
		begin
			UPDATE G_DASHBOARD_VALUE_WEB SET SNAPSHOT_DATETIME = DATEADD(MI, @timeDifferece, SNAPSHOT_DATETIME) WHERE SNAPSHOT_DATETIME IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b434';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_DEFECT_CODES', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_DEFECT_CODES SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b435';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_COUNTRY_CODE', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_COUNTRY_CODE SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b436';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_DEFECT_LOCATION', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_DEFECT_LOCATION SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b437';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_DEPARTMENT_TO_APROVALS_EXT', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_DEPARTMENT_TO_APROVALS_EXT SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b438';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_DEPARTMENTS', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_DEPARTMENTS SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b439';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_DEPARTMENTS', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_DEPARTMENTS SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b440';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_DESIGN_AUTHORITY', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_DESIGN_AUTHORITY SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b441';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_DLL_FORMS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_DLL_FORMS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b442';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_DISP_CODES', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_DISP_CODES SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b443';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_DM_CUSTOMER_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_DM_CUSTOMER_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b444';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_DM_ITEM_MASTER_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_DM_ITEM_MASTER_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b445';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_DM_VENDOR_REL', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_DM_VENDOR_REL SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b446';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_DM_VENDOR_REL_HIST', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_DM_VENDOR_REL_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b447';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_DPM_RESULTS', 'CALC_DATE');
		if @ex > 0
		begin
			UPDATE G_DPM_RESULTS SET CALC_DATE = DATEADD(MI, @timeDifferece, CALC_DATE) WHERE CALC_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b448';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_EMAIL_MSG', 'ENTERED_DATE');
		if @ex > 0
		begin
			UPDATE G_EMAIL_MSG SET ENTERED_DATE = DATEADD(MI, @timeDifferece, ENTERED_DATE) WHERE ENTERED_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b449';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_EMAIL_MSG_WEB', 'ENTERED_DATE');
		if @ex > 0
		begin
			UPDATE G_EMAIL_MSG_WEB SET ENTERED_DATE = DATEADD(MI, @timeDifferece, ENTERED_DATE) WHERE ENTERED_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b450';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_EMAIL_MSG_WEB', 'SENT_DATE');
		if @ex > 0
		begin
			UPDATE G_EMAIL_MSG_WEB SET SENT_DATE = DATEADD(MI, @timeDifferece, SENT_DATE) WHERE SENT_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b451';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_CUSTOMER', 'HOST_LAST_IMPORT_DATE');
		if @ex > 0
		begin
			UPDATE G_CUSTOMER SET HOST_LAST_IMPORT_DATE = DATEADD(MI, @timeDifferece, HOST_LAST_IMPORT_DATE) WHERE HOST_LAST_IMPORT_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b452';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_DASHBOARD_CONFIG', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_DASHBOARD_CONFIG SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b453';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_DASHBOARD_CONFIG', 'LAST_RUN_TIME');
		if @ex > 0
		begin
			UPDATE G_DASHBOARD_CONFIG SET LAST_RUN_TIME = DATEADD(MI, @timeDifferece, LAST_RUN_TIME) WHERE LAST_RUN_TIME IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b454';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_FACTORY_CODE', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_FACTORY_CODE SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b455';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_FINDING_CODES', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_FINDING_CODES SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b456';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_FRACAS_IDENTIFIER', 'DATE_REVISED');
		if @ex > 0
		begin
			UPDATE G_FRACAS_IDENTIFIER SET DATE_REVISED = DATEADD(MI, @timeDifferece, DATE_REVISED) WHERE DATE_REVISED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b457';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_HOST_ERRORS', 'TRANSACTION_DATE');
		if @ex > 0
		begin
			UPDATE G_HOST_ERRORS SET TRANSACTION_DATE = DATEADD(MI, @timeDifferece, TRANSACTION_DATE) WHERE TRANSACTION_DATE IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;

    set @currentFileName = 'm210903b458';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('G_HOST_RECEIVER_STATUS', 'DATE_MODIFIED');
		if @ex > 0
		begin
			UPDATE G_HOST_RECEIVER_STATUS SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
		end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;



	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
