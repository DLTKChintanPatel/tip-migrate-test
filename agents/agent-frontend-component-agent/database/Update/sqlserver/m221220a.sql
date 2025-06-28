/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 12/20/2022
   versions: 10.0.0.17
   issue: TWJ-8732
   desc: Incease column size of INVENTORY_ITEM_NUMBER in TCM_TRANSACTION
*/

DECLARE @filename varchar(10)
select @filename = 'm221220a'
DECLARE @res int
DECLARE @ex int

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
    --            Put all SQL statements here
    -- ----------------------------------------------------------------------
    
    
    SET @ex = dbo.columnExists('TCM_TRANSACTION', 'INVENTORY_ITEM_NUMBER');
    IF @ex > 0
    BEGIN            
        ALTER TABLE TCM_TRANSACTION ALTER COLUMN INVENTORY_ITEM_NUMBER NVARCHAR(101) NOT NULL;
    END;
          
    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go