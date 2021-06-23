/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 06/22/2021
   versions: 10.0.0.16
      issue: TWJ-2268
       desc: Add RELEASE_NUM column in GT_VEND_USE
*/
 
DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210622a'
 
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
 --   Put all SQL statements here
 -- ----------------------------------------------------------------------
 
 set @ex = dbo.columnExists('GT_VEND_USE', 'RELEASE_NUM');
  if @ex < 1
  begin
   ALTER TABLE GT_VEND_USE 
   ADD RELEASE_NUM NUMERIC(10,0) NULL DEFAULT 0 WITH VALUES;
  end;
 
 -- ----------------------------------------------------------------------
 -- This EXECUTE MUST be here to prevent this batch from running again
 -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go