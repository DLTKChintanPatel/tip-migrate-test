/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Riley
       date: 05/10/2022
   versions: 10.0.0.17
      issue: TCS-1978
       desc: Increasing Q_ORDER size
*/

DECLARE @filename varchar(10)
select @filename = 'm220510a'
DECLARE @res int

DECLARE @ex int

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
	BEGIN
		ALTER TABLE Q_TYPE_FIELDS ALTER COLUMN Q_ORDER NUMERIC(10, 0);
	END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go