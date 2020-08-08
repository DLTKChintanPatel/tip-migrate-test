/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 08/06/2020
   versions: 10.0.0.14
      issue: TWJ-817
       desc: CH Cases stuck on WC, unable to be processed or reversed
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200806e'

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
	UPDATE CH_IDENTIFICATION SET CH_STATUS = 'NEW' WHERE CH_STATUS = 'WC';
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
