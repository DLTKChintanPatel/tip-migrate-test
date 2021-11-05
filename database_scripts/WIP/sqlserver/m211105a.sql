/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 11/05/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Correct Conditional Formatting fields for Fleet Management
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm211105a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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

	-- These are being deleted because implementing them on the client side is questionable.
	delete from CONDITIONAL_FIELD where ID = 'controlType';
	delete from CONDITIONAL_FIELD where ID = 'eventType';

	update CONDITIONAL_FIELD set DISPLAY_KEY = 'INTERVAL_USE_WARN' where ID = 'intervalUseWarn';
	update CONDITIONAL_FIELD set DISPLAY_KEY = 'INTERVAL_USE_LIFE_LIMIT' where ID = 'intervalUseLifeLimit';
	update CONDITIONAL_FIELD set DISPLAY_KEY = 'INTERVAL_USE_LIFE_LIMIT_WARN' where ID = 'intervalUseLifeLimitWarn';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
