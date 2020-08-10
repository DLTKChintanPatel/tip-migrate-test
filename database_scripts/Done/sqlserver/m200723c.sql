/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/23/2020
   versions: WEB
      issue: TWJ-517
       desc: Insert default templates for dashboard alerts
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @buCursor CURSOR;
DECLARE @businessUnit NVARCHAR(12);

select @filename = 'm200723c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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
		  
	BEGIN
		SET @buCursor = CURSOR FOR
			select DISTINCT BUSINESS_UNIT FROM  G_BUSINESS_UNIT
		OPEN @buCursor 
			FETCH NEXT FROM @buCursor 
			INTO @businessUnit
			
			WHILE @@FETCH_STATUS = 0
			BEGIN
			    select @cnt = count(1) from G_NOTIFICATION_TEMPLATE where BUSINESS_UNIT = @businessUnit and DESCRIPTION = 'Default High Alert Notification' and MODULE_TYPE = 'DASHBO';
				if @cnt < 1
				BEGIN
				  INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) VALUES('Default High Alert Notification', @businessUnit, 'DASHBO','Trend <Trend Name> Has Reached or Exceeded the High Alert', 'SMTP_USERNAME', 'The email is being sent to let you know that the Dashboard Trend <Trend Name>, has reached or exceeded the high limit <Limit> with the Value of <Value>.');
				End;
				
				select @cnt = count(1) from G_NOTIFICATION_TEMPLATE where BUSINESS_UNIT = @businessUnit and DESCRIPTION = 'Default Low Alert Notification' and MODULE_TYPE = 'DASHBO';
				if @cnt < 1
				BEGIN
				  INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) VALUES('Default Low Alert Notification', @businessUnit, 'DASHBO','Trend <Trend Name> Has Reached or Gone Below the Low Alert', 'SMTP_USERNAME', 'The email is being sent to let you know that the Dashboard Trend <Trend Name>, has reached or gone below the low limit <Limit> with the Value of <Value>.');
				End;
				FETCH NEXT FROM @buCursor 
					INTO @businessUnit
			END
		CLOSE @buCursor ;
		DEALLOCATE @buCursor;
	END

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go