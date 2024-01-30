/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/29/2020
   versions: WEB
      issue: TWJ-92
       desc: New Table SN_ASSET_CUSTOM_DATA
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200729f'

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

	set @ex = dbo.tableExists('SN_ASSET_CUSTOM_DATA');
	if @ex < 1
	begin
		CREATE TABLE SN_ASSET_CUSTOM_DATA (
			  SN_ASSET_CUSTOM_DATA_PK numeric(10,0) NOT NULL IDENTITY(1,1),
			  SN_CUSTOM_DATA_PK numeric(10,0) NOT NULL,
			  GROUP_NO NUMERIC(10, 0) NOT NULL,
			  ASSET_VALUE NVARCHAR(80),
			  CONSTRAINT SN_ASSET_CUSTOM_DATA_PK PRIMARY KEY(SN_ASSET_CUSTOM_DATA_PK)
		);
	end;
	
	set @ex = dbo.indexExists('SN_ASSET_CUSTOM_DATA', 'SN_ASSET_CUSTOM_DATA001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX SN_ASSET_CUSTOM_DATA001 ON SN_ASSET_CUSTOM_DATA (SN_CUSTOM_DATA_PK, GROUP_NO);
	end;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go