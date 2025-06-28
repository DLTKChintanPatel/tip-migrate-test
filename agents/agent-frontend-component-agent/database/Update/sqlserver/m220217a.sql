/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 02/17/2022
    versions: 10.0.0.17
      issue: TWJ-7570
       desc: Change length from 100 to 250 of G_INTERFACE_PROFILE.DB_CONN_URL
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220217a'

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
	
	set @ex = dbo.columnExists('G_INTERFACE_PROFILE', 'DB_CONN_URL');
	if @ex > 0
	begin
		Alter TABLE G_INTERFACE_PROFILE Alter COLUMN DB_CONN_URL nvarchar(250) NOT NULL;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go