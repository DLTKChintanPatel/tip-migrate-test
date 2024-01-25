/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 09/22/2022
   versions: 10.0.0.17
      issue: TWJ-8496
      desc: Add new column PRVNT_NON_HOST_STEP_LABOR_CHRG in G_BUSINESS_UNIT_EXT table
*/

DECLARE @filename varchar(10)
select @filename = 'm220922d'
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
	SET @ex = dbo.columnExists('G_BUSINESS_UNIT_EXT', 'PRVNT_NON_HOST_STEP_LABOR_CHRG');
	IF @ex < 1
	BEGIN
		ALTER TABLE G_BUSINESS_UNIT_EXT ADD PRVNT_NON_HOST_STEP_LABOR_CHRG  NVARCHAR(1) DEFAULT 'F' WITH VALUES NOT NULL;
	END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go