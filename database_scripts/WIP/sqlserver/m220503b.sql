/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Noah Ratzburg	
       date: 05/03/2022
   versions: 10.0.0.17
      issue: TWJ-7724
       desc: Populating TCM_PWADMIN and CM_PWADMIN tables with default values.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220503b'

DECLARE @BusinessUnit NVARCHAR(3);
DECLARE @SecurityGroup NVARCHAR(10);
DECLARE @AcSecurityGroup CURSOR;

execute @res = update_begin_step @p_update_file_name = @filename, @p_version = '10.0.0.17';
if @res = 1;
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

	SET @AcSecurityGroup = CURSOR FOR
	select BUSINESS_UNIT, SECURITY_GROUP FROM AC_SECURITY_GROUP;
	
	OPEN @AcSecurityGroup
	
	FETCH NEXT FROM @AcSecurityGroup INTO @BusinessUnit, @SecurityGroup;
	WHILE @@FETCH_STATUS = 0
	BEGIN
		
		IF NOT EXISTS(SELECT * FROM CM_PWADMIN WHERE BUSINESS_UNIT = @BusinessUnit AND SECURITY_GROUP = @SecurityGroup)
		BEGIN
			INSERT INTO CM_PWADMIN(SECURITY_GROUP, BUSINESS_UNIT, MOD_SPECIFIC_MOTD, 
									ALLOW_DOCUMENT_CREATION, ALLOW_CA_DOCUMENT_CREATION, ALW_APPR_GROUP_ADD, 
									APPR_OVERRIDE, ALW_REASSIGN, ALW_RVRS_RVS_OTHER, 
									ALW_RVRS_RVS_CLS, ALLOW_PROC_NEW, ALLOW_PROC_WP, 
									ALLOW_PROC_WCL, ALLOW_SUBSCRIBE_OWN_LOGIN, ALLOW_SUBSCRIBE_ALL_LOGIN)
								VALUES(@SecurityGroup, @BusinessUnit, 'F', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'F');
		END;
		IF NOT EXISTS(SELECT * FROM TCM_PWADMIN WHERE BUSINESS_UNIT = @BusinessUnit AND SECURITY_GROUP = @SecurityGroup)
		BEGIN
			INSERT INTO TCM_PWADMIN(SECURITY_GROUP, BUSINESS_UNIT, CONDITIONAL_FORMATTING_ALW, LIMIT_CHANGE_INV_STAT_ONLY, ALLOW_INV_REQUALIFICATION,
									ALLOW_PRE_RELEASE_CHECK_OUT, ALLOW_INVENTORY_ITEM_SPLIT, ALLOW_TRANS_ALOC_LAB_WORK,
									ALLOW_ENTRY_SHELFLIFE_EXPDATE, ALLOW_ENTRY_REM_ROOMS_MINS)
								VALUES(@SecurityGroup, @BusinessUnit, 0, 'F', 'F', 'F', 'F', 'F', 'F', 'F');
		END;
		
		FETCH NEXT FROM @AcSecurityGroup INTO @BusinessUnit, @SecurityGroup;
	
	END;
	
	
	CLOSE @AcSecurityGroup;
	DEALLOCATE @AcSecurityGroup;
    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go