/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/26/2020
   versions: 10.0.0.15
      issue: TWJ-2166
       desc: Update column length in multiple tables
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm201126a'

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
  --      Put all SQL statements here
  -- ----------------------------------------------------------------------

  ALTER TABLE G_EMAIL_MSG_WEB ALTER COLUMN PRIMARY_LOGINS NVARCHAR(255);

  ALTER TABLE LABEL_GT_CAL ALTER COLUMN PASS_FAIL NVARCHAR(1);

  ALTER TABLE G_DASHBOARD_CONFIG_WEB ALTER COLUMN TREND_LOW NUMERIC(10,4);

  ALTER TABLE G_DASHBOARD_CONFIG_WEB ALTER COLUMN TREND_HIGH NUMERIC(10,4);
  
  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go