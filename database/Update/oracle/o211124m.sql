/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index for G_PROGRAM_PROJECT_REL,G_PROJECT_ID_REL_AUDIT, G_PROCESS_TO_DEFECT_REL, G_PROCESS_CODES,
			 G_PN_TO_OPERATION, G_PLAN_APPR_TYPE_APPR_GRP, G_PLAN_APPR, G_PART_GROUP_TO_CLAUSE_REL, G_PART_CRITICALITY,
			 G_OPERATION_TO_SN_DEFECT,G_OPERATION_TO_SKILL
	    
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211124m';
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
      execute immediate 'CREATE INDEX G_PROGRAM_PROJECT_REL002 on G_PROGRAM_PROJECT_REL (BUSINESS_UNIT, PROJECT)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	 BEGIN
      execute immediate 'CREATE INDEX GPROJECTIDRELAUDIT002 on G_PROJECT_ID_REL_AUDIT (BUSINESS_UNIT, PROJECT, LOGINID)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX G_PROCESS_TO_DEFECT_REL002 on G_PROCESS_TO_DEFECT_REL (BUSINESS_UNIT, PROCESS_CODE)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX GPROCESSCODES002 on G_PROCESS_CODES (BUSINESS_UNIT, APPLIES_TO_NC_IDENT, PROCESS_CODE)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX GPROCESSCODES003 on G_PROCESS_CODES (BUSINESS_UNIT, APPLIES_TO_NC_CREATE, PROCESS_CODE)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX GPROCESSCODES004 on G_PROCESS_CODES (BUSINESS_UNIT, APPLIES_TO_CA, PROCESS_CODE)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX GPROCESSCODES005 on G_PROCESS_CODES (BUSINESS_UNIT, APPLIES_TO_IP, PROCESS_CODE)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX GPROCESSCODES006 on G_PROCESS_CODES (BUSINESS_UNIT, APPLIES_TO_SR, PROCESS_CODE)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX GPROCESSCODES007 on G_PROCESS_CODES (BUSINESS_UNIT, APPLIES_TO_AM, PROCESS_CODE)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX G_PN_TO_OPERATION2 on G_PN_TO_OPERATION (BUSINESS_UNIT, PART_NUMBER, OPERATION_CODE)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX G_PN_TO_OPERATION3 on G_PN_TO_OPERATION (BUSINESS_UNIT, APPLY_TO_DPM)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX G_PLAN_APPR_TYPE_APPR_GRP002 on G_PLAN_APPR_TYPE_APPR_GRP (BUSINESS_UNIT, PLANNING_APPROVAL_TYPE)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX G_PLAN_APPR001 on G_PLAN_APPR (BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX G_PLAN_APPR002 on G_PLAN_APPR (BUSINESS_UNIT, ITEM_VALUE, PLAN_ITEM)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX G_PART_GROUP_TO_CLAUSE_REL002 on G_PART_GROUP_TO_CLAUSE_REL (BUSINESS_UNIT, PART_GROUP)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX G_PART_CRITICALITY002 on G_PART_CRITICALITY (BUSINESS_UNIT, R_STATUS)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX G_OPERATION_TO_SN_DEFECT002 on G_OPERATION_TO_SN_DEFECT (BUSINESS_UNIT, OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX G_OPERATION_TO_SKILL002 on G_OPERATION_TO_SKILL (BUSINESS_UNIT, OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION)';
    EXCEPTION
      WHEN object_exists THEN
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