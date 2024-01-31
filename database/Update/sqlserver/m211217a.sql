/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/17/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Update GT_TOOL_FAMILY modify TOOL_FAMILY to NOT NULL
*/

DECLARE @filename varchar(10)
select @filename = 'm211217a'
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
    
    SET @ex = dbo.indexExists('GT_TOOL_FAMILY', 'GT_TOOL_FAMILY001');
  	IF @ex > 0
  	BEGIN
    	DROP INDEX GT_TOOL_FAMILY.GT_TOOL_FAMILY001;
  	END;
    
    SET @ex = dbo.columnExists('GT_TOOL_FAMILY', 'TOOL_FAMILY');
    IF @ex > 0
    BEGIN            
        ALTER TABLE GT_TOOL_FAMILY ALTER COLUMN TOOL_FAMILY NVARCHAR(80) NOT NULL;
    END;

    SET @ex = dbo.indexExists('GT_TOOL_FAMILY', 'GT_TOOL_FAMILY001');
  	IF @ex < 1
  	BEGIN
    	CREATE UNIQUE INDEX GT_TOOL_FAMILY001 ON GT_TOOL_FAMILY (TOOL_FAMILY,REVISION,BUSINESS_UNIT);
  	END;
      
    
    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go