/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/02/2021
   versions: WEB
      issue: TWJ-3411
       desc: G_CHAR_MANAGEMENT_DRAWING table's File name Drawing file's Nullability Changes.
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210802d'
DECLARE @ex int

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
	
	set @ex = dbo.columnExists('AC_ID_ASSOCIATION', 'ASSOCIATION');
	if @ex > 0
	begin
		set @ex = dbo.indexExists('AC_ID_ASSOCIATION', 'AC_ID_ASSOCIATION001');
		if @ex > 0
		begin
			DROP INDEX AC_ID_ASSOCIATION001 ON AC_ID_ASSOCIATION;
		end;
		UPDATE AC_ID_ASSOCIATION SET ASSOCIATION = 'N/A' WHERE ASSOCIATION IS NULL;
		ALTER TABLE AC_ID_ASSOCIATION ALTER COLUMN ASSOCIATION NVARCHAR(12) NOT NULL;
		CREATE UNIQUE INDEX AC_ID_ASSOCIATION001 ON AC_ID_ASSOCIATION (ASSOCIATION, ASSOCIATION_TYPE);
	end;
	
	set @ex = dbo.columnExists('AC_ID_ASSOCIATION_AUDIT', 'ASSOCIATION');
	if @ex > 0
	begin
		UPDATE AC_ID_ASSOCIATION_AUDIT SET ASSOCIATION = 'N/A' WHERE ASSOCIATION IS NULL;
		ALTER TABLE AC_ID_ASSOCIATION_AUDIT ALTER COLUMN ASSOCIATION NVARCHAR(12) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('DATA_SEGMENT_SUP_OVERRIDE', 'DATE_APPROVED');
	if @ex > 0
	begin
		UPDATE DATA_SEGMENT_SUP_OVERRIDE SET DATE_APPROVED = GETDATE()  WHERE DATE_APPROVED IS NULL;
		ALTER TABLE DATA_SEGMENT_SUP_OVERRIDE ALTER COLUMN DATE_APPROVED DATETIME NOT NULL;
	end;
	
	set @ex = dbo.columnExists('FME_SUBSCRIPTION_RELATION', 'SUBSCRIPTION_IDENT');
	if @ex > 0
	begin
		ALTER TABLE FME_SUBSCRIPTION_RELATION ALTER COLUMN SUBSCRIPTION_IDENT NVARCHAR(20) NULL;
	end;
	
	set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_DRAWING', 'REVISION');
	if @ex > 0
	begin
		ALTER TABLE G_CHAR_MANAGEMENT_DRAWING DROP COLUMN REVISION;
	end;
	
	set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_DRAWING', 'R_STATUS');
	if @ex > 0
	begin
		ALTER TABLE G_CHAR_MANAGEMENT_DRAWING DROP COLUMN R_STATUS;
	end;
	
	
	set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_DRAWING', 'DRAWING_FILE');
	if @ex > 0
	begin
		ALTER TABLE G_CHAR_MANAGEMENT_DRAWING ALTER COLUMN DRAWING_FILE varbinary(MAX) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_DRAWING', 'FILE_NAME');
	if @ex > 0
	begin
		ALTER TABLE G_CHAR_MANAGEMENT_DRAWING ALTER COLUMN FILE_NAME NVARCHAR(255) NULL;
	end;
	
	set @ex = dbo.columnExists('G_INSP_SKILL_LEVEL', 'SKILL_LEVEL');
	if @ex > 0
	begin
		set @ex = dbo.indexExists('G_INSP_SKILL_LEVEL', 'GINSPSKILLLEVEL001');
		if @ex > 0
		begin
			DROP INDEX GINSPSKILLLEVEL001 ON G_INSP_SKILL_LEVEL;
		end;
		UPDATE G_INSP_SKILL_LEVEL SET SKILL_LEVEL = 'N/A' WHERE SKILL_LEVEL IS NULL;
		ALTER TABLE G_INSP_SKILL_LEVEL ALTER COLUMN SKILL_LEVEL NVARCHAR(10) NOT NULL;
		CREATE UNIQUE INDEX GINSPSKILLLEVEL001 ON G_INSP_SKILL_LEVEL (SKILL_LEVEL, BUSINESS_UNIT, REVISION);
	end;

	set @ex = dbo.columnExists('IP_PWADMIN', 'ALLOW_EDIT_APPROVAL_GROUP');
	if @ex > 0
	begin
		ALTER TABLE IP_PWADMIN DROP COLUMN ALLOW_EDIT_APPROVAL_GROUP;
	end;
	
	set @ex = dbo.columnExists('SN_SETUP', 'OVERWRITE_LL_DESIGN_REVISION');
	if @ex > 0
	begin
		ALTER TABLE SN_SETUP DROP COLUMN OVERWRITE_LL_DESIGN_REVISION;
	end;
	
	set @ex = dbo.columnExists('SN_SETUP', 'ACTIVATE_REV_DIFF_VALIDATION');
	if @ex > 0
	begin
		ALTER TABLE SN_SETUP DROP COLUMN ACTIVATE_REV_DIFF_VALIDATION;
	end;
	
	set @ex = dbo.columnExists('STG_INV_TRANSACTIONS', 'UNIT_OF_MEASURE');
	if @ex > 0
	begin
		ALTER TABLE STG_INV_TRANSACTIONS ALTER COLUMN UNIT_OF_MEASURE NVARCHAR(10);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
