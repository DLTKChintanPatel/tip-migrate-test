/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/25/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add additional performance indexes on G_HOST_INFO, G_HOST_SERIAL_ASSIGNMENTS, G_HOST_TRANS, G_HOST_TRANS_DELIVER, G_HOST_TRANS_DISP, G_HOST_VENDOR_COMMODITY_STATUS, G_HOST_VENDOR_PART_STATUS, G_HOST_VENDOR_PROCESS, G_INSP_SKILL_LEVEL, G_INTERFACE_PROFILE_BU, G_ITEM_MASTER, G_ITEM_MASTER_HOLD_AUDIT, G_ITEM_MASTER_REL_SEGMENT table
 New Fields:     
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211125e';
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
      --            Put all SQL statements here
      -- ----------------------------------------------------------------------    
    
        -- G_HOST_INFO
        BEGIN
            Execute Immediate 'CREATE INDEX G_HOST_INFO002 ON G_HOST_INFO (MRP_VERSION, MRP_TYPE)';
        EXCEPTION
            WHEN object_exists THEN
            NULL;
        END;

        -- G_HOST_SERIAL_ASSIGNMENTS
        BEGIN
            Execute Immediate 'CREATE INDEX GHOSTSERIALASSIGNMENTS002 ON G_HOST_SERIAL_ASSIGNMENTS (BUSINESS_UNIT, TRANSTAT, TRANS_TYPE, LAST_OPERATION, HOST_ORGANIZATION)';
        EXCEPTION
            WHEN object_exists THEN
            NULL;
        END;

        -- G_HOST_TRANS
        BEGIN
            Execute Immediate 'CREATE INDEX G_HOST_TRANS004 ON G_HOST_TRANS (MODULE_CODE, TRANSTAT, BUSINESS_UNIT)';
        EXCEPTION
            WHEN object_exists THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'CREATE INDEX G_HOST_TRANS005 ON G_HOST_TRANS (HOST_ORDER_NUMBER, HOST_ORGANIZATION, BUSINESS_UNIT, MODULE_CODE)';
        EXCEPTION
            WHEN object_exists THEN
            NULL;
        END;

        -- G_HOST_TRANS_DELIVER
        BEGIN
            Execute Immediate 'CREATE INDEX G_HOST_TRANS_DELIVER002 ON G_HOST_TRANS_DELIVER (TRANSTAT, PARENT_TRANSACTION_ID, BUSINESS_UNIT)';
        EXCEPTION
            WHEN object_exists THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'CREATE INDEX G_HOST_TRANS_DELIVER003 ON G_HOST_TRANS_DELIVER (G_HOST_TRANS_ID, BUSINESS_UNIT)';
        EXCEPTION
            WHEN object_exists THEN
            NULL;
        END;

        -- G_HOST_TRANS_DISP
        BEGIN
            Execute Immediate 'CREATE INDEX G_HOST_TRANS_DISP003 ON G_HOST_TRANS_DISP (BUSINESS_UNIT, QA_ORDER_NUMBER, HOST_ORDER_NUMBER, TRANSTAT, DISPOSITION)';
        EXCEPTION
            WHEN object_exists THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'CREATE INDEX G_HOST_TRANS_DISP004 ON G_HOST_TRANS_DISP (HOST_ORDER_NUMBER, BUSINESS_UNIT)';
        EXCEPTION
            WHEN object_exists THEN
            NULL;
        END;
        
        -- G_HOST_VENDOR_COMMODITY_STATUS
        BEGIN
            Execute Immediate 'CREATE INDEX GHOSTVENDORCOMMODITYSTATUS003 ON G_HOST_VENDOR_COMMODITY_STATUS (HOST_MRP_TYPE, BUSINESS_UNIT, TRANSTAT, HOST_ORGANIZATION_ASL, HOST_ORGANIZATION_VENDOR)';
        EXCEPTION
            WHEN object_exists THEN
            NULL;
        END;

        -- G_HOST_VENDOR_PART_STATUS
        BEGIN
            Execute Immediate 'CREATE INDEX GHOSTVENDORPARTSTATUS003 ON G_HOST_VENDOR_PART_STATUS (HOST_MRP_TYPE, BUSINESS_UNIT, TRANSTAT, HOST_ORGANIZATION_ASL, HOST_ORGANIZATION_PART, HOST_ORGANIZATION_VENDOR)';
        EXCEPTION
            WHEN object_exists THEN
            NULL;
        END;

        -- G_HOST_VENDOR_PROCESS
        BEGIN
            Execute Immediate 'CREATE INDEX GHOSTVENDORPROCESS004 ON G_HOST_VENDOR_PROCESS (V_NUMBER, PROCESS_CODE, BUSINESS_UNIT)';
        EXCEPTION
            WHEN object_exists THEN
            NULL;
        END;

        -- G_INSP_SKILL_LEVEL
        BEGIN
            Execute Immediate 'CREATE INDEX GINSPSKILLLEVEL002 ON G_INSP_SKILL_LEVEL (BUSINESS_UNIT, SKILL_LEVEL, R_STATUS)';
        EXCEPTION
            WHEN object_exists THEN
            NULL;
        END;

        -- G_INTERFACE_PROFILE_BU
        BEGIN
            Execute Immediate 'CREATE INDEX G_INTERFACE_PROFILE_BU001 ON G_INTERFACE_PROFILE_BU (BUSINESS_UNIT)';
        EXCEPTION
            WHEN object_exists THEN
            NULL;
        END;

        --G_ITEM_MASTER
        BEGIN
            Execute Immediate 'CREATE INDEX G_ITEM_MASTER006 ON G_ITEM_MASTER (BUSINESS_UNIT, PART_NUMBER, R_STATUS)';
        EXCEPTION
            WHEN object_exists THEN
            NULL;
        END;

        -- G_ITEM_MASTER_HOLD_AUDIT
        BEGIN
            Execute Immediate 'CREATE INDEX G_ITEM_MASTER_HOLD_AUDIT002 ON G_ITEM_MASTER_HOLD_AUDIT (HOLDSN, BUSINESS_UNIT)';
        EXCEPTION
            WHEN object_exists THEN
            NULL;
        END;

        -- G_ITEM_MASTER_REL_SEGMENT
        BEGIN
            Execute Immediate 'CREATE INDEX G_ITEM_MASTER_REL_SEGMENT002 ON G_ITEM_MASTER_REL_SEGMENT (PART_NUMBER, BUSINESS_UNIT, R_STATUS)';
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