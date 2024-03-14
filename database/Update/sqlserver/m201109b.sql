/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K.
       date: 11/09/2020
   versions: 10.0.0.15
      issue: TWJ-995
       desc: Allow color shift to let users easily know if non-production
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201109b'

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

    set @ex = dbo.columnExists('G_SETUP', 'NON_PROD_MEGA_COLOR');
    if @ex < 1
    begin
        ALTER TABLE G_SETUP
        ADD NON_PROD_MEGA_COLOR NVARCHAR(15) NULL 
        CONSTRAINT NON_PROD_MEGA_DEFAULT DEFAULT '#364150' WITH VALUES;
    end;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go