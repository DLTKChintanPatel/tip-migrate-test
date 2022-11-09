/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 11/09/2022
   versions: 10.0.0.17
   issue: TWJ-7194
   desc: Add module code in notification columns for CM_TYPE, APQ_TYPE, RSK_TYPE, FME_TYPE, CM_TYPE_HIST,
         APQ_TYPE_HIST, RSK_TYPE_HIST and FME_TYPE_HIST table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;

BEGIN
  filename := 'o221109a';
  res := update_begin_step(filename, '10.0.0.17');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------

      -- APQ_TYPE table

		BEGIN
		EXECUTE IMMEDIATE
		'UPDATE APQ_TYPE SET NOTIFI_TEMPLT_ESCALATION = "Default APQ Escalation Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE APQ_TYPE SET NOTIFI_TEMPLT_REASSIGNED = "Default APQ Reassignment Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE APQ_TYPE SET NOTIFI_TEMPLT_TASK_COMPLETED = "Default APQ Task Plan Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE APQ_TYPE SET NOTIFI_TEMPLT_WARN_USER = "Default APQ Warn User Template"';
	   	END;
        
		-- APQ_TYPE_HIST table

		BEGIN
		EXECUTE IMMEDIATE
		'UPDATE APQ_TYPE_HIST SET NOTIFI_TEMPLT_ESCALATION = "Default APQ Escalation Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE APQ_TYPE_HIST SET NOTIFI_TEMPLT_REASSIGNED = "Default APQ Reassignment Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE APQ_TYPE_HIST SET NOTIFI_TEMPLT_TASK_COMPLETED = "Default APQ Task Plan Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE APQ_TYPE_HIST SET NOTIFI_TEMPLT_WARN_USER = "Default APQ Warn User Template"';
	   	END;

        -- FME_TYPE table

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE FME_TYPE SET NOTIFI_TEMPLT_ESCALATION = "Default FME Escalation Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE FME_TYPE SET NOTIFI_TEMPLT_REASSIGNED = "Default FME Reassignment Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE FME_TYPE SET NOTIFI_TEMPLT_TASK_COMPLETED = "Default FME Task Plan Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE FME_TYPE SET NOTIFI_TEMPLT_WARN_USER = "Default FME Warn User Template"';
	   	END;

		-- FME_TYPE_HIST table

		BEGIN
		EXECUTE IMMEDIATE
		'UPDATE FME_TYPE_HIST SET NOTIFI_TEMPLT_ESCALATION = "Default FME Escalation Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE FME_TYPE_HIST SET NOTIFI_TEMPLT_REASSIGNED = "Default FME Reassignment Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE FME_TYPE_HIST SET NOTIFI_TEMPLT_TASK_COMPLETED = "Default FME Task Plan Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE FME_TYPE_HIST SET NOTIFI_TEMPLT_WARN_USER = "Default FME Warn User Template"';
	   	END;

        -- RSK_TYPE table

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE RSK_TYPE SET NOTI_TEMPLT_ESCALATION = "Default RSK Escalation Template"';
	   		END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE RSK_TYPE SET NOTI_TEMPLT_REASSIGNED = "Default RSK Reassignment Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE RSK_TYPE SET NOTI_TEMPLT_ASSIGNED = "Default RSK Task Plan Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE RSK_TYPE SET NOTI_TEMPLT_WARN_USER = "Default RSK Warn User Template"';
	   	END;

		-- RSK_TYPE_HIST table

		   BEGIN
		EXECUTE IMMEDIATE
		'UPDATE RSK_TYPE_HIST SET NOTI_TEMPLT_ESCALATION = "Default RSK Escalation Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE RSK_TYPE_HIST SET NOTI_TEMPLT_REASSIGNED = "Default RSK Reassignment Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE RSK_TYPE_HIST SET NOTI_TEMPLT_ASSIGNED = "Default RSK Task Plan Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE RSK_TYPE_HIST SET NOTI_TEMPLT_WARN_USER = "Default RSK Warn User Template"';
	   	END;

        -- CM_TYPE table

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE CM_TYPE SET NOTIFI_TEMPLT_ESCALATION = "Default CM Escalation Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE CM_TYPE SET NOTIFI_TEMPLT_REASSIGNED = "Default CM Reassignment Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE CM_TYPE SET NOTIFI_TEMPLT_TASK_COMPLETED = "Default CM Task Plan Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE CM_TYPE SET NOTIFI_TEMPLT_WARN_USER = "Default CM Warn User Template"';
	   	END;

		-- CM_TYPE_HIST table

		 BEGIN
		EXECUTE IMMEDIATE
		'UPDATE CM_TYPE SET NOTIFI_TEMPLT_ESCALATION = "Default CM Escalation Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE CM_TYPE SET NOTIFI_TEMPLT_REASSIGNED = "Default CM Reassignment Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE CM_TYPE SET NOTIFI_TEMPLT_TASK_COMPLETED = "Default CM Task Plan Template"';
	   	END;

        BEGIN
		EXECUTE IMMEDIATE
		'UPDATE CM_TYPE SET NOTIFI_TEMPLT_WARN_USER = "Default CM Warn User Template"';
	   	END;

		
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
    end;
  End If;	 
END;
/

Exit;
