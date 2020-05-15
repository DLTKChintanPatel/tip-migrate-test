/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: mwi
       date: 05/15/2020
   versions: WEB
      issue: 36263
       desc: Increase LAST_CAL_BY field size to match the field size in GT_MASTER
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200515b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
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
	
	Alter table STG_GAGE_MASTER alter column LAST_CAL_BY nvarchar(30);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go