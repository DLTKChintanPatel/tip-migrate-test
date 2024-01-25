	/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Noah Ratzburg
       date: 09/14/2022
   versions: 10.0.0.17
      issue: TWJ-8319
       desc: Populates new column SFE_CLOCK_ON_AUTO_PROMPT with default value of 'T'.
*/

DECLARE @filename varchar(10)
select @filename = 'm220914a'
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
		UPDATE G_BUSINESS_UNIT_EXT SET SFE_CLOCK_ON_AUTO_PROMPT='T';
	END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go