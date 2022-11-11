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
		UPDATE APQ_TYPE SET NOTIFI_TEMPLT_ESCALATION =  SUBSTR(APQ_TYPE.NOTIFI_TEMPLT_ESCALATION,1,8) || 'APQ ' || SUBSTR(APQ_TYPE.NOTIFI_TEMPLT_ESCALATION, 9)
        WHERE APQ_TYPE.NOTIFI_TEMPLT_ESCALATION IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE APQ_TYPE SET NOTIFI_TEMPLT_REASSIGNED =  SUBSTR(APQ_TYPE.NOTIFI_TEMPLT_REASSIGNED,1,8) || 'APQ ' || SUBSTR(APQ_TYPE.NOTIFI_TEMPLT_REASSIGNED, 9)
        WHERE APQ_TYPE.NOTIFI_TEMPLT_REASSIGNED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE APQ_TYPE SET NOTIFI_TEMPLT_TASK_COMPLETED =  SUBSTR(APQ_TYPE.NOTIFI_TEMPLT_TASK_COMPLETED,1,8) || 'APQ ' || SUBSTR(APQ_TYPE.NOTIFI_TEMPLT_TASK_COMPLETED, 9)
        WHERE APQ_TYPE.NOTIFI_TEMPLT_TASK_COMPLETED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE APQ_TYPE SET NOTIFI_TEMPLT_WARN_USER =  SUBSTR(APQ_TYPE.NOTIFI_TEMPLT_WARN_USER,1,8) || 'APQ '  || SUBSTR(APQ_TYPE.NOTIFI_TEMPLT_WARN_USER, 9)
        WHERE APQ_TYPE.NOTIFI_TEMPLT_WARN_USER IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

        
		-- APQ_TYPE_HIST table

		BEGIN
		UPDATE APQ_TYPE_HIST SET NOTIFI_TEMPLT_ESCALATION =  SUBSTR(APQ_TYPE_HIST.NOTIFI_TEMPLT_ESCALATION,1,8) || 'APQ ' || SUBSTR(APQ_TYPE_HIST.NOTIFI_TEMPLT_ESCALATION, 9)
        WHERE APQ_TYPE_HIST.NOTIFI_TEMPLT_ESCALATION IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE APQ_TYPE_HIST SET NOTIFI_TEMPLT_REASSIGNED =  SUBSTR(APQ_TYPE_HIST.NOTIFI_TEMPLT_REASSIGNED,1,8) || 'APQ ' || SUBSTR(APQ_TYPE_HIST.NOTIFI_TEMPLT_REASSIGNED, 9)
        WHERE APQ_TYPE_HIST.NOTIFI_TEMPLT_REASSIGNED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE APQ_TYPE_HIST SET NOTIFI_TEMPLT_TASK_COMPLETED =  SUBSTR(APQ_TYPE_HIST.NOTIFI_TEMPLT_TASK_COMPLETED,1,8) || 'APQ ' || SUBSTR(APQ_TYPE_HIST.NOTIFI_TEMPLT_TASK_COMPLETED, 9)
        WHERE APQ_TYPE_HIST.NOTIFI_TEMPLT_TASK_COMPLETED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE APQ_TYPE_HIST SET NOTIFI_TEMPLT_WARN_USER =  SUBSTR(APQ_TYPE_HIST.NOTIFI_TEMPLT_WARN_USER,1,8) || 'APQ ' || SUBSTR(APQ_TYPE_HIST.NOTIFI_TEMPLT_WARN_USER, 9)
        WHERE APQ_TYPE_HIST.NOTIFI_TEMPLT_WARN_USER IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;


        -- FME_TYPE table

		BEGIN
		UPDATE FME_TYPE SET NOTIFI_TEMPLT_ESCALATION =  SUBSTR(FME_TYPE.NOTIFI_TEMPLT_ESCALATION,1,8) || 'FME ' || SUBSTR(FME_TYPE.NOTIFI_TEMPLT_ESCALATION, 9)
        WHERE FME_TYPE.NOTIFI_TEMPLT_ESCALATION IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE FME_TYPE SET NOTIFI_TEMPLT_REASSIGNED =  SUBSTR(FME_TYPE.NOTIFI_TEMPLT_REASSIGNED,1,8) || 'FME ' || SUBSTR(FME_TYPE.NOTIFI_TEMPLT_REASSIGNED, 9)
        WHERE FME_TYPE.NOTIFI_TEMPLT_REASSIGNED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE FME_TYPE SET NOTIFI_TEMPLT_TASK_COMPLETED =  SUBSTR(FME_TYPE.NOTIFI_TEMPLT_TASK_COMPLETED,1,8) || 'FME ' || SUBSTR(FME_TYPE.NOTIFI_TEMPLT_TASK_COMPLETED, 9)
        WHERE FME_TYPE.NOTIFI_TEMPLT_TASK_COMPLETED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE FME_TYPE SET NOTIFI_TEMPLT_WARN_USER =  SUBSTR(FME_TYPE.NOTIFI_TEMPLT_WARN_USER,1,8) || 'FME ' || SUBSTR(FME_TYPE.NOTIFI_TEMPLT_WARN_USER, 9)
        WHERE FME_TYPE.NOTIFI_TEMPLT_WARN_USER IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;



		-- FME_TYPE_HIST table

		
		BEGIN
		UPDATE FME_TYPE_HIST SET NOTIFI_TEMPLT_ESCALATION =  SUBSTR(FME_TYPE_HIST.NOTIFI_TEMPLT_ESCALATION,1,8) || 'FME ' || SUBSTR(FME_TYPE_HIST.NOTIFI_TEMPLT_ESCALATION, 9)
        WHERE FME_TYPE_HIST.NOTIFI_TEMPLT_ESCALATION IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE FME_TYPE_HIST SET NOTIFI_TEMPLT_REASSIGNED =  SUBSTR(FME_TYPE_HIST.NOTIFI_TEMPLT_REASSIGNED,1,8) || 'FME ' || SUBSTR(FME_TYPE_HIST.NOTIFI_TEMPLT_REASSIGNED, 9)
        WHERE FME_TYPE_HIST.NOTIFI_TEMPLT_REASSIGNED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE FME_TYPE_HIST SET NOTIFI_TEMPLT_TASK_COMPLETED =  SUBSTR(FME_TYPE_HIST.NOTIFI_TEMPLT_TASK_COMPLETED,1,8) || 'FME ' || SUBSTR(FME_TYPE_HIST.NOTIFI_TEMPLT_TASK_COMPLETED, 9)
        WHERE FME_TYPE_HIST.NOTIFI_TEMPLT_TASK_COMPLETED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE FME_TYPE_HIST SET NOTIFI_TEMPLT_WARN_USER =  SUBSTR(FME_TYPE_HIST.NOTIFI_TEMPLT_WARN_USER,1,8) || 'FME ' || SUBSTR(FME_TYPE_HIST.NOTIFI_TEMPLT_WARN_USER, 9)
        WHERE FME_TYPE_HIST.NOTIFI_TEMPLT_WARN_USER IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

        -- RSK_TYPE table

		BEGIN
		UPDATE RSK_TYPE SET NOTI_TEMPLT_ESCALATION =  SUBSTR(RSK_TYPE.NOTI_TEMPLT_ESCALATION,1,8) || 'RSK ' || SUBSTR(RSK_TYPE.NOTI_TEMPLT_ESCALATION, 9)
        WHERE RSK_TYPE.NOTI_TEMPLT_ESCALATION IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE RSK_TYPE SET NOTI_TEMPLT_REASSIGNED =  SUBSTR(RSK_TYPE.NOTI_TEMPLT_REASSIGNED,1,8) || 'RSK ' || SUBSTR(RSK_TYPE.NOTI_TEMPLT_REASSIGNED, 9)
        WHERE RSK_TYPE.NOTI_TEMPLT_REASSIGNED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE RSK_TYPE SET NOTI_TEMPLT_ASSIGNED =  SUBSTR(RSK_TYPE.NOTI_TEMPLT_ASSIGNED,1,8) || 'RSK ' || SUBSTR(RSK_TYPE.NOTI_TEMPLT_ASSIGNED, 9)
        WHERE RSK_TYPE.NOTI_TEMPLT_ASSIGNED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE RSK_TYPE SET NOTI_TEMPLT_WARN_USER =  SUBSTR(RSK_TYPE.NOTI_TEMPLT_WARN_USER,1,8) || 'RSK ' || SUBSTR(RSK_TYPE.NOTI_TEMPLT_WARN_USER, 9)
        WHERE RSK_TYPE.NOTI_TEMPLT_WARN_USER IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;


		-- RSK_TYPE_HIST table

		BEGIN
		UPDATE RSK_TYPE_HIST SET NOTI_TEMPLT_ESCALATION =  SUBSTR(RSK_TYPE_HIST.NOTI_TEMPLT_ESCALATION,1,8) || 'RSK ' || SUBSTR(RSK_TYPE_HIST.NOTI_TEMPLT_ESCALATION, 9)
        WHERE RSK_TYPE_HIST.NOTI_TEMPLT_ESCALATION IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE RSK_TYPE_HIST SET NOTI_TEMPLT_REASSIGNED =  SUBSTR(RSK_TYPE_HIST.NOTI_TEMPLT_REASSIGNED,1,8) || 'RSK ' || SUBSTR(RSK_TYPE_HIST.NOTI_TEMPLT_REASSIGNED, 9)
        WHERE RSK_TYPE_HIST.NOTI_TEMPLT_REASSIGNED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE RSK_TYPE_HIST SET NOTI_TEMPLT_ASSIGNED =  SUBSTR(RSK_TYPE_HIST.NOTI_TEMPLT_ASSIGNED,1,8) || 'RSK ' || SUBSTR(RSK_TYPE_HIST.NOTI_TEMPLT_ASSIGNED, 9)
        WHERE RSK_TYPE_HIST.NOTI_TEMPLT_ASSIGNED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE RSK_TYPE_HIST SET NOTI_TEMPLT_WARN_USER =  SUBSTR(RSK_TYPE_HIST.NOTI_TEMPLT_WARN_USER,1,8) || 'RSK ' || SUBSTR(RSK_TYPE_HIST.NOTI_TEMPLT_WARN_USER, 9)
        WHERE RSK_TYPE_HIST.NOTI_TEMPLT_WARN_USER IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

        -- CM_TYPE table

		BEGIN
		UPDATE CM_TYPE SET NOTIFI_TEMPLT_ESCALATION =  SUBSTR(CM_TYPE.NOTIFI_TEMPLT_ESCALATION,1,8) || 'CM ' || SUBSTR(CM_TYPE.NOTIFI_TEMPLT_ESCALATION, 9)
        WHERE CM_TYPE.NOTIFI_TEMPLT_ESCALATION IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE CM_TYPE SET NOTIFI_TEMPLT_REASSIGNED =  SUBSTR(CM_TYPE.NOTIFI_TEMPLT_REASSIGNED,1,8) || 'CM ' || SUBSTR(CM_TYPE.NOTIFI_TEMPLT_REASSIGNED, 9)
        WHERE CM_TYPE.NOTIFI_TEMPLT_REASSIGNED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE CM_TYPE SET NOTIFI_TEMPLT_TASK_COMPLETED =  SUBSTR(CM_TYPE.NOTIFI_TEMPLT_TASK_COMPLETED,1,8) || 'CM ' || SUBSTR(CM_TYPE.NOTIFI_TEMPLT_TASK_COMPLETED, 9)
        WHERE CM_TYPE.NOTIFI_TEMPLT_TASK_COMPLETED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE CM_TYPE SET NOTIFI_TEMPLT_WARN_USER =  SUBSTR(CM_TYPE.NOTIFI_TEMPLT_WARN_USER,1,8) || 'CM ' || SUBSTR(CM_TYPE.NOTIFI_TEMPLT_WARN_USER, 9)
        WHERE CM_TYPE.NOTIFI_TEMPLT_WARN_USER IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;


		-- CM_TYPE_HIST table

		BEGIN
		UPDATE CM_TYPE_HIST SET NOTIFI_TEMPLT_ESCALATION =  SUBSTR(CM_TYPE_HIST.NOTIFI_TEMPLT_ESCALATION,1,8) || 'CM ' || SUBSTR(CM_TYPE_HIST.NOTIFI_TEMPLT_ESCALATION, 9)
        WHERE CM_TYPE_HIST.NOTIFI_TEMPLT_ESCALATION IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE CM_TYPE_HIST SET NOTIFI_TEMPLT_REASSIGNED =  SUBSTR(CM_TYPE_HIST.NOTIFI_TEMPLT_REASSIGNED,1,8) || 'CM ' || SUBSTR(CM_TYPE_HIST.NOTIFI_TEMPLT_REASSIGNED, 9)
        WHERE CM_TYPE_HIST.NOTIFI_TEMPLT_REASSIGNED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE CM_TYPE_HIST SET NOTIFI_TEMPLT_TASK_COMPLETED =  SUBSTR(CM_TYPE_HIST.NOTIFI_TEMPLT_TASK_COMPLETED,1,8) || 'CM ' || SUBSTR(CM_TYPE_HIST.NOTIFI_TEMPLT_TASK_COMPLETED, 9)
        WHERE CM_TYPE_HIST.NOTIFI_TEMPLT_TASK_COMPLETED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
	   	END;

		BEGIN
		UPDATE CM_TYPE_HIST SET NOTIFI_TEMPLT_WARN_USER =  SUBSTR(CM_TYPE_HIST.NOTIFI_TEMPLT_WARN_USER,1,8) || 'CM ' || SUBSTR(CM_TYPE_HIST.NOTIFI_TEMPLT_WARN_USER, 9)
        WHERE CM_TYPE_HIST.NOTIFI_TEMPLT_WARN_USER IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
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
