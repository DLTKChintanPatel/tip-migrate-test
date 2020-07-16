/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/15/2020
   versions: 10.0.0.14
      issue: TWJ-533
       desc: Add Auto Close Below Extended Cost column into NC_TYPE_EXT and NC_TYPE_EXT_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200715c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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

	set @ex = dbo.columnExists('NC_TYPE_EXT', 'AUTO_CLOSE_BELOW_EXTENDED_COST');
	if @ex < 1
	begin
    ALTER TABLE NC_TYPE_EXT ADD AUTO_CLOSE_BELOW_EXTENDED_COST NUMERIC(15,4) NULL;
	end;

  set @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'AUTO_CLOSE_BELOW_EXTENDED_COST');
	if @ex < 1
	begin
    ALTER TABLE NC_TYPE_EXT_HIST ADD AUTO_CLOSE_BELOW_EXTENDED_COST NUMERIC(15,4) NULL;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go