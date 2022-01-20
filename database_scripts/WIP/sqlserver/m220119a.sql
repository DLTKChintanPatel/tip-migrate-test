/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: njp
       date: 01/19/2022
    versions: 10.0.0.16
      issue: TWJ-6080
       desc: Addded new fields in G_BUSINESS_UNIT_EXT
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220119a'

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
	
	set @ex = dbo.columnExists('G_BUSINESS_UNIT_EXT', 'SFT_USERNAME');
	if @ex < 1
	begin
		ALTER TABLE G_BUSINESS_UNIT_EXT ADD SFT_USERNAME nvarchar(64) NULL;
	end;
	
	set @ex = dbo.columnExists('G_BUSINESS_UNIT_EXT', 'SFT_PASSWORD');
	if @ex < 1
	begin
		ALTER TABLE G_BUSINESS_UNIT_EXT ADD SFT_PASSWORD nvarchar(255) NULL;
	end;
	
	set @ex = dbo.columnExists('G_BUSINESS_UNIT_EXT', 'SFT_API_KEY');
	if @ex < 1
	begin
		ALTER TABLE G_BUSINESS_UNIT_EXT ADD SFT_API_KEY nvarchar(255) NULL;
	end;
	
	set @ex = dbo.columnExists('G_BUSINESS_UNIT_EXT', 'SFT_API_BASE_URL');
	if @ex < 1
	begin
		ALTER TABLE G_BUSINESS_UNIT_EXT ADD SFT_API_BASE_URL nvarchar(255) NULL;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go