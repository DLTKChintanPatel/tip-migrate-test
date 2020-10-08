/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 10/08/2020
   versions: 10.0.0.15
      issue: TWJ-1841
       desc: Adding IP_TYPE_KEY to give us a stable value across all versions of the IP_TYPE.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201008c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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
	set @ex = dbo.columnExists('SN_CUSTOM_DATA', 'ELEMENT_SPEC_INPUT_TYPE');
	if @ex < 1
	begin
		ALTER TABLE IP_TYPE ADD IP_TYPE_KEY NUMERIC(10,0) NULL CONSTRAINT IP_TYPE_KEY_DEFAULT DEFAULT 0;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

