/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: enosis
       date: 04/13/2020
   versions: 10.0.0.12
      issue: TQ-2307
       desc: Add column in GT Type Ext for Program notification template. Insert the default template for all business unit. Update the program notification template value to default for existing gtType 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200413a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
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
	

	  set @ex = dbo.columnExists('GT_TYPE_EXT', 'GT_PRG_NOTIF_TEMPLT');
    
    if @ex < 1
    begin
      ALTER TABLE GT_TYPE_EXT ADD GT_PRG_NOTIF_TEMPLT nvarchar(100) DEFAULT 'Default GT Program Notification Template' NULL;
    end;

    set @ex = dbo.columnExists('GT_TYPE_EXT_HIST', 'GT_PRG_NOTIF_TEMPLT');
    
    if @ex < 1
    begin
      ALTER TABLE GT_TYPE_EXT_HIST ADD GT_PRG_NOTIF_TEMPLT nvarchar(100) DEFAULT 'Default GT Program Notification Template' NULL;
    end;
  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go


DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200413a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE GT_TYPE_EXT SET GT_PRG_NOTIF_TEMPLT = 'Default GT Program Notification Template' WHERE GT_PRG_NOTIF_TEMPLT IS NULL;
    UPDATE GT_TYPE_EXT_HIST SET GT_PRG_NOTIF_TEMPLT = 'Default GT Program Notification Template' WHERE GT_PRG_NOTIF_TEMPLT IS NULL;

    INSERT INTO 
      G_NOTIFICATION_TEMPLATE
      (DESCRIPTION,
      BUSINESS_UNIT,
      MODULE_TYPE,
      SUBJECT,
      FROM_EMAIL,
      CONTENT)
    SELECT 'Default GT Program Notification Template',
      BUSINESS_UNIT,
      'GT',
      'Asset Number <ASSET_NUMBER> has Been Checked out to Customer <CUSTOMER_NUMBER>',
      'SMTP_USERNAME',
      '<p>GT Asset &lt;ASSET_NUMBER&gt; in  Asset Type(&lt;GT_TYPE&gt;) and Stock Room Location (&lt;STOCK_ROOM&gt;) has Been Checked out to Customer (&lt;CUSTOMER_NUMBER&gt;).</p><p><br></p><p>Calibration Due (&lt;CALIBRATION_DUE_DATE&gt;), Transaction Due (&lt;TRANSACTION_DUE_DATE&gt;) or Preventive Maintenance Due (&lt;PM_DUE_DATE&gt;) in Business Unit &lt;BUSINESS_UNIT&gt;</p><p>&lt;CHECKED_OUT_BY&gt; &lt;CHECKED_OUT_BY.FIRSTNAME_LASTNAME_EMAIL&gt;</p>'
    FROM G_BUSINESS_UNIT
    WHERE R_STATUS = 'A'
      AND BUSINESS_UNIT NOT IN (
        SELECT BUSINESS_UNIT
      FROM G_NOTIFICATION_TEMPLATE
      WHERE DESCRIPTION = 'Default GT Program Notification Template' AND MODULE_TYPE = 'GT');
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go