/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/02/2021
   versions: 10.0.0.16
      issue: TWJ-4543
       desc: Add new Business Unit Extension table And added new column to G_INTERFACE_PROFILE table 
	   to support timezone feature
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210902a'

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
	set @ex = dbo.tableExists('G_BUSINESS_UNIT_EXT');
	if @ex < 1
	begin
		CREATE TABLE G_BUSINESS_UNIT_EXT (
			G_BUSINESS_UNIT_PK numeric(10,0) NOT NULL,
			BUSINESS_UNIT nvarchar(3)  NOT NULL,
			BUSINESS_UNIT_REV numeric(10,0) NOT NULL,
			TIME_ZONE_ID nvarchar(35)  DEFAULT 'UTC' NOT NULL
		);
	end;
	
	set @ex = dbo.columnExists('G_INTERFACE_PROFILE', 'TIME_ZONE_ID');
	if @ex < 1
	begin
		ALTER TABLE G_INTERFACE_PROFILE ADD TIME_ZONE_ID nvarchar(35) DEFAULT 'UTC' WITH VALUES NOT NULL;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go





