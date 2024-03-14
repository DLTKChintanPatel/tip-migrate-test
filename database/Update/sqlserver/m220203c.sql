/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Riley
       date: 02/02/2022
   versions: 10.0.0.17
      issue: TWJ-6176
       desc: Create the ability to automatically assign a serial number based on the work order #
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220203c'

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

	set @ex = dbo.columnExists('G_ITEM_MASTER_EXT', 'AUTO_GEN_SN_WORK_ORDER');
        if @ex < 1
	begin
	        ALTER TABLE G_ITEM_MASTER_EXT ADD AUTO_GEN_SN_WORK_ORDER NVARCHAR(1) DEFAULT 'F' WITH VALUES;

    end;
	
	set @ex = dbo.columnExists('G_ITEM_MASTER_EXT', 'WO_SN_SUFF_PATTERN');
        if @ex < 1
	begin
	        ALTER TABLE G_ITEM_MASTER_EXT ADD WO_SN_SUFF_PATTERN NVARCHAR(20);

    end;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
