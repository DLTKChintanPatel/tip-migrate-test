/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Claude Code
   date: 11/29/2025
   versions: 10.19
   issue: 2288695
   desc: 1. Add column NOTI_TEMPLT_ASSIGNED to FME_TYPE_HIST table for task assignment email template configuration.
         2. Create FME task assignment email template for FME module.
         3. Configure FME_TYPE_HIST records to use the new template.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @template_exists int
select @filename = 'm251129a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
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

    -- FME_TYPE_HIST --
	set @ex = dbo.columnExists('FME_TYPE_HIST', 'NOTI_TEMPLT_ASSIGNED');
	if @ex < 1
	begin
	  ALTER TABLE FME_TYPE_HIST ADD NOTI_TEMPLT_ASSIGNED nvarchar(100) NULL;
	  PRINT 'Column NOTI_TEMPLT_ASSIGNED added to FME_TYPE_HIST'
	end;

	-- Check if FME Task Assigned Template already exists --
	SELECT @template_exists = COUNT(*)
	FROM G_NOTIFICATION_TEMPLATE
	WHERE DESCRIPTION = 'Default FME Task Plan Template'
	AND MODULE_TYPE = 'FME';

	-- Create FME Task Assignment Email Template if it doesn't exist --
	IF @template_exists = 0
	BEGIN
		INSERT INTO G_NOTIFICATION_TEMPLATE (
			DESCRIPTION,
			BUSINESS_UNIT,
			MODULE_TYPE,
			SUBJECT,
			CONTENT,
			FROM_EMAIL,
			REVISED_BY,
			DATE_REVISED
		) VALUES (
			'Default FME Task Plan Template',
			'DEF',
			'FME',
			'FME Task Assignment - <FME Number>',
			'<p><b>Failure Mode Effects FME Document &lt;FME Number&gt; at Status &lt;FME Status&gt; in Business Unit &lt;Business Unit&gt; was assigned to &lt;Assign To&gt; (&lt;Assign To Details&gt;) on &lt;DATE_MODIFIED&gt; by &lt;Revised By&gt; (&lt;Revised By Details&gt;) on &lt;DATE_MODIFIED&gt;</b></p><p><br></p><p><b>Task(s) Assigned:</b><br>&lt;Task Action&gt;</p><p><br></p><p>&lt;Record Link&gt;</p>',
			'SMTP_USERNAME',
			'SYSTEM',
			GETUTCDATE()
		);

		PRINT 'Default FME Task Plan Template created successfully';
	END
	ELSE
	BEGIN
		PRINT 'Default FME Task Plan Template already exists, skipping creation';
	END;

	-- Configure FME_TYPE_HIST to use the new template --
	-- Use dynamic SQL to handle the newly added column
	DECLARE @sql NVARCHAR(MAX);
	SET @sql = N'UPDATE FME_TYPE_HIST
		SET NOTI_TEMPLT_ASSIGNED = ''Default FME Task Plan Template'',
			DATE_MODIFIED = GETUTCDATE(),
			WHO_MODIFIED = ''SYSTEM''
		WHERE (NOTI_TEMPLT_ASSIGNED IS NULL OR NOTI_TEMPLT_ASSIGNED = '''')
		AND SEND_TASK_EMAIL_ASSIGNED = ''T''';
	EXEC sp_executesql @sql;

	PRINT 'FME_TYPE_HIST records configured for task assignment emails';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
