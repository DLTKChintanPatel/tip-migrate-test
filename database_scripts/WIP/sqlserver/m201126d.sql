/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/26/2020
   versions: 10.0.0.15
      issue: TWJ-4634
       desc: Fix precision of columns TREND_LOW, TREND_HIGH in G_DASHBOARD_CONFIG_WEB table
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm201126d'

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
  
  SELECT * INTO G_DASHBOARD_CONFIG_WEB_BACKUP FROM G_DASHBOARD_CONFIG_WEB;

  TRUNCATE TABLE G_DASHBOARD_CONFIG_WEB;

  ALTER TABLE G_DASHBOARD_CONFIG_WEB ALTER COLUMN TREND_LOW NUMERIC(10,4);
  ALTER TABLE G_DASHBOARD_CONFIG_WEB ALTER COLUMN TREND_HIGH NUMERIC(10,4);

  INSERT INTO G_DASHBOARD_CONFIG_WEB(ITEM_ID, DESCRIPTION, ALERT_HIGH, ALERT_LOW, ALARM_HIGH, ALARM_LOW, R_STATUS, DRILLDOWN_TABLE, QUERY, WHO_MODIFIED, DATE_MODIFIED, SCHEDULE_TYPE, SCHEDULE_INTERVAL, SCHEDULE_INTERVAL_TIME, LAST_RUN_TIME, NEXT_START_TIME, TREND_HIGH, TREND_LOW, POINTS_TO_PLOT, POINTS_TO_SAVE, IS_DEFINED, EXECUTE_BUSINESS_UNIT, HIGH_ALERT_NOTI_TEMPLATE_PK, LOW_ALERT_NOTI_TEMPLATE_PK) 
  SELECT ITEM_ID, DESCRIPTION, ALERT_HIGH, ALERT_LOW, ALARM_HIGH, ALARM_LOW, R_STATUS, DRILLDOWN_TABLE, QUERY, WHO_MODIFIED, DATE_MODIFIED, SCHEDULE_TYPE, SCHEDULE_INTERVAL, SCHEDULE_INTERVAL_TIME, LAST_RUN_TIME, NEXT_START_TIME, TREND_HIGH, TREND_LOW, POINTS_TO_PLOT, POINTS_TO_SAVE, IS_DEFINED, EXECUTE_BUSINESS_UNIT, HIGH_ALERT_NOTI_TEMPLATE_PK, LOW_ALERT_NOTI_TEMPLATE_PK 
  FROM G_DASHBOARD_CONFIG_WEB_BACKUP;

  DROP TABLE G_DASHBOARD_CONFIG_WEB_BACKUP;

  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go