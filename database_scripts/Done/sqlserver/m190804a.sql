/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/04/2019
   versions: WEB
      issue: 
       desc: Add content memo to G_NOTIFICATION_TEMPLATE 
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190804a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
	set @ex = dbo.columnExists('G_NOTIFICATION_TEMPLATE', 'CONTENT');
	if @ex < 1
	begin
		ALTER TABLE G_NOTIFICATION_TEMPLATE ADD CONTENT NVARCHAR(MAX);	
	end;
	
	set @ex = dbo.columnExists('G_NOTIFICATION_TEMPLATE', 'CONTENT_MTSN');
	if @ex > 0
	begin
		ALTER TABLE G_NOTIFICATION_TEMPLATE DROP COLUMN CONTENT_MTSN;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
