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
    UPDATE APQ_TYPE SET NOTIFI_TEMPLT_ESCALATION = 'Default APQ Escalation Template'
    END

    BEGIN
    UPDATE APQ_TYPE SET NOTIFI_TEMPLT_REASSIGNED = 'Default APQ Reassignment Template'
    END

    BEGIN
    UPDATE APQ_TYPE SET NOTIFI_TEMPLT_TASK_COMPLETED = 'Default APQ Task Plan Template'
    END

    BEGIN
    UPDATE APQ_TYPE SET NOTIFI_TEMPLT_WARN_USER = 'Default APQ Warn User Template'
    END

    -- APQ_TYPE_HIST

    BEGIN
    UPDATE APQ_TYPE_HIST SET NOTIFI_TEMPLT_ESCALATION = 'Default APQ Escalation Template'
    END

    BEGIN
    UPDATE APQ_TYPE_HIST SET NOTIFI_TEMPLT_REASSIGNED = 'Default APQ Reassignment Template'
    END

    BEGIN
    UPDATE APQ_TYPE_HIST SET NOTIFI_TEMPLT_TASK_COMPLETED = 'Default APQ Task Plan Template'
    END

    BEGIN
    UPDATE APQ_TYPE_HIST SET NOTIFI_TEMPLT_WARN_USER = 'Default APQ Warn User Template'
    END

    -- RSK_TYPE table

    BEGIN
    UPDATE RSK_TYPE SET NOTI_TEMPLT_ESCALATION = 'Default RSK Escalation Template'
    END

    BEGIN
    UPDATE RSK_TYPE SET NOTI_TEMPLT_REASSIGNED = 'Default RSK Reassignment Template'
    END

    BEGIN
    UPDATE RSK_TYPE SET NOTI_TEMPLT_ASSIGNED = 'Default RSK Task Plan Template'
    END

    BEGIN
    UPDATE RSK_TYPE SET NOTI_TEMPLT_WARN_USER = 'Default RSK Warn User Template'
    END


    -- RSK_TYPE_HIST

    BEGIN
    UPDATE RSK_TYPE_HIST SET NOTI_TEMPLT_ESCALATION = 'Default RSK Escalation Template'
    END

    BEGIN
    UPDATE RSK_TYPE_HIST SET NOTI_TEMPLT_REASSIGNED = 'Default RSK Reassignment Template'
    END

    BEGIN
    UPDATE RSK_TYPE_HIST SET NOTI_TEMPLT_ASSIGNED = 'Default RSK Task Plan Template'
    END

    BEGIN
    UPDATE RSK_TYPE_HIST SET NOTI_TEMPLT_WARN_USER = 'Default RSK Warn User Template'
    END

    -- FME_TYPE table

    BEGIN
    UPDATE FME_TYPE SET NOTIFI_TEMPLT_ESCALATION = 'Default FME Escalation Template'
    END

    BEGIN
    UPDATE FME_TYPE SET NOTIFI_TEMPLT_REASSIGNED = 'Default FME Reassignment Template'
    END

    BEGIN
    UPDATE FME_TYPE SET NOTIFI_TEMPLT_TASK_COMPLETED = 'Default FME Task Plan Template'
    END

    BEGIN
    UPDATE FME_TYPE SET NOTIFI_TEMPLT_WARN_USER = 'Default FME Warn User Template'
    END

    -- FME_TYPE_HIST

    BEGIN
    UPDATE FME_TYPE_HIST SET NOTIFI_TEMPLT_ESCALATION = 'Default FME Escalation Template'
    END

    BEGIN
    UPDATE FME_TYPE_HIST SET NOTIFI_TEMPLT_REASSIGNED = 'Default FME Reassignment Template'
    END

    BEGIN
    UPDATE FME_TYPE_HIST SET NOTIFI_TEMPLT_TASK_COMPLETED = 'Default FME Task Plan Template'
    END

    BEGIN
    UPDATE FME_TYPE_HIST SET NOTIFI_TEMPLT_WARN_USER = 'Default FME Warn User Template'
    END

    -- CM_TYPE table

    BEGIN
    UPDATE CM_TYPE SET NOTIFI_TEMPLT_ESCALATION = 'Default CM Escalation Template'
    END

    BEGIN
    UPDATE CM_TYPE SET NOTIFI_TEMPLT_REASSIGNED = 'Default CM Reassignment Template'
    END

    BEGIN
    UPDATE CM_TYPE SET NOTIFI_TEMPLT_TASK_COMPLETED = 'Default CM Task Plan Template'
    END

    BEGIN
    UPDATE CM_TYPE SET NOTIFI_TEMPLT_WARN_USER = 'Default CM Warn User Template'
    END

    -- CM_TYPE_HIST

    BEGIN
    UPDATE CM_TYPE_HIST SET NOTIFI_TEMPLT_ESCALATION = 'Default CM Escalation Template'
    END

    BEGIN
    UPDATE CM_TYPE_HIST SET NOTIFI_TEMPLT_REASSIGNED = 'Default CM Reassignment Template'
    END

    BEGIN
    UPDATE CM_TYPE_HIST SET NOTIFI_TEMPLT_TASK_COMPLETED = 'Default CM Task Plan Template'
    END

    BEGIN
    UPDATE CM_TYPE_HIST SET NOTIFI_TEMPLT_WARN_USER = 'Default CM Warn User Template'
    END



	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go