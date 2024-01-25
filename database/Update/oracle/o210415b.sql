/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: TIP Dev
       date: 04/15/2021
   versions: 10.0.0.16
      issue: TWJ-5015
       desc: Populating DM_TYPE_EXT and DM_TYPE_EXT_HIST with missing records.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210415b';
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
			INSERT
			   INTO
			   DM_TYPE_EXT (DM_TYPE_PK,
			   BUSINESS_UNIT,
			   DM_TYPE_CODE,
			   USE_EMAIL_FOR_DM,
			   NOTI_TEMPLT_WARN_USER,
			   NOTI_TEMPLT_REASSIGNED,
			   NOTI_TEMPLT_ESCALATION)
					SELECT
						   DM_TYPE_PK,
						   BUSINESS_UNIT,
						   DM_TYPE_CODE,
						   'T',
						   'Default DM Escalation Template',
						   'Default DM Notification Template',
						   'Default DM Escalation Template'
					FROM
						   DM_TYPE
					WHERE
						   DM_TYPE_PK NOT IN (
						   SELECT
								  DM_TYPE_PK
						   FROM
								  DM_TYPE_EXT);


			INSERT
			   INTO
			   DM_TYPE_EXT_HIST (DM_TYPE_HIST_PK,
			   DM_TYPE_PK,
			   TYPE_REV,
			   DM_TYPE_CODE,
			   BUSINESS_UNIT,
			   USE_EMAIL_FOR_DM,
			   NOTI_TEMPLT_WARN_USER,
			   NOTI_TEMPLT_REASSIGNED,
			   NOTI_TEMPLT_ESCALATION)
					SELECT
						   DM_TYPE_HIST_PK,
						   DM_TYPE_PK,
						   REVISION,
						   DM_TYPE_CODE,
						   BUSINESS_UNIT,
						   'T',
						   'Default DM Escalation Template',
						   'Default DM Notification Template',
						   'Default DM Escalation Template'
					FROM
						   DM_TYPE_HIST
					WHERE
						   DM_TYPE_HIST_PK NOT IN (
						   SELECT
								  DM_TYPE_HIST_PK
						   FROM
								  DM_TYPE_EXT_HIST)
						   AND DM_TYPE_PK is not null;
		
        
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