	/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Noah Ratzburg
       date: 09/12/2022
   versions: 10.0.0.17
      issue: TWJ-8319
       desc: Add new column SFE_DISABLE_CLOCK_ON_PROMPT in G_BUSINESS_UNIT_EXT table for use with new 
	         parameter to disable SFE clock on modal prompts. Populates new column with default value of 'F'.
*/

DECLARE @filename varchar(10)
select @filename = 'm220912f'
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
	SET @ex = dbo.columnExists('G_BUSINESS_UNIT_EXT', 'SFE_DISABLE_CLOCK_ON_PROMPT');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_BUSINESS_UNIT_EXT ADD SFE_DISABLE_CLOCK_ON_PROMPT NVARCHAR(1) DEFAULT 'F';
	END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go