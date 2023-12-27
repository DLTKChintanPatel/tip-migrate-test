/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/11/2023
   versions: 10.18
   issue: 2019372
   desc:  Add index in IP_SKIP_LOT_AUDIT table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  indexCount NUMBER;
  object_exists EXCEPTION;
  object_not_exists EXCEPTION;
  column_list_indexed EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  PRAGMA EXCEPTION_INIT(column_list_indexed, -1408);
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
BEGIN
  filename := 'o231301h';
  res := update_begin_step(filename, '10.18');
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

	        
		--AC_ID_ASSOCIATION
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX AC_ID_ASSOCIATION002';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX AC_ID_ASSOCIATION002 ON AC_ID_ASSOCIATION (LOGINID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;



		--AC_ID_ASSOCIATION_AUDIT
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX AC_ID_ASSOCIATION_AUDIT002';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX AC_ID_ASSOCIATION_AUDIT002 ON AC_ID_ASSOCIATION_AUDIT (LOGINID)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;



		--AM_CUSTOM_DATA
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX AM_CUSTOM_DATA001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX AM_CUSTOM_DATA001 ON AM_CUSTOM_DATA (BUSINESS_UNIT, AMSN, ELEMENT_ID, SCREEN_NAME, REVISION)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;


		--CM_APPROVALS
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX CM_APPROVALS001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX CM_APPROVALS001 ON CM_APPROVALS ( CM_TYPE, GROUP_ID, LOCATE_CODE, BUSINESS_UNIT )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;



		--CM_TYPE_TASK_PLAN_TMPLT
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX CM_TYPE_TASK_PLAN_TMPLT001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX CM_TYPE_TASK_PLAN_TMPLT001 ON CM_TYPE_TASK_PLAN_TMPLT ( CM_TYPE, TEMPLATE_NAME, BUSINESS_UNIT )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;



		--CM_TYPE_RPT_TYPE_REL
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX CM_TYPE_RPT_TYPE_REL001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX CM_TYPE_RPT_TYPE_REL001 ON CM_TYPE_RPT_TYPE_REL ( CM_TYPE, CM_RPT_TYPE, BUSINESS_UNIT )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;



	  	--EXTERNAL_CLOCK_DATA
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX EXTERNAL_CLOCK_DATA_PK ON EXTERNAL_CLOCK_DATA (EXTERNAL_CLOCK_DATA_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;

	
		--IP_SKIP_LOT
		BEGIN
            Execute IMMEDIATE 'CREATE INDEX IP_SKIP_LOT001 ON IP_SKIP_LOT (PART_GROUP, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX IP_SKIP_LOT002 ON IP_SKIP_LOT (PART_NUMBER, PART_REVISION, OPERATION_CODE, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;
		
		
		--IP_SKIP_LOT_AUDIT
		BEGIN
            Execute IMMEDIATE 'CREATE INDEX IP_SKIP_LOT_AUDIT1 ON IP_SKIP_LOT_AUDIT (PART_GROUP, REVISION, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX IP_SKIP_LOT_AUDIT2 ON IP_SKIP_LOT_AUDIT (PART_NUMBER, PART_REVISION, OPERATION_CODE, REVISION, BUSINESS_UNIT)';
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