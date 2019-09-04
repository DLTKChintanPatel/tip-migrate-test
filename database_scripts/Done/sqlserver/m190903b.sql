/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/03/2019
   versions: WEB
      issue: 
       desc: Add columns in TCM_INVENTORY_HIST table
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190903b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.11';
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
	ALTER TABLE TCM_INVENTORY_HIST ADD PART_NUMBER NVARCHAR(50);
	ALTER TABLE TCM_INVENTORY_HIST ADD PART_BUYER NVARCHAR(12);
    ALTER TABLE TCM_INVENTORY_HIST ADD PART_PLANNER NVARCHAR(12);
    ALTER TABLE TCM_INVENTORY_HIST ADD ROOM_LIFE_MINUTES NUMERIC(10,0);
    ALTER TABLE TCM_INVENTORY_HIST ADD REQUALIFICATION_LIMIT NUMERIC(10,0);
    ALTER TABLE TCM_INVENTORY_HIST ADD MSL_LEVEL NVARCHAR(2) NOT NULL DEFAULT 1;
    ALTER TABLE TCM_INVENTORY_HIST ADD MSDS_NUMBER NVARCHAR(10);
    ALTER TABLE TCM_INVENTORY_HIST ADD SHELF_LIFE_DAYS_WIP NUMERIC(10,0);
    ALTER TABLE TCM_INVENTORY_HIST ADD SHELF_LIFE_WARNING_DAYS NUMERIC(10,0);
    ALTER TABLE TCM_INVENTORY_HIST ADD ROOM_LIFE_WARNING_MINUTES NUMERIC(10,0);
    ALTER TABLE TCM_INVENTORY_HIST ADD COOLER_LIFE_MINUTES NUMERIC(10,0);
    ALTER TABLE TCM_INVENTORY_HIST ADD COOLER_LIFE_WARNING_MINUTES NUMERIC(10,0);

    execute update_end_step @p_update_filename = @filename;	
	
end
go
