/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 07/10/2025
   versions: 10.18.1
      issue: 2210389
       desc: Populating all TYPE_EXT and TYPE_EXT_HIST tables with missing records.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o250710a';
  res := update_begin_step(filename, '10.18.1');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
      dbms_output.put_line(concat('execute ', filename));
        
      -- ----------------------------------------------------------------------
      --            Put all SQL statements here
      -- ----------------------------------------------------------------------

      -- 1. Populate AM_TYPE_EXT
      INSERT INTO AM_TYPE_EXT (AM_TYPE_PK, BUSINESS_UNIT, AUDIT_TYPE_CODE, TYPE_REV, NOTI_TEMPLT_WARN_USER, NOTI_TEMPLT_ASSIGNED, NOTI_TEMPLT_TO_BE_AUDITED, NOTI_TEMPLT_ESCALATION, USE_AM_TYPE_PASS_FAIL_CODE_REL) 
      SELECT AM_TYPE_PK, BUSINESS_UNIT, AUDIT_TYPE_CODE, TYPE_REV, 'DEFAULT AM NOTIFICATION TEMPLATE', 'DEFAULT AM NOTIFICATION TEMPLATE', 'DEFAULT AM NOTIFICATION TEMPLATE', 'DEFAULT AM NOTIFICATION TEMPLATE'. 'F'
      FROM AM_TYPE
      WHERE AM_TYPE_PK NOT IN (SELECT AM_TYPE_PK FROM AM_TYPE_EXT WHERE AM_TYPE_PK IS NOT NULL);

      -- 2. Populate DM_TYPE_EXT
      INSERT INTO DM_TYPE_EXT (DM_TYPE_PK, BUSINESS_UNIT, DM_TYPE_CODE, USE_EMAIL_FOR_DM, NOTI_TEMPLT_WARN_USER, NOTI_TEMPLT_REASSIGNED, NOTI_TEMPLT_ESCALATION, REQUIRE_COMPLETE_CM, PROGRAM_VALIDATE) 
      SELECT DM_TYPE_PK, BUSINESS_UNIT, DM_TYPE_CODE, 'T', 'DEFAULT DM ESCALATION TEMPLATE', 'DEFAULT DM NOTIFICATION TEMPLATE', 'DEFAULT DM ESCALATION TEMPLATE', 'F', 'O'
      FROM DM_TYPE
      WHERE DM_TYPE_PK NOT IN (SELECT DM_TYPE_PK FROM DM_TYPE_EXT WHERE DM_TYPE_PK IS NOT NULL);

      -- 3. Populate DM_TYPE_EXT_HIST
      INSERT INTO DM_TYPE_EXT_HIST (DM_TYPE_HIST_PK, DM_TYPE_PK, TYPE_REV, BUSINESS_UNIT, DM_TYPE_CODE, USE_EMAIL_FOR_DM, NOTI_TEMPLT_WARN_USER, NOTI_TEMPLT_REASSIGNED, NOTI_TEMPLT_ESCALATION, REQUIRE_COMPLETE_CM, PROGRAM_VALIDATE) 
      SELECT DM_TYPE_HIST_PK, DM_TYPE_PK, TYPE_REV, BUSINESS_UNIT, DM_TYPE_CODE, 'T', 'DEFAULT DM ESCALATION TEMPLATE', 'DEFAULT DM NOTIFICATION TEMPLATE', 'DEFAULT DM ESCALATION TEMPLATE', 'F', 'O'
      FROM DM_TYPE_HIST
      WHERE DM_TYPE_HIST_PK NOT IN (SELECT DM_TYPE_HIST_PK FROM DM_TYPE_EXT_HIST WHERE DM_TYPE_HIST_PK IS NOT NULL)
      AND DM_TYPE_PK is not null
      AND TYPE_REV is not null;

      -- 4. Populate GT_TYPE_EXT
      INSERT INTO GT_TYPE_EXT (GT_TYPE_PK, BUSINESS_UNIT, GTYPE, TYPE_REV, NOTI_TEMPLT_WARN_USER, NOTI_TEMPLT_ESCALATION, GT_PRG_NOTIF_TEMPLT) 
      SELECT GT_TYPE_PK, BUSINESS_UNIT, GTYPE, TYPE_REV, 'Default GT Notification Template', 'Default GT Escalation Template', 'Default GT Program Notification Template'
      FROM GT_TYPE
      WHERE GT_TYPE_PK NOT IN (SELECT GT_TYPE_PK FROM GT_TYPE_EXT WHERE GT_TYPE_PK IS NOT NULL);

      -- 5. Populate GT_TYPE_EXT_HIST
      INSERT INTO GT_TYPE_EXT_HIST (GT_TYPE_HIST_PK, BUSINESS_UNIT, GTYPE, TYPE_REV, NOTI_TEMPLT_WARN_USER, NOTI_TEMPLT_ESCALATION, GT_PRG_NOTIF_TEMPLT) 
      SELECT GT_TYPE_HIST_PK, BUSINESS_UNIT, GTYPE, TYPE_REV, 'Default GT Notification Template', 'Default GT Escalation Template', 'Default GT Program Notification Template'
      FROM GT_TYPE_HIST
      WHERE GT_TYPE_HIST_PK NOT IN (SELECT GT_TYPE_HIST_PK FROM GT_TYPE_EXT_HIST WHERE GT_TYPE_HIST_PK IS NOT NULL);

      -- 6. Populate CH_TYPE_EXT
      INSERT INTO CH_TYPE_EXT (CH_TYPE_PK, BUSINESS_UNIT, TYPE_CODE, TYPE_REV, USE_EMAIL_FOR_CH, NOTI_TEMPLT_ESCALATION, NOTI_TEMPLT_WARN_USER, NOTI_TEMPLT_REASSIGNED, ALLOW_ASSOCIATION_EXISTING_CA) 
      SELECT CH_TYPE_PK, BUSINESS_UNIT, CH_TYPE, TYPE_REV, 'T', 'Default CH Escalation Template', 'Default CH Escalation Template', 'Default CH Notification Template', 'F'
      FROM CH_TYPE
      WHERE CH_TYPE_PK NOT IN (SELECT CH_TYPE_PK FROM CH_TYPE_EXT WHERE CH_TYPE_PK IS NOT NULL);
        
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