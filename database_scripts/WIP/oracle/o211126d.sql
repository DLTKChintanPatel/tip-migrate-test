/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/26/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add index for tables, SN_BOM_UPPER, SR_COMMODITY_STATUS, SR_COMMODITY_STATUS_AUDIT
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	object_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211126d';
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
		--SN_BOM_UPPER
		BEGIN
			execute immediate 'CREATE INDEX SN_BOM_UPPER005 ON SN_BOM_UPPER (BOM_REVISION, BUSINESS_UNIT, R_STATUS)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		BEGIN
			execute immediate 'CREATE INDEX SN_BOM_UPPER006 ON SN_BOM_UPPER (BUSINESS_UNIT, ULSN)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		BEGIN
			execute immediate 'CREATE INDEX SN_BOM_UPPER007 ON SN_BOM_UPPER (BUSINESS_UNIT, UL_PART_NUMBER, R_STATUS, WORK_ORDER, UL_PART_REV)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		BEGIN
			execute immediate 'CREATE INDEX SN_BOM_UPPER008 ON SN_BOM_UPPER (BUSINESS_UNIT, UL_PART_NUMBER, UL_PART_REV)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		BEGIN
			execute immediate 'CREATE INDEX SN_BOM_UPPER009 ON SN_BOM_UPPER (BUSINESS_UNIT, R_STATUS, UL_PART_NUMBER)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		BEGIN
			execute immediate 'CREATE INDEX SN_BOM_UPPER010 ON SN_BOM_UPPER (BUSINESS_UNIT, WORK_ORDER)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		--SR_COMMODITY_STATUS
		BEGIN
			execute immediate 'CREATE INDEX SR_COMMODITY_STATUS003 ON SR_COMMODITY_STATUS (BUSINESS_UNIT, COMM_REF_NUM)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		BEGIN
			execute immediate 'CREATE INDEX SR_COMMODITY_STATUS004 ON SR_COMMODITY_STATUS (BUSINESS_UNIT, SITE_CODE, SUPPLIER_NUMBER)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		BEGIN
			execute immediate 'CREATE INDEX SR_COMMODITY_STATUS005 ON SR_COMMODITY_STATUS (BUSINESS_UNIT, SUPPLIER_STATUS)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		BEGIN
			execute immediate 'CREATE INDEX SR_COMMODITY_STATUS006 ON SR_COMMODITY_STATUS (BUSINESS_UNIT, SUPPLIER_NUMBER)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		--SR_COMMODITY_STATUS_AUDIT
		BEGIN
			execute immediate 'CREATE INDEX SR_COMMODITY_STATUS_AUDIT02 ON SR_COMMODITY_STATUS_AUDIT (SR_COMMODITY_STATUS_AUDIT_PK, UPDATE_TYPE)';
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