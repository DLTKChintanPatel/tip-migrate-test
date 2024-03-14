/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 13/10/2020
   versions: 10.0.0.15
   issue: TWJ-944
   desc: Rename Display key of Project Priority Rating field
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm201013e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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
        
    UPDATE Q_FIELD SET DISPLAY_KEY = 'PROJECT_PRIORITY_RATING' WHERE ID = 954;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go