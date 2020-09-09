/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/08/2020
   versions: 10.0.0.15
      issue: TWJ-1063
       desc:  Add new column ALLOW_ASSOCIATION_EXISTING_CA in table CH_TYPE_EXT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200908a'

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
	
	set @ex = dbo.columnExists('CH_TYPE_EXT','ALLOW_ASSOCIATION_EXISTING_CA');
	if @ex < 1
	begin
		ALTER TABLE CH_TYPE_EXT ADD ALLOW_ASSOCIATION_EXISTING_CA NVARCHAR(1);;
	end;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
