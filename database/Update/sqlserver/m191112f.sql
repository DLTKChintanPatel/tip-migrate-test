/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: RJS
       date: 11/12/2019
   versions: 10.0.0.07
      issue:
       desc: Adding screen name to sn datasegments
 New Fields:
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191112f'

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
  IF COL_LENGTH('SN_CUSTOM_DATA','SCREEN_NAME') IS NULL
    ALTER TABLE SN_CUSTOM_DATA ADD SCREEN_NAME nvarchar(80) NOT NULL DEFAULT 'shopData';
	
	execute update_end_step @p_update_filename = @filename;
end
go
