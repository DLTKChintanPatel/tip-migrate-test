/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 1/20/2022
   versions: 10.0.0.16
      issue: TWJ-6898
       desc: Deletion of duplicate data from the G_CLASS_CODE_EXT table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm220120a'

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


    DELETE  gClassCodeExt FROM (
    SELECT  *,
            ROW_NUMBER() over (PARTITION BY 
                G_CLASS_CODE_PK
            ORDER BY 
               DATE_REVISED DESC) as rowNumber
    From    G_CLASS_CODE_EXT) gClassCodeExt 
    Where   rowNumber > 1

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go