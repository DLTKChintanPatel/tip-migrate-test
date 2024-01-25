/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Dhaivat
       date: 02/27/2020
   versions: 10.0.0.11
      issue: 39782
       desc: Add DATE_REVISED, REVISED_BY column in SPC_MACHINES, G_FINDING_CODES table.       
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200227a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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
	IF COL_LENGTH('SPC_MACHINES','DATE_REVISED') IS NULL
	  ALTER TABLE SPC_MACHINES ADD DATE_REVISED datetime;
	
	IF COL_LENGTH('SPC_MACHINES','REVISED_BY') IS NULL
	  ALTER TABLE SPC_MACHINES ADD REVISED_BY NVARCHAR(8);

	IF COL_LENGTH('G_FINDING_CODES','DATE_REVISED') IS NULL
	  ALTER TABLE G_FINDING_CODES ADD DATE_REVISED datetime;
	
	IF COL_LENGTH('G_FINDING_CODES','REVISED_BY') IS NULL
	  ALTER TABLE G_FINDING_CODES ADD REVISED_BY NVARCHAR(8);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

