/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 09/14/2022
   versions: 10.0.0.17
   issue: TWJ-8125
   desc:  Create new table G_APPR_GROUP_SUPP_REL and  G_APPR_GROUP_SUPP_REL_AUDIT if not exists
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220914a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	set @ex = dbo.tableExists('G_APPR_GROUP_SUPP_REL');
	if @ex < 1
	begin
		CREATE TABLE G_APPR_GROUP_SUPP_REL (
            G_APPR_GROUP_SUPP_REL_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
			APPROVAL_GROUP nvarchar(8) NOT NULL,
			SUPPLIER_NUMBER nvarchar(30) NOT NULL,
			SITE_CODE nvarchar(15),
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			WHO_MODIFIED NVARCHAR(8) NOT NULL,
			DATE_MODIFIED DATETIME NOT NULL,
            RECORD_STATUS NVARCHAR(10),
            CONSTRAINT G_APPR_GROUP_SUPP_REL_PK PRIMARY KEY (G_APPR_GROUP_SUPP_REL_PK)
		);
	end;
	

	set @ex = dbo.indexExists('G_APPR_GROUP_SUPP_REL', 'G_APPR_GROUP_SUPP_REL001');
	if @ex < 1
	begin
	    CREATE UNIQUE INDEX G_APPR_GROUP_SUPP_REL001 ON G_APPR_GROUP_SUPP_REL (BUSINESS_UNIT, APPROVAL_GROUP, SUPPLIER_NUMBER, SITE_CODE);
	end;


    set @ex = dbo.tableExists('G_APPR_GROUP_SUPP_REL_AUDIT');
	if @ex < 1
	begin
		CREATE TABLE G_APPR_GROUP_SUPP_REL_AUDIT (
            G_APPR_GROUP_SUPP_REL_AUDIT_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
            G_APPR_GROUP_SUPP_REL_PK numeric(10,0) NOT NULL,
			APPROVAL_GROUP nvarchar(8) NOT NULL,
			SUPPLIER_NUMBER nvarchar(30) NOT NULL,
			SITE_CODE nvarchar(15),
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			WHO_MODIFIED NVARCHAR(8) NOT NULL,
			DATE_MODIFIED DATETIME NOT NULL,
            RECORD_STATUS NVARCHAR(10),
            CONSTRAINT G_APPR_GROUP_SUPP_REL_AUDIT_PK PRIMARY KEY (G_APPR_GROUP_SUPP_REL_AUDIT_PK)
		);
	end;
	

	set @ex = dbo.indexExists('G_APPR_GROUP_SUPP_REL_AUDIT', 'G_APPR_GROUP_SUPP_REL_AUDIT001');
	if @ex < 1
	begin
	    CREATE INDEX G_APPR_GROUP_SUPP_REL_AUDIT001 ON G_APPR_GROUP_SUPP_REL_AUDIT (BUSINESS_UNIT, APPROVAL_GROUP, SUPPLIER_NUMBER, SITE_CODE);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go