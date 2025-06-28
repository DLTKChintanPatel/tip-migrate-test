/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/15/2021
   versions: WEB
      issue: TWJ-2109
       desc: Drop DEFAULT_CONTAIN_DAYS, DFLT_EFFECTIVENESS_DAYS, DFLT_FOLLOWUP_DAYS, DFLT_RESP_DAYS, DISCREPANCY_DESC, DISCREPANCY_DESC_TABLE, 
	   		ESC_NOTIFY_WFL, ESC_OVERDUE_WFL,FLW_ASSIGNMNT, FLW_ASSIGNMNT_CC,  FOLLOW_UP_DESC, FOLLOW_UP_DESC_TABLE, PRIORITY_VALIDATE, 
			REQ_APPR_REJECT_COMMENT, REQ_APPR_REJECT_REASON, TYPE_DIS_POPUP, TYPE_FLW_POPUP, TYPE_RSK_POPUP, USE_DATE_EFFECTIVENSS_DUE, 
			WAIT_CLS_ASSIGNMNT_CC, WCA_ASSIGNMNT columns from RSK_TYPE and RSK_TYPE_HIST table
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o211215f';
  res := update_begin_step(filename, '10.0.0.16');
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

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE DROP COLUMN DEFAULT_CONTAIN_DAYS';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE_HIST DROP COLUMN DEFAULT_CONTAIN_DAYS';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE DROP COLUMN DFLT_EFFECTIVENESS_DAYS';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE_HIST DROP COLUMN DFLT_EFFECTIVENESS_DAYS';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE DROP COLUMN DFLT_FOLLOWUP_DAYS';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE_HIST DROP COLUMN DFLT_FOLLOWUP_DAYS';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE DROP COLUMN DFLT_RESP_DAYS';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE_HIST DROP COLUMN DFLT_RESP_DAYS';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE DROP COLUMN DISCREPANCY_DESC';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE_HIST DROP COLUMN DISCREPANCY_DESC';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE DROP COLUMN DISCREPANCY_DESC_TABLE';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE_HIST DROP COLUMN DISCREPANCY_DESC_TABLE';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE DROP COLUMN ESC_NOTIFY_WFL';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE_HIST DROP COLUMN ESC_NOTIFY_WFL';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE DROP COLUMN ESC_OVERDUE_WFL';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE_HIST DROP COLUMN ESC_OVERDUE_WFL';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE DROP COLUMN FLW_ASSIGNMNT';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE_HIST DROP COLUMN FLW_ASSIGNMNT';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE DROP COLUMN FLW_ASSIGNMNT_CC';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE_HIST DROP COLUMN FLW_ASSIGNMNT_CC';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE DROP COLUMN FOLLOW_UP_DESC';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE_HIST DROP COLUMN FOLLOW_UP_DESC';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE DROP COLUMN FOLLOW_UP_DESC_TABLE';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE_HIST DROP COLUMN FOLLOW_UP_DESC_TABLE';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE DROP COLUMN PRIORITY_VALIDATE';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE_HIST DROP COLUMN PRIORITY_VALIDATE';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE DROP COLUMN REQ_APPR_REJECT_COMMENT';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE_HIST DROP COLUMN REQ_APPR_REJECT_COMMENT';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE DROP COLUMN REQ_APPR_REJECT_REASON';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE_HIST DROP COLUMN REQ_APPR_REJECT_REASON';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE DROP COLUMN TYPE_DIS_POPUP';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE_HIST DROP COLUMN TYPE_DIS_POPUP';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE DROP COLUMN TYPE_FLW_POPUP';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE_HIST DROP COLUMN TYPE_FLW_POPUP';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE DROP COLUMN TYPE_RSK_POPUP';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE_HIST DROP COLUMN TYPE_RSK_POPUP';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE DROP COLUMN USE_DATE_EFFECTIVENSS_DUE';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE_HIST DROP COLUMN USE_DATE_EFFECTIVENSS_DUE';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE DROP COLUMN WAIT_CLS_ASSIGNMNT_CC';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE_HIST DROP COLUMN WAIT_CLS_ASSIGNMNT_CC';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE DROP COLUMN WCA_ASSIGNMNT';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
        Execute Immediate 'ALTER TABLE RSK_TYPE_HIST DROP COLUMN WCA_ASSIGNMNT';
    EXCEPTION
    WHEN column_not_exists THEN
        NULL;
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
