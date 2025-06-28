/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 3/11/2022
   versions: 10.0.0.17
      issue: TWJ-7675
       desc: Update TCM_INVENTORY and TCM_INVENTORY_HIST Increase column size of INVENTORY_ITEM_NUMBER to 101 characters
*/

DECLARE @filename varchar(10)
select @filename = 'm220311f'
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
    --            Put all SQL statements here
    -- ----------------------------------------------------------------------
    
    SET @ex = dbo.columnExists('TCM_INVENTORY', 'INVENTORY_ITEM_NUMBER');
    IF @ex > 0
    BEGIN            
        ALTER TABLE TCM_INVENTORY ALTER COLUMN INVENTORY_ITEM_NUMBER NVARCHAR(101) NOT NULL;
    END;

    SET @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'INVENTORY_ITEM_NUMBER');
    IF @ex > 0
    BEGIN            
        ALTER TABLE TCM_INVENTORY_HIST ALTER COLUMN INVENTORY_ITEM_NUMBER NVARCHAR(101) NOT NULL;
    END;

    
    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go