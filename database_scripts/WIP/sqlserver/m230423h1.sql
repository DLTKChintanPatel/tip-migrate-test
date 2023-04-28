/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 04/23/2023
   versions: 10.0.0.17
      issue: TWJ-6234
      desc: Add new column ENABLE_EMAIL_AGENT in G_BUSINESS_UNIT_EXT table
*/

DECLARE @filename varchar(10)
select @filename = 'm230423h1'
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
	SET @ex = dbo.columnExists('G_BUSINESS_UNIT_EXT', 'ENABLE_EMAIL_AGENT');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_BUSINESS_UNIT_EXT ADD ENABLE_EMAIL_AGENT  NVARCHAR(1) DEFAULT 'T' WITH VALUES NOT NULL;
	END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go