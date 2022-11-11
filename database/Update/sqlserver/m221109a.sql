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

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm221109a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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

    -- APQ_TYPE table

    BEGIN
    UPDATE APQ_TYPE SET NOTIFI_TEMPLT_ESCALATION =  STUFF(APQ_TYPE.NOTIFI_TEMPLT_ESCALATION, 9, 0, 'APQ ') 
    WHERE APQ_TYPE.NOTIFI_TEMPLT_ESCALATION IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE APQ_TYPE SET NOTIFI_TEMPLT_REASSIGNED =  STUFF(APQ_TYPE.NOTIFI_TEMPLT_REASSIGNED, 9, 0, 'APQ ')
    WHERE APQ_TYPE.NOTIFI_TEMPLT_REASSIGNED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE APQ_TYPE SET NOTIFI_TEMPLT_TASK_COMPLETED =  STUFF(APQ_TYPE.NOTIFI_TEMPLT_TASK_COMPLETED, 9, 0, 'APQ ') 
    WHERE APQ_TYPE.NOTIFI_TEMPLT_TASK_COMPLETED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE APQ_TYPE SET NOTIFI_TEMPLT_WARN_USER =  STUFF(APQ_TYPE.NOTIFI_TEMPLT_WARN_USER, 9, 0, 'APQ ') 
    WHERE APQ_TYPE.NOTIFI_TEMPLT_WARN_USER IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END


    -- APQ_TYPE_HIST

    BEGIN
    UPDATE APQ_TYPE_HIST SET NOTIFI_TEMPLT_ESCALATION =  STUFF(APQ_TYPE_HIST.NOTIFI_TEMPLT_ESCALATION, 9, 0, 'APQ ') 
    WHERE APQ_TYPE_HIST.NOTIFI_TEMPLT_ESCALATION IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE APQ_TYPE_HIST SET NOTIFI_TEMPLT_REASSIGNED =  STUFF(APQ_TYPE_HIST.NOTIFI_TEMPLT_REASSIGNED, 9, 0, 'APQ ')
    WHERE APQ_TYPE_HIST.NOTIFI_TEMPLT_REASSIGNED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE APQ_TYPE_HIST SET NOTIFI_TEMPLT_TASK_COMPLETED =  STUFF(APQ_TYPE_HIST.NOTIFI_TEMPLT_TASK_COMPLETED, 9, 0, 'APQ ') 
    WHERE APQ_TYPE_HIST.NOTIFI_TEMPLT_TASK_COMPLETED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE APQ_TYPE_HIST SET NOTIFI_TEMPLT_WARN_USER =  STUFF(APQ_TYPE_HIST.NOTIFI_TEMPLT_WARN_USER, 9, 0, 'APQ ') 
    WHERE APQ_TYPE_HIST.NOTIFI_TEMPLT_WARN_USER IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    -- RSK_TYPE table

    BEGIN
    UPDATE RSK_TYPE SET NOTI_TEMPLT_ESCALATION =  STUFF(RSK_TYPE.NOTI_TEMPLT_ESCALATION, 9, 0, 'RSK ') 
    WHERE RSK_TYPE.NOTI_TEMPLT_ESCALATION IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE RSK_TYPE SET NOTI_TEMPLT_REASSIGNED =  STUFF(RSK_TYPE.NOTI_TEMPLT_REASSIGNED, 9, 0, 'RSK ')
    WHERE RSK_TYPE.NOTI_TEMPLT_REASSIGNED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE RSK_TYPE SET NOTI_TEMPLT_ASSIGNED =  STUFF(RSK_TYPE.NOTI_TEMPLT_ASSIGNED, 9, 0, 'RSK ')
    WHERE RSK_TYPE.NOTI_TEMPLT_ASSIGNED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE RSK_TYPE SET NOTI_TEMPLT_WARN_USER =  STUFF(RSK_TYPE.NOTI_TEMPLT_WARN_USER, 9, 0, 'RSK ')
    WHERE RSK_TYPE.NOTI_TEMPLT_WARN_USER IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END


    -- RSK_TYPE_HIST

    BEGIN
    UPDATE RSK_TYPE_HIST SET NOTI_TEMPLT_ESCALATION =  STUFF(RSK_TYPE_HIST.NOTI_TEMPLT_ESCALATION, 9, 0, 'RSK ') 
    WHERE RSK_TYPE_HIST.NOTI_TEMPLT_ESCALATION IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE RSK_TYPE_HIST SET NOTI_TEMPLT_REASSIGNED =  STUFF(RSK_TYPE_HIST.NOTI_TEMPLT_REASSIGNED, 9, 0, 'RSK ')
    WHERE RSK_TYPE_HIST.NOTI_TEMPLT_REASSIGNED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE RSK_TYPE_HIST SET NOTI_TEMPLT_ASSIGNED =  STUFF(RSK_TYPE_HIST.NOTI_TEMPLT_ASSIGNED, 9, 0, 'RSK ')
    WHERE RSK_TYPE_HIST.NOTI_TEMPLT_ASSIGNED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE RSK_TYPE_HIST SET NOTI_TEMPLT_WARN_USER =  STUFF(RSK_TYPE_HIST.NOTI_TEMPLT_WARN_USER, 9, 0, 'RSK ')
    WHERE RSK_TYPE_HIST.NOTI_TEMPLT_WARN_USER IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    -- FME_TYPE table

    BEGIN
    UPDATE FME_TYPE SET NOTIFI_TEMPLT_ESCALATION =  STUFF(FME_TYPE.NOTIFI_TEMPLT_ESCALATION, 9, 0, 'FME ') 
    WHERE FME_TYPE.NOTIFI_TEMPLT_ESCALATION IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE FME_TYPE SET NOTIFI_TEMPLT_REASSIGNED =  STUFF(FME_TYPE.NOTIFI_TEMPLT_REASSIGNED, 9, 0, 'FME ')
    WHERE FME_TYPE.NOTIFI_TEMPLT_REASSIGNED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE FME_TYPE SET NOTIFI_TEMPLT_TASK_COMPLETED =  STUFF(FME_TYPE.NOTIFI_TEMPLT_TASK_COMPLETED, 9, 0, 'FME ')
    WHERE FME_TYPE.NOTIFI_TEMPLT_TASK_COMPLETED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE FME_TYPE SET NOTIFI_TEMPLT_WARN_USER =  STUFF(FME_TYPE.NOTIFI_TEMPLT_WARN_USER, 9, 0, 'FME ')
    WHERE FME_TYPE.NOTIFI_TEMPLT_WARN_USER IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    -- FME_TYPE_HIST

    BEGIN
    UPDATE FME_TYPE_HIST SET NOTIFI_TEMPLT_ESCALATION =  STUFF(FME_TYPE_HIST.NOTIFI_TEMPLT_ESCALATION, 9, 0, 'FME ') 
    WHERE FME_TYPE_HIST.NOTIFI_TEMPLT_ESCALATION IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE FME_TYPE_HIST SET NOTIFI_TEMPLT_REASSIGNED =  STUFF(FME_TYPE_HIST.NOTIFI_TEMPLT_REASSIGNED, 9, 0, 'FME ')
    WHERE FME_TYPE_HIST.NOTIFI_TEMPLT_REASSIGNED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE FME_TYPE_HIST SET NOTIFI_TEMPLT_TASK_COMPLETED =  STUFF(FME_TYPE_HIST.NOTIFI_TEMPLT_TASK_COMPLETED, 9, 0, 'FME ')
    WHERE FME_TYPE_HIST.NOTIFI_TEMPLT_TASK_COMPLETED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE FME_TYPE_HIST SET NOTIFI_TEMPLT_WARN_USER =  STUFF(FME_TYPE_HIST.NOTIFI_TEMPLT_WARN_USER, 9, 0, 'FME ')
    WHERE FME_TYPE_HIST.NOTIFI_TEMPLT_WARN_USER IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END


    -- CM_TYPE table

    BEGIN
    UPDATE CM_TYPE SET NOTIFI_TEMPLT_ESCALATION =  STUFF(CM_TYPE.NOTIFI_TEMPLT_ESCALATION, 9, 0, 'CM ') 
    WHERE CM_TYPE.NOTIFI_TEMPLT_ESCALATION IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE CM_TYPE SET NOTIFI_TEMPLT_REASSIGNED =  STUFF(CM_TYPE.NOTIFI_TEMPLT_REASSIGNED, 9, 0, 'CM ')
    WHERE CM_TYPE.NOTIFI_TEMPLT_REASSIGNED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE CM_TYPE SET NOTIFI_TEMPLT_TASK_COMPLETED =  STUFF(CM_TYPE.NOTIFI_TEMPLT_TASK_COMPLETED, 9, 0, 'CM ')
    WHERE CM_TYPE.NOTIFI_TEMPLT_TASK_COMPLETED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE CM_TYPE SET NOTIFI_TEMPLT_WARN_USER =  STUFF(CM_TYPE.NOTIFI_TEMPLT_WARN_USER, 9, 0, 'CM ')
    WHERE CM_TYPE.NOTIFI_TEMPLT_WARN_USER IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    -- CM_TYPE_HIST

    BEGIN
    UPDATE CM_TYPE_HIST SET NOTIFI_TEMPLT_ESCALATION =  STUFF(CM_TYPE_HIST.NOTIFI_TEMPLT_ESCALATION, 9, 0, 'CM ') 
    WHERE CM_TYPE_HIST.NOTIFI_TEMPLT_ESCALATION IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE CM_TYPE_HIST SET NOTIFI_TEMPLT_REASSIGNED =  STUFF(CM_TYPE_HIST.NOTIFI_TEMPLT_REASSIGNED, 9, 0, 'CM ')
    WHERE CM_TYPE_HIST.NOTIFI_TEMPLT_REASSIGNED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE CM_TYPE_HIST SET NOTIFI_TEMPLT_TASK_COMPLETED =  STUFF(CM_TYPE_HIST.NOTIFI_TEMPLT_TASK_COMPLETED, 9, 0, 'CM ')
    WHERE CM_TYPE_HIST.NOTIFI_TEMPLT_TASK_COMPLETED IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END

    BEGIN
    UPDATE CM_TYPE_HIST SET NOTIFI_TEMPLT_WARN_USER =  STUFF(CM_TYPE_HIST.NOTIFI_TEMPLT_WARN_USER, 9, 0, 'CM ')
    WHERE CM_TYPE_HIST.NOTIFI_TEMPLT_WARN_USER IN ('Default Escalation Template', 'Default Reassignment Template', 'Default Task Plan Template',  'Default Warn User Template');
    END



	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go