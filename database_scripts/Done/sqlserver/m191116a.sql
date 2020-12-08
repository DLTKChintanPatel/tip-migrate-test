/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 11/16/2019
   versions: 10.0.0.07
      issue: NA
       desc: Add column to hold notification template for email change, WR 38440
 New Fields:
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm191116a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.07';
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
	set @ex = dbo.columnExists('SN_SETUP_EXT', 'NOTIFY_TEMPLATE');
	if @ex < 1
	begin
		ALTER TABLE SN_SETUP_EXT ADD NOTIFY_TEMPLATE NVARCHAR(100);	
	end;
	
	execute update_end_step @p_update_filename = @filename;
end
go

