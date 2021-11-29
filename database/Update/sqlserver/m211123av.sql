/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add additional performance indexe on G_DASHBOARD_VALUE_WEB
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm211123av'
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
    
    set @ex = dbo.indexExists('G_DASHBOARD_VALUE_WEB', 'G_DASHBOARD_VALUE_WEB001');
    if @ex < 1
    begin
        CREATE INDEX G_DASHBOARD_VALUE_WEB001 ON G_DASHBOARD_VALUE_WEB (ITEM_ID, FIELDNAME)
    end; 
    
    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go