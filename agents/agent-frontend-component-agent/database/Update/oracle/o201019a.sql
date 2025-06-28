/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: njp
       date: 10/19/2020
   versions: 10.0.0.15
      issue: N/A
       desc: Populating CA_TYPE_EXT and CA_TYPE_EXT_HIST with missing records.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o201019a';
  res := update_begin_step(filename, '10.0.0.15');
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
		INSERT INTO CA_TYPE_EXT (CA_TYPE_PK, BUSINESS_UNIT, TYPE_CODE, TYPE_REV, USE_EMAIL_FOR_CA, NOTI_TEMPLT_ESCALATION, NOTI_TEMPLT_WARN_USER, NOTI_TEMPLT_REASSIGNED, REQ_TASK_ACTION_DUE_DATE, STATUS_FOR_TASK_EMAIL, SEND_TASK_EMAIL_ASSIGNED, SEND_TASK_EMAIL_APPROVED, SEND_TASK_EMAIL_PRIOR, NOTI_TEMPLT_ASSIGNED, OWNER_VALIDATE, DFLT_EFFECTIVENESS_DAYS, USE_DATE_EFFECTIVENSS_DUE, REQ_APPR_REJECT_COMMENT, REQ_APPR_REJECT_REASON) 
		SELECT CA_TYPE_PK, BUSINESS_UNIT, TYPE, TYPE_REV, 'T', 'Default CA Escalation Template', 'Default CA Escalation Template', 'Default CA Notification Template', 'F', 'P', 'T', 'F', 'F', 'Default CA Escalation Template', 'O', null, 'F', 'N', 'N'
		FROM CA_TYPE
		WHERE CA_TYPE_PK NOT IN (SELECT CA_TYPE_PK FROM CA_TYPE_EXT);

		INSERT INTO CA_TYPE_EXT_HIST (CA_TYPE_HIST_PK, BUSINESS_UNIT, TYPE_CODE, TYPE_REV, USE_EMAIL_FOR_CA, NOTI_TEMPLT_ESCALATION, NOTI_TEMPLT_WARN_USER, NOTI_TEMPLT_REASSIGNED, REQ_TASK_ACTION_DUE_DATE, STATUS_FOR_TASK_EMAIL, SEND_TASK_EMAIL_ASSIGNED, SEND_TASK_EMAIL_APPROVED, SEND_TASK_EMAIL_PRIOR, NOTI_TEMPLT_ASSIGNED, OWNER_VALIDATE, DFLT_EFFECTIVENESS_DAYS, USE_DATE_EFFECTIVENSS_DUE, REQ_APPR_REJECT_COMMENT, REQ_APPR_REJECT_REASON) 
		SELECT CA_TYPE_HIST_PK, BUSINESS_UNIT, TYPE, TYPE_REV, 'T', 'Default CA Escalation Template', 'Default CA Escalation Template', 'Default CA Notification Template', 'F', 'P', 'T', 'F', 'F', 'Default CA Escalation Template', 'O', null, 'F', 'N', 'N'
		FROM CA_TYPE_HIST
		WHERE CA_TYPE_HIST_PK NOT IN (SELECT CA_TYPE_HIST_PK FROM CA_TYPE_EXT_HIST)
		AND CA_TYPE_PK is not null;
		
        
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