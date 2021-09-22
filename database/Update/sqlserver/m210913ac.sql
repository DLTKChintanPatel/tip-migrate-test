/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 09/13/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Added INTERVAL_CONTROLLED_ITEM and AVAILABLE_FOR_MTBF_REPORTING to G_ITEM_MASTER_EXT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210913ac'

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
	set @ex = dbo.columnExists('G_ITEM_MASTER_EXT', 'INTERVAL_CONTROLLED_ITEM');
        if @ex < 1
	begin
	        ALTER TABLE G_ITEM_MASTER_EXT ADD INTERVAL_CONTROLLED_ITEM NVARCHAR(1) DEFAULT 'F' WITH VALUES;

    end;

	set @ex = dbo.columnExists('G_ITEM_MASTER_EXT', 'AVAILABLE_FOR_MTBF_REPORTING');
        if @ex < 1
	begin
	        ALTER TABLE G_ITEM_MASTER_EXT ADD AVAILABLE_FOR_MTBF_REPORTING NVARCHAR(1) DEFAULT 'F' WITH VALUES;

    end;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
