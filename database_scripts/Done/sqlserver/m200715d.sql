/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/15/2020
    versions: 10.0.0.14
      issue: TWJ-532
       desc: Add ENTID_LD_DO_DAAC, ENTID_UN_DUNS, ENTID_D_CAGE_CODE columns to STG_VENDOR_SITES table and update Supplier Master Maintence tab's query fields and remove redundant fields
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200715d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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
	
	set @ex = dbo.columnExists('STG_VENDOR_SITES', 'ENTID_LD_DO_DAAC');
	if @ex < 1
	begin
    ALTER TABLE STG_VENDOR_SITES ADD ENTID_LD_DO_DAAC NVARCHAR(10) NULL;
	end;

	set @ex = dbo.columnExists('STG_VENDOR_SITES', 'ENTID_UN_DUNS');
	if @ex < 1
	begin
    ALTER TABLE STG_VENDOR_SITES ADD ENTID_UN_DUNS NVARCHAR(10) NULL;
	end;
	
	set @ex = dbo.columnExists('STG_VENDOR_SITES', 'ENTID_D_CAGE_CODE');
	if @ex < 1
	begin
    ALTER TABLE STG_VENDOR_SITES ADD ENTID_D_CAGE_CODE NVARCHAR(10) NULL;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go