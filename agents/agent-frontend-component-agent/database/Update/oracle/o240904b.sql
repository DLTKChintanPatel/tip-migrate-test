/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 09/04/2024
   versions: 10.19
      issue: 2062796
       desc: Insert Planning Approval Type Default Notification Templates for Existing Business Units in G_NOTIFICATION_TEMPLATE.
*/
SET DEFINE OFF;
DECLARE
	filename varchar(10);
	res NUMBER;
BEGIN
	filename := 'o240904b';
	res := update_begin_step(filename, '10.19');
	IF res = 1 then
		BEGIN
			dbms_output.put_line(concat('skipped ', filename));
			RETURN;
		END;
	ELSE
		BEGIN
			dbms_output.put_line(concat('execute ', filename));
			-- ----------------------------------------------------------------------
			--			Put all SQL statements here
			-- ----------------------------------------------------------------------

			BEGIN
        		Execute Immediate
				  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default Mfg. Plan Template'', BUSINESS_UNIT, ''PLAN_APPR_TYPE_MFG'', ''TIPQA Alert'', ''SMTP_USERNAME'', ''<p>Plan Number \&lt;Plan Number\&gt; Plan Revision \&lt;Plan Revision\&gt; for Part Number \&lt;Part Number\&gt; Part Description \&lt;Part Description\&gt; Part Revision \&lt;Part Revision\&gt; Business Unit \&lt;Business Unit\&gt; is at an Approval Status of \&#39;Waiting\&#39;  for the following Responsible For Approval Login / Approval Group : \&lt;Responsible for Approval\&gt; </p>'' FROM G_BUSINESS_UNIT GROUP BY BUSINESS_UNIT HAVING BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default Mfg. Plan Template'' and MODULE_TYPE = ''PLAN_APPR_TYPE_MFG'')';

				Execute Immediate
				  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION, BUSINESS_UNIT, MODULE_TYPE, SUBJECT, FROM_EMAIL, CONTENT) SELECT ''Default Work Order Template'', BUSINESS_UNIT, ''PLAN_APPR_TYPE_WO'', ''TIPQA Alert'', ''SMTP_USERNAME'', ''<p>Work Order \&lt;Work Order\&gt; Change Event \&lt;Change Event Number\&gt; for Part Number \&lt;Part Number\&gt; Part Description \&lt;Part Description\&gt; Part Revision \&lt;Part Revision\&gt; Business Unit \&lt;Business Unit\&gt; is at an Approval Status of \&#39;Waiting\&#39;  for the following Responsible For Approval Login / Approval Group : \&lt;Responsible for Approval\&gt; </p>'' FROM G_BUSINESS_UNIT GROUP BY BUSINESS_UNIT HAVING BUSINESS_UNIT NOT IN (SELECT BUSINESS_UNIT FROM G_NOTIFICATION_TEMPLATE WHERE DESCRIPTION = ''Default Work Order Template'' and MODULE_TYPE = ''PLAN_APPR_TYPE_WO'')';
			END;

			-- ----------------------------------------------------------------------
			-- This EXECUTE MUST be here to prevent this batch from running again
			-- ----------------------------------------------------------------------
			 update_end_step(filename);
			 commit;
		END;
	END If;
END;
/

Exit;