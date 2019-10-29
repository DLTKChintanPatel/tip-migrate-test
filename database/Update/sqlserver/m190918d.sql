/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Dhaivat
       date: 09/18/2019
    versions: WEB
      issue: 
       desc: Add Contract, Priority Rating, and Project to TCM_INVENTORY
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190918d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
	ALTER TABLE TCM_INVENTORY ADD CONTRACT NVARCHAR(130);
    ALTER TABLE TCM_INVENTORY ADD PRIORITY_RATING NVARCHAR(30);
    ALTER TABLE TCM_INVENTORY ADD PROJECT NVARCHAR(50);

    ALTER TABLE TCM_INVENTORY_HIST ADD CONTRACT NVARCHAR(130);
    ALTER TABLE TCM_INVENTORY_HIST ADD PRIORITY_RATING NVARCHAR(30);
    ALTER TABLE TCM_INVENTORY_HIST ADD PROJECT NVARCHAR(50);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go



