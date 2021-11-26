/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/26/2021
   versions: 10.0.0.16
      issue: TWJ-5802
      desc: Add Index to table TM_PERSONNEL, TCM_WO_RELATION, TCM_TRANSACTION, TCM_INVENTORY_HIST, STG_WORK_ORDER_ROUTE_HEADER, STG_WORK_ORDER, STG_VENDOR_SITES, STG_PO_DISTRIBUTIONS
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211126e';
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
      execute immediate   'CREATE INDEX TM_PERSONNEL005 ON TM_PERSONNEL (PERSONNEL_TYPE, HOST_MRP_TYPE)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

      
    BEGIN
      execute immediate  'CREATE INDEX TCM_WO_RELATION002 ON TCM_WO_RELATION (P_NAME, BUSINESS_UNIT, R_STATUS, C_NAME)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

   BEGIN
      execute immediate  'CREATE  INDEX TCM_TRANSACTION002 ON TCM_TRANSACTION (BUSINESS_UNIT, INVENTORY_ITEM_NUMBER, STATUS_TYPE, R_STATUS)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

    BEGIN
      execute immediate  'CREATE INDEX TCM_INVENTORY_HIST001 ON TCM_INVENTORY_HIST (TCM_INVENTORY_HIST_PK, REVISION, BUSINESS_UNIT, DATE_REVISED, INVENTORY_ITEM_NUMBER)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

     BEGIN
      execute immediate  'CREATE INDEX STG_WORK_ORDER_ROUTE_HEADER001 ON STG_WORK_ORDER_ROUTE_HEADER (BUSINESS_UNIT, TRANS_TYPE, R_STATUS, HOST_ORGANIZATION, WORK_ORDER)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

    BEGIN
      execute immediate  'CREATE  INDEX STG_WORK_ORDER_ROUTE_HEADER002 ON STG_WORK_ORDER_ROUTE_HEADER (WORK_ORDER, BUSINESS_UNIT, R_STATUS)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

        BEGIN
      execute immediate  'CREATE INDEX STG_WORK_ORDER001 ON STG_WORK_ORDER (WORK_ORDER, BUSINESS_UNIT, HOST_LAST_IMPORT_DATE, R_STATUS)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

   BEGIN
      execute immediate  'CREATE  INDEX STG_WORK_ORDER002 ON STG_WORK_ORDER (BUSINESS_UNIT, TRANS_TYPE, R_STATUS)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

    BEGIN
      execute immediate  'CREATE  INDEX STG_VENDOR_SITES_001 ON STG_VENDOR_SITES (BUSINESS_UNIT, TRANS_TYPE, R_STATUS)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

   BEGIN
      execute immediate  'CREATE INDEX STG_VENDOR_SITES_002 ON STG_VENDOR_SITES (BUSINESS_UNIT, TRANS_TYPE, V_NUMBER)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

    BEGIN
      execute immediate  'CREATE INDEX STG_VENDOR_SITES_003 ON STG_VENDOR_SITES (BUSINESS_UNIT, V_NUMBER, SITE_CODE, HOST_SITE_ID)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

    BEGIN
      execute immediate  'CREATE INDEX STG_PO_DISTRIBUTIONS_001 ON STG_PO_DISTRIBUTIONS (BUSINESS_UNIT, TRANS_TYPE, RECEIVER_NUM, R_STATUS)';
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