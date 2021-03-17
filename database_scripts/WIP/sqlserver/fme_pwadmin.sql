/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 03/17/2021
   versions: 10.0.0.16
      issue: TWJ-841
       desc: New Table FME_PWADMIN
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'fme_pwadmin'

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
	--			Put all SQL statements hereless
	-- ----------------------------------------------------------------------

	set @ex = dbo.tableExists('FME_PWADMIN');
	if @ex < 1
	begin
		CREATE TABLE FME_PWADMIN (
      SECURITY_GROUP nvarchar(10)   NOT NULL,
      BUSINESS_UNIT nvarchar(3)   NOT NULL,
      MOD_SPECIFIC_MOTD nvarchar(1)   NOT NULL,
      ALLOW_DOCUMENT_CREATION nvarchar(1)   NOT NULL,
      ALW_APPR_GROUP_ADD nvarchar(1)   NOT NULL,
      APPR_OVERRIDE nvarchar(1)   NOT NULL,
      ALW_REASSIGN nvarchar(1)   NOT NULL,
      ALW_RVRS_RVS_OTHER nvarchar(1)   NOT NULL,
      ALW_RVRS_RVS_CLS nvarchar(1)   NOT NULL,
      ALLOW_PROC_NEW nvarchar(1)   NOT NULL,
      ALLOW_PROC_WP nvarchar(1)   NOT NULL,
      ALLOW_PROC_WCL nvarchar(1)   NOT NULL,
      ALLOW_SUBSCRIBE_OWN_LOGIN nvarchar(1)   NOT NULL,
      ALLOW_SUBSCRIBE_ALL_LOGIN nvarchar(1)   NOT NULL,
      ALLOW_REASSIGN_EMAIL_CC nvarchar(1) NOT NULL DEFAULT 'F',
      ALW_OVERRIDE_CA_REQ nvarchar(1) NOT NULL DEFAULT 'F',
      FME_PWADMIN_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
      CONSTRAINT FME_PWADMIN_PK PRIMARY KEY (FME_PWADMIN_PK)
    );
    CREATE  UNIQUE INDEX FME_PWADMIN001 ON FME_PWADMIN (  SECURITY_GROUP , BUSINESS_UNIT  );
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go