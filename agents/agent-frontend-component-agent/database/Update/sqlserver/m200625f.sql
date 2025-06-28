/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/24/2020
   versions: WEB
      issue: TWJ-10
       desc: Migrating data from G_DASHBOARD_CONFIG, G_DASHBOARD_USER and G_DASHBOARD_VALUE to their corresponding _WEB tables
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200625f'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.13';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

	DECLARE 
	@itemId NUMERIC(10),
	@description NVARCHAR(50),
	@alertHigh NUMERIC(10),
	@alertLow NUMERIC(10),
	@alarmHigh NUMERIC(10),
	@alarmLow NUMERIC(10),
	@trendHigh NUMERIC(14,4),
	@trendLow NUMERIC(14,4),
	@period NVARCHAR(10),
	@periodType NVARCHAR(10),
	@trendAvg NVARCHAR(10),
	@trendSum NVARCHAR(10),
	@rStatus NVARCHAR(1),
	@drilldown NVARCHAR(64),
	@pk NUMERIC(10),
	@query NVARCHAR(MAX),
	@whoModified NVARCHAR(8),
	@dateModified DATETIME,
	@scheduleType NVARCHAR(10),
	@scheduleInterval NVARCHAR(20),
	@pointsToPlot NUMERIC(10),
	@pointsToSave NUMERIC(10),
	@lastRunTime DATETIME,
	@nextStartTime DATETIME,
	@executeBusinessUnit NVARCHAR(3),
	
	@userLoginId NVARCHAR(8),  
	@userBu NVARCHAR(3),  
	@userItemId NUMERIC(10),  
	@userDisplayOrder NUMERIC(10),  
	@userHighEmail NVARCHAR(1),  
	@userLowEmail NVARCHAR(1),  
	@userPk NUMERIC(10),  
	@userEmailSent NVARCHAR(1),  
	
	@valueItemId NUMERIC(10),  
	@valuePeriod NVARCHAR(10),  
	@valueSnapshot DATETIME,  
	@valueValue NUMERIC(10),  
	@valueSlope NUMERIC(11,4),  
	@valuePk NUMERIC(10),  
	
	@zNextId NUMERIC(10)
	
	set @ex = dbo.tableExists('G_DASHBOARD_CONFIG');
	if @ex > 0
	begin
	
		SET @zNextId = (SELECT NEXT_ID + 1 FROM Z_NEXT_ID zni WHERE zni.TABLE_NAME = 'G_DASHBOARD_CONFIG_WEB' AND zni.BUSINESS_UNIT = 'N/A' AND zni.FIELD_NAME = 'ITEMID')
		
		 DECLARE CurName CURSOR FAST_FORWARD READ_ONLY
		 FOR
			SELECT  ITEM_ID, DESCRIPTION, ALERT_HIGH, ALERT_LOW, ALARM_HIGH,
			ALARM_LOW, TREND_HIGH, TREND_LOW, PERIOD, PERIOD_TYPE, TREND_AVERAGE,
			TREND_SUM, R_STATUS, DRILLDOWN_TABLE, G_DASHBOARD_CONFIG_PK, QUERY, WHO_MODIFIED,
			DATE_MODIFIED, SCHEDULE_TYPE, SCHEDULE_INTERVAL, POINTS_TO_PLOT, POINTS_TO_SAVE,
			LAST_RUN_TIME, NEXT_START_TIME, EXECUTE_BUSINESS_UNIT
			FROM G_DASHBOARD_CONFIG
			WHERE ITEM_ID = '206'
		
		 OPEN CurName
		
		 FETCH NEXT FROM CurName INTO @itemId, @description, @alertHigh, @alertLow,
		 @alarmHigh, @alarmLow, @trendHigh, @trendLow, @period, @periodType, @trendAvg,
		 @trendSum, @rStatus, @drilldown, @pk, @query, @whoModified, @dateModified, @scheduleType,
		 @scheduleInterval, @pointsToPlot, @pointsToSave, @lastRunTime, @nextStartTime, @executeBusinessUnit
		
		 WHILE @@FETCH_STATUS = 0
			BEGIN
				/*G_DASHBOARD_USER_WEB population starts*/
				
				DECLARE CurNameUser CURSOR FAST_FORWARD READ_ONLY
				FOR
				SELECT  LOGINID, BUSINESS_UNIT, ITEM_ID, DISPLAY_ORDER, EMAIL_ON_ALERT_HIGH, EMAIL_ON_ALERT_LOW, G_DASHBOARD_USER_PK, EMAIL_SENT
				FROM G_DASHBOARD_USER gdu
				WHERE gdu.ITEM_ID = @itemId
				
				OPEN CurNameUser
				
				FETCH NEXT FROM CurNameUser INTO @userLoginId, @userBu, @userItemId, @userDisplayOrder, @userHighEmail, @userLowEmail, @userPk, @userEmailSent
				
				WHILE @@FETCH_STATUS = 0
				BEGIN
				
					INSERT  INTO G_DASHBOARD_USER_WEB ( LOGINID, BUSINESS_UNIT, ITEM_ID, DISPLAY_ORDER, EMAIL_ON_ALERT_HIGH, EMAIL_ON_ALERT_LOW, EMAIL_SENT )
					VALUES  ( @userLoginId, @userBu, @zNextId, @userDisplayOrder, @userHighEmail, @userLowEmail,  @userEmailSent )
				
					FETCH NEXT FROM CurNameUser INTO @userLoginId, @userBu, @userItemId, @userDisplayOrder, @userHighEmail, @userLowEmail, @userPk, @userEmailSent
				
				END
				
				CLOSE CurNameUser
				DEALLOCATE CurNameUser
				
				 /*G_DASHBOARD_USER_WEB population ends*/
				
				/*G_DASHBOARD_VALUE_WEB population starts*/

				DECLARE CurNameValue CURSOR FAST_FORWARD READ_ONLY
				FOR
				SELECT  ITEM_ID, PERIOD, SNAPSHOT_DATETIME, VALUE, SLOPE, G_DASHBOARD_VALUE_PK
				FROM G_DASHBOARD_VALUE gdu
				WHERE gdu.ITEM_ID = @itemId
				
				OPEN CurNameValue
				
				FETCH NEXT FROM CurNameValue INTO @valueItemId ,@valuePeriod  ,@valueSnapshot ,@valueValue ,@valueSlope ,@valuePk
				
				WHILE @@FETCH_STATUS = 0
				BEGIN
				
					INSERT  INTO G_DASHBOARD_VALUE_WEB ( ITEM_ID, SNAPSHOT_DATETIME, VALUE, SLOPE )
					VALUES  ( @zNextId, @valueSnapshot, @valueValue, @valueSlope )
				
					FETCH NEXT FROM CurNameValue INTO @valueItemId ,@valuePeriod  ,@valueSnapshot ,@valueValue ,@valueSlope ,@valuePk
				
				END
				
				CLOSE CurNameValue
				DEALLOCATE CurNameValue
				
				/*G_DASHBOARD_VALUE_WEB population ends*/
				
				/*G_DASHBOARD_CONFIG_WEB population starts*/
		
				INSERT  INTO G_DASHBOARD_CONFIG_WEB( ITEM_ID, DESCRIPTION, ALERT_HIGH, ALERT_LOW,
				ALARM_HIGH, ALARM_LOW, R_STATUS, DRILLDOWN_TABLE, QUERY,
				WHO_MODIFIED, DATE_MODIFIED, SCHEDULE_TYPE, SCHEDULE_INTERVAL,
				LAST_RUN_TIME, NEXT_START_TIME, TREND_HIGH, TREND_LOW, POINTS_TO_PLOT, POINTS_TO_SAVE, IS_DEFINED )
				
				VALUES  ( @zNextId, @description, @alertHigh, @alertLow,
				@alarmHigh, @alarmLow, @rStatus, @drillDown, @query,
				@whoModified, @dateModified, @scheduleType, @scheduleInterval,
				@lastRunTime, @nextStartTime, @trendHigh, @trendLow, @pointsToPlot, @pointsToSave, 'F')
				
				/*G_DASHBOARD_CONFIG_WEB population ends*/
				
				/*Updating zNextId AND cursor*/
		
				FETCH NEXT FROM CurName INTO @itemId, @description, @alertHigh, @alertLow,
				 @alarmHigh, @alarmLow, @trendHigh, @trendLow, @period, @periodType, @trendAvg,
				 @trendSum, @rStatus, @drilldown, @pk, @query, @whoModified, @dateModified, @scheduleType,
				 @scheduleInterval, @pointsToPlot, @pointsToSave, @lastRunTime, @nextStartTime, @executeBusinessUnit
			   
				Set @zNextId = @zNextId + 1
		
			END
		
		 CLOSE CurName
		 DEALLOCATE CurName
			   
		UPDATE Z_NEXT_ID SET NEXT_ID = @zNextId WHERE TABLE_NAME = 'G_DASHBOARD_CONFIG_WEB' AND BUSINESS_UNIT = 'N/A' AND FIELD_NAME = 'ITEMID'
	end;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go