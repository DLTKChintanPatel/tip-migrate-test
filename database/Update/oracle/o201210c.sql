/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 12/10/2020
   versions: 10.0.0.15
   issue: TWJ-1682
   desc: Updated column null property and length in different tables
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  allready_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(allready_null, -1451);
  allready_not_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(allready_not_null, -1442);
BEGIN
  filename := 'o201210c';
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
        Execute Immediate 'UPDATE G_INSP_SKILL_LEVEL SET SKILL_LEVEL = SUBSTR(SKILL_LEVEL, 1, 10)';

        BEGIN
            Execute Immediate 'ALTER TABLE G_INSP_SKILL_LEVEL MODIFY SKILL_LEVEL VARCHAR2(10 CHAR) NOT NULL';
        EXCEPTION
        WHEN allready_not_null THEN
            NULL;
        END;

        Execute Immediate 'UPDATE G_INSP_SKILL_LEVEL_AUDIT SET SKILL_LEVEL = SUBSTR(SKILL_LEVEL, 1, 10)';

        BEGIN
            Execute Immediate 'ALTER TABLE G_INSP_SKILL_LEVEL_AUDIT MODIFY SKILL_LEVEL VARCHAR2(10 CHAR) NOT NULL';
        EXCEPTION
        WHEN allready_not_null THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'ALTER TABLE AC_IDS_BUM_AUDIT_EXT MODIFY DM_VIEWER_ONLY VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
        EXCEPTION
        WHEN allready_not_null THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'ALTER TABLE G_MANUFACTURING_PLAN MODIFY PART_REVISION VARCHAR2(20 CHAR) NOT NULL';
        EXCEPTION
        WHEN allready_not_null THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'ALTER TABLE G_MANUFACTURING_PLAN_AUDIT MODIFY PART_REVISION VARCHAR2(20 CHAR) NOT NULL';
        EXCEPTION
        WHEN allready_not_null THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'ALTER TABLE IP_SETUP MODIFY INCL_IP_SPEC_CRIT_IN_SFE VARCHAR2(1 CHAR) DEFAULT ''F'' NULL';
        EXCEPTION
        WHEN allready_null THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'ALTER TABLE RI_FIRST_RCPT_HIST MODIFY PART_REVISION VARCHAR2(20 CHAR) NOT NULL';
        EXCEPTION
        WHEN allready_not_null THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'ALTER TABLE RI_MASTER MODIFY PART_REVISION VARCHAR2(20 CHAR) NOT NULL';
        EXCEPTION
        WHEN allready_not_null THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'ALTER TABLE RI_SKIP_LOT_HIST MODIFY PART_REVISION VARCHAR2(20 CHAR) NOT NULL';
        EXCEPTION
        WHEN allready_not_null THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'ALTER TABLE SN_BOM_UPPER MODIFY UL_PART_REV VARCHAR2(20 CHAR) NOT NULL';
        EXCEPTION
        WHEN allready_not_null THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'ALTER TABLE SN_SETUP MODIFY SUBST_PART_REV VARCHAR2(20 CHAR) NOT NULL';
        EXCEPTION
        WHEN allready_not_null THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'ALTER TABLE SN_SETUP MODIFY SUBST_PART_REV_SPEC_INST VARCHAR2(20 CHAR) NOT NULL';
        EXCEPTION
        WHEN allready_not_null THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'ALTER TABLE SN_SPEC_INSTRUCTIONS MODIFY PART_REVISION VARCHAR2(20 CHAR) NOT NULL';
        EXCEPTION
        WHEN allready_not_null THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'ALTER TABLE STG_PERSONNEL MODIFY HOST_MRP_TYPE VARCHAR2(20 CHAR) DEFAULT ''TIPQA'' NOT NULL';
        EXCEPTION
        WHEN allready_not_null THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'ALTER TABLE STG_REPAIR_ORDER MODIFY HOST_MRP_TYPE VARCHAR2(20 CHAR) DEFAULT ''TIPQA'' NOT NULL';
        EXCEPTION
        WHEN allready_not_null THEN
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