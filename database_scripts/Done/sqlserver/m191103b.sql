/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/03/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm191103b'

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
	set @ex = dbo.columnExists('STG_OPERATION', 'WHO_MODIFIED');
	if @ex < 1
	begin
		ALTER TABLE STG_OPERATION ADD WHO_MODIFIED nvarchar(8);	
	end;
	set @ex = dbo.columnExists('STG_OPERATION', 'DATE_MODIFIED');
	if @ex < 1
	begin
		ALTER TABLE STG_OPERATION ADD DATE_MODIFIED DATETIME;	
	end;
	
	execute update_end_step @p_update_filename = @filename;
end
go
