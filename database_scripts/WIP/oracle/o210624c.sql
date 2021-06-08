/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/23/2020
   versions: 10.0.0.15
      issue: TWJ-1016
       desc: Migrate G_VENDOR records to G_VENDOR_HIST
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
    INSERT INTO dbo.G_VENDOR_HIST
      (V_NUMBER, V_NAME, V_STATUS, V_LAST_REC, V_BUSS_CODE, V_LABOR_TYPE, V_QUALITY_RATE, V_DELIVER_RATE, V_PRICE_RATE, V_OTHER_RATE, V_OVERALL, V_OVERALL3, V_OVERALL12, V_QUALITY, V_QUALITY3, V_QUALITY12, V_PERCENT_GOAL, V_NUMBER_GOAL, V_TYPE, SUPPLIER_MTSN, DOCK_DATE, R_STATUS, RATEMONTH, RATEYEAR, V_BUSS_TYPE, ACTIVITY, V_OVERALL6, V_QUALITY6, BUSINESS_UNIT, ATTACHMENT_GRP, SR_CATEGORY, PO_YR_TO_DATE_AMT, PYMNT_YR_TO_DATE_AMT, PREVS_YR_PO_TOTAL_AMT, SUPPLIER_STATUS, APPLIES_TO_FRACAS, PARENT_V_NUMBER, ISSUING_AGENCY_CODE, ENTERPRISE_IDENTIFIER, FROM_HOST, HOST_MRP_TYPE, HOST_ORGANIZATION, HOST_LAST_IMPORT_DATE, DATE_LAST_LOGIN, TOOL_MFG_ONLY, G_VENDOR_PK, SUBTIER_TYPE, RI_ACTIVITY, PO_ACTIVITY, NC_ACTIVITY, SUPPLIER_REVISION, WHO_MODIFIED, DATE_MODIFIED)
    SELECT V_NUMBER, V_NAME, V_STATUS, V_LAST_REC, V_BUSS_CODE, V_LABOR_TYPE, V_QUALITY_RATE, V_DELIVER_RATE, V_PRICE_RATE, V_OTHER_RATE, V_OVERALL, V_OVERALL3, V_OVERALL12, V_QUALITY, V_QUALITY3, V_QUALITY12, V_PERCENT_GOAL, V_NUMBER_GOAL, V_TYPE, SUPPLIER_MTSN, DOCK_DATE, R_STATUS, RATEMONTH, RATEYEAR, V_BUSS_TYPE, ACTIVITY, V_OVERALL6, V_QUALITY6, BUSINESS_UNIT, ATTACHMENT_GRP, SR_CATEGORY, PO_YR_TO_DATE_AMT, PYMNT_YR_TO_DATE_AMT, PREVS_YR_PO_TOTAL_AMT, SUPPLIER_STATUS, APPLIES_TO_FRACAS, PARENT_V_NUMBER, ISSUING_AGENCY_CODE, ENTERPRISE_IDENTIFIER, FROM_HOST, HOST_MRP_TYPE, HOST_ORGANIZATION, HOST_LAST_IMPORT_DATE, DATE_LAST_LOGIN, TOOL_MFG_ONLY, G_VENDOR_PK, SUBTIER_TYPE, RI_ACTIVITY, PO_ACTIVITY, NC_ACTIVITY, 1 as SUPPLIER_REVISION, 'system' as WHO_MODIFIED, sysdate as DATE_MODIFIED
    FROM G_VENDOR
    WHERE G_VENDOR.G_VENDOR_PK NOT IN (SELECT DISTINCT G_VENDOR_PK FROM G_VENDOR_HIST);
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