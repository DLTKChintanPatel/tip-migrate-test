/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: TIP Tech
       date: 04/23/2021
   versions: 10.0.0.16
      issue: TWJ-5029
       desc: Insert CH_PWADMIN records for exisiting Security Groups from AC_SECURITY_GROUP
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210423a'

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

  INSERT 
	INTO 
	CH_PWADMIN (SECURITY_GROUP, BUSINESS_UNIT, MOD_SPECIFIC_MOTD, ALW_REASSIGN, ALW_RVRS_RVS_OTHER, ALW_RVRS_RVS_CLS, ALW_APPR_GROUP_ADD, APPR_OVERRIDE, ALLOW_PROC_WC, ALLOW_PROC_WE, ALLOW_PROC_WCA, ALLOW_PROC_WCL, ALW_CLEAR_IF_RVRS, ALLOW_SUBSCRIBE_OWN_LOGIN, ALLOW_SUBSCRIBE_ALL_LOGIN, ALLOW_DOCUMENT_CREATION, ALLOW_REASSIGN_EMAIL_CC, ALLOW_FRACAS_REPORTING, ALLOW_EARLY_EDIT_WCL_COMMENTS, ALW_EDIT_WO_REV)
  SELECT
		asg.SECURITY_GROUP, asg.BUSINESS_UNIT, 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F'
	FROM
      AC_SECURITY_GROUP asg
    LEFT JOIN CH_PWADMIN ap ON
      asg.SECURITY_GROUP = ap.SECURITY_GROUP
      AND asg.BUSINESS_UNIT = ap.BUSINESS_UNIT
    WHERE
      ap.SECURITY_GROUP IS NULL;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go