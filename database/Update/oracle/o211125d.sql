/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/25/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add indexes on table G_AUTO_LEVEL, G_BUSINESS_UNIT, G_CA_CODE
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	object_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211125d';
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
		
        -- G_AUTO_LEVEL --

		BEGIN
			execute immediate 'CREATE INDEX G_AUTO_LEVEL002 ON G_AUTO_LEVEL (AUTO_LEVEL_ORDER, BUSINESS_UNIT)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;

        BEGIN
			execute immediate 'CREATE INDEX G_AUTO_LEVEL003 ON G_AUTO_LEVEL (AUTO_LEVEL_ORDER, SAMPLE_TYPE, BUSINESS_UNIT)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;

        BEGIN
			execute immediate 'CREATE INDEX G_AUTO_LEVEL004 ON G_AUTO_LEVEL (AUTO_LEVEL, AUTO_LEVEL_ORDER, SAMPLE_TYPE, TIP_DEFAULT, BUSINESS_UNIT)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;


        -- G_BUSINESS_UNIT -- 

        BEGIN
			execute immediate 'CREATE INDEX G_BUSINESS_UNIT002 ON G_BUSINESS_UNIT (PARENT_BU, R_STATUS)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;

        BEGIN
			execute immediate 'CREATE INDEX G_BUSINESS_UNIT003 ON G_BUSINESS_UNIT (BU_IS_MASTER_BU, R_STATUS)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;

        BEGIN
			execute immediate 'CREATE INDEX G_BUSINESS_UNIT004 ON G_BUSINESS_UNIT (PARENT_BU, BU_IS_MASTER_BU, R_STATUS)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;


        -- G_CA_CODE -- 

        BEGIN
			execute immediate 'CREATE INDEX G_CA_CODE002 ON G_CA_CODE (NC_TRACE, R_STATUS, BUSINESS_UNIT)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;

        BEGIN
			execute immediate 'CREATE INDEX G_CA_CODE003 ON G_CA_CODE (CA_TRACE, R_STATUS, BUSINESS_UNIT)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;

        BEGIN
			execute immediate 'CREATE INDEX G_CA_CODE004 ON G_CA_CODE (CH_TRACE, R_STATUS, BUSINESS_UNIT)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;

		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	  update_end_step(filename);
      COMMIT;
	  
    END;
  End If;
END;
/
Exit;