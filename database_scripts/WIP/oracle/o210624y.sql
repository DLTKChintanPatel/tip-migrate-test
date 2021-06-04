/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/23/2020
   versions: 10.0.0.15
      issue: TWJ-1016
       desc: Migrate main table records to existing audit table and audit extension table: SR_PART_NUMBER_STATUS_AUDIT, SR_PART_NUM_STATUS_AUDIT_EXT, SR_PN_CERT_AUDIT, SR_PN_CERT_AUDIT_EXT
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o200923b';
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
    BEGIN
      savepoint part_status_beginning;

      INSERT INTO SR_PART_NUMBER_STATUS_AUDIT
      (SUPPLIER_NUMBER, PART_NUMBER, SUPPLIER_STATUS, SITE_CODE, WHO_MODIFIED, DATE_MODIFIED, HOST_MRP_TYPE, HOST_ORGANIZATION, HOST_LAST_IMPORT_DATE, BUSINESS_UNIT, UPDATE_TYPE, EFFECTIVE_FROM, EFFECTIVE_TO)
      SELECT SUPPLIER_NUMBER, PART_NUMBER, SUPPLIER_STATUS, SITE_CODE, WHO_MODIFIED, DATE_MODIFIED, HOST_MRP_TYPE, HOST_ORGANIZATION, HOST_LAST_IMPORT_DATE, BUSINESS_UNIT, 'UPDATED' , EFFECTIVE_FROM, EFFECTIVE_TO
      FROM SR_PART_NUMBER_STATUS spns
      LEFT JOIN SR_PART_NUM_STATUS_AUDIT_EXT ext ON spns.SR_PART_NUMBER_STATUS_PK = ext.SR_PART_NUMBER_STATUS_PK 
      WHERE ext.SR_PART_NUM_STATUS_AUDIT_PK IS NULL;

      INSERT INTO SR_PART_NUM_STATUS_AUDIT_EXT
      (SR_PART_NUMBER_STATUS_PK, SR_PART_NUM_STATUS_AUDIT_PK, SUPPLIER_REVISION, USES_SUB_TIER_SUPPLIERS)
      SELECT
        main_table.SR_PART_NUMBER_STATUS_PK,
        audit.SR_PART_NUM_STATUS_AUDIT_PK,
        COALESCE(LATEST_HIST.SUPPLIER_REVISION , '1') as SUPPLIER_REVISION,
        main_table.USES_SUB_TIER_SUPPLIERS 
      FROM SR_PART_NUMBER_STATUS_AUDIT audit
      LEFT JOIN SR_PART_NUM_STATUS_AUDIT_EXT ext ON audit.SR_PART_NUM_STATUS_AUDIT_PK = ext.SR_PART_NUM_STATUS_AUDIT_PK 
      INNER JOIN SR_PART_NUMBER_STATUS main_table 
        ON main_table.SUPPLIER_NUMBER = audit.SUPPLIER_NUMBER 
        AND main_table.SITE_CODE = audit.SITE_CODE 
        AND main_table.BUSINESS_UNIT = audit.BUSINESS_UNIT
        AND main_table.PART_NUMBER = audit.PART_NUMBER 
        AND (main_table.HOST_ORGANIZATION = audit.HOST_ORGANIZATION OR (main_table.HOST_ORGANIZATION IS NULL AND audit.HOST_ORGANIZATION IS NULL)) 
      LEFT JOIN (SELECT MAX(G_VENDOR_HIST.SUPPLIER_REVISION) as SUPPLIER_REVISION, V_NUMBER, BUSINESS_UNIT
          FROM G_VENDOR_HIST
          GROUP BY V_NUMBER , BUSINESS_UNIT) as LATEST_HIST 
        ON LATEST_HIST.V_NUMBER = audit.SUPPLIER_NUMBER
        AND LATEST_HIST.BUSINESS_UNIT = audit.BUSINESS_UNIT
      WHERE ext.SUPPLIER_REVISION IS NULL;
    
    COMMIT;
    EXCEPTION
      WHEN others THEN
        rollback to part_status_beginning;
        RAISE;
    END

    BEGIN
      savepoint part_cert_beginning;

      INSERT INTO SR_PN_CERT_AUDIT
	    (SUPPLIER_NUMBER, PART_NUMBER, CERTIFICATION_FLAG, LOGIN_ID, CHANGE_DATE, BUSINESS_UNIT, SITE_CODE, PN_CERT_MTSN, PN_CERT_ATTACHMENT_GRP, RECORD_STATUS, PN_CERT_REV_CODE, SKIP_LOT_APPROVED, MFG_PART_NUMBER, HOST_ORGANIZATION)
	    SELECT SUPPLIER_NUMBER, PART_NUMBER, CERTIFICATION_FLAG, LOGIN_ID, CHANGE_DATE, BUSINESS_UNIT, SITE_CODE, PN_CERT_MTSN, PN_CERT_ATTACHMENT_GRP, 'UPDATED', PN_CERT_REV_CODE, SKIP_LOT_APPROVED, MFG_PART_NUMBER, HOST_ORGANIZATION
	    FROM SR_PN_CERT main_table
	    LEFT JOIN SR_PN_CERT_AUDIT_EXT ext ON main_table.SR_PN_CERT_PK = ext.SR_PN_CERT_PK 
	    WHERE ext.SR_PN_CERT_AUDIT_PK IS NULL;
	
      INSERT INTO SR_PN_CERT_AUDIT_EXT 
        (SR_PN_CERT_PK , SR_PN_CERT_AUDIT_PK , SUPPLIER_REVISION)
        SELECT
          main_table.SR_PN_CERT_PK ,
          audit.SR_PN_CERT_AUDIT_PK ,
          COALESCE(LATEST_HIST.SUPPLIER_REVISION , '1') as SUPPLIER_REVISION
        FROM SR_PN_CERT_AUDIT audit
        LEFT JOIN SR_PN_CERT_AUDIT_EXT ext ON audit.SR_PN_CERT_AUDIT_PK = ext.SR_PN_CERT_AUDIT_PK 
        INNER JOIN SR_PN_CERT main_table 
          ON main_table.SUPPLIER_NUMBER = audit.SUPPLIER_NUMBER 
          AND main_table.SITE_CODE = audit.SITE_CODE 
          AND main_table.BUSINESS_UNIT = audit.BUSINESS_UNIT
          AND main_table.PART_NUMBER = audit.PART_NUMBER 
          AND (main_table.MFG_PART_NUMBER = audit.MFG_PART_NUMBER OR (main_table.MFG_PART_NUMBER IS NULL AND audit.MFG_PART_NUMBER IS NULL)) 
          AND (main_table.HOST_ORGANIZATION = audit.HOST_ORGANIZATION OR (main_table.HOST_ORGANIZATION IS NULL AND audit.HOST_ORGANIZATION IS NULL)) 
        LEFT JOIN (SELECT MAX(G_VENDOR_HIST.SUPPLIER_REVISION) as SUPPLIER_REVISION, V_NUMBER, BUSINESS_UNIT
            FROM G_VENDOR_HIST
            GROUP BY V_NUMBER , BUSINESS_UNIT) as LATEST_HIST 
          ON LATEST_HIST.V_NUMBER = audit.SUPPLIER_NUMBER
          AND LATEST_HIST.BUSINESS_UNIT = audit.BUSINESS_UNIT
        WHERE ext.SUPPLIER_REVISION IS NULL;
    
      COMMIT;
    EXCEPTION
      WHEN others THEN
        rollback to part_cert_beginning;
        RAISE;
    END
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