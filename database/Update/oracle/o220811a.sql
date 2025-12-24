/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 08/11/2022
   versions: 10.0.0.17
      issue: TWJ-8276
       desc: Create Index G_WORK_ORDER_OPERATION_STEPS6, SN_CUSTOM_DATA003 and reorder columns on index SNSETUP001
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  object_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
BEGIN
  filename := 'o220811a';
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
		-- Conditional logic for renamed column: ROUTE_REV → AUDIT_TRAIL_REVISION
		DECLARE
		  v_use_new_names NUMBER := 0;
		BEGIN
		  SELECT COUNT(*) INTO v_use_new_names
		  FROM user_tab_columns
		  WHERE table_name = 'G_WORK_ORDER_OPERATION_STEPS' AND column_name = 'AUDIT_TRAIL_REVISION';

		  IF v_use_new_names > 0 THEN
		    BEGIN
		      Execute Immediate
		      'CREATE INDEX G_WORK_ORDER_OPERATION_STEPS6 ON G_WORK_ORDER_OPERATION_STEPS
		      (BUSINESS_UNIT, WORK_ORDER, STEP_ORDER, STEP_ORDER_SUB, STEP_ORDER_DESC, AUDIT_TRAIL_REVISION)';
		    EXCEPTION
		      WHEN object_exists THEN
		        NULL;
		    END;
		  ELSE
		    BEGIN
		      Execute Immediate
		      'CREATE INDEX G_WORK_ORDER_OPERATION_STEPS6 ON G_WORK_ORDER_OPERATION_STEPS
		      (BUSINESS_UNIT, WORK_ORDER, STEP_ORDER, STEP_ORDER_SUB, STEP_ORDER_DESC, ROUTE_REV)';
		    EXCEPTION
		      WHEN object_exists THEN
		        NULL;
		    END;
		  END IF;
		END;

        BEGIN
        Execute Immediate
            'CREATE INDEX SN_CUSTOM_DATA003 ON SN_CUSTOM_DATA (BUSINESS_UNIT, SNSN)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;
		
		
		BEGIN
        Execute Immediate
            'DROP INDEX SNSETUP001';
        EXCEPTION
        WHEN object_not_exists THEN
            NULL;
        END;
		
		
		BEGIN
        Execute Immediate
            'CREATE UNIQUE INDEX SNSETUP001 ON SN_SETUP (BUSINESS_UNIT, SNSETUP_SN)';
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
