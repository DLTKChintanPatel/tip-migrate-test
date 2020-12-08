/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 09/24/2019
    versions: 10.0.0.6	
      issue: 
       desc: add flag on business unit to allow multiple users to login from the same station, record that station
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190925a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
	set @ex = dbo.columnExists('G_BUSINESS_UNIT', 'ALLOW_MULTI_TIME');
	if @ex < 1
	begin
		ALTER TABLE G_BUSINESS_UNIT ADD ALLOW_MULTI_TIME NVARCHAR(1) DEFAULT 'F' WITH VALUES;	
	end;
	
	set @ex = dbo.columnExists('SFE_CLOCK', 'CLOCK_FROM_MACHINE');
	if @ex < 1
	begin
		ALTER TABLE SFE_CLOCK ADD CLOCK_FROM_MACHINE NVARCHAR(100);	
	end;
	
	execute update_end_step @p_update_filename = @filename;
end
go

