/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/26/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add additional performance indexes on G_DEFECT_CODES, G_DEPARTMENT_TO_APROVALS, G_DEPARTMENT_TO_APROVALS_EXT, G_DISP_CODES, G_DLL_CODES, G_DLL_FORMS, G_DM_CUSTOMER_REL, G_DM_ITEM_MASTER_REL, G_DM_VENDOR_REL, G_FACTORY_OPERATION_REL, G_FCTRY_DFCT_REL, G_FRACAS_IDENTIFIER, G_GRP_TO_ATTACH tables
 New Fields:     
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211126c';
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

      -- G_DEFECT_CODES
      BEGIN
        Execute Immediate 'CREATE INDEX G_DEFECT_CODES002 ON G_DEFECT_CODES (DEFECT_CODE, BUSINESS_UNIT, APPLIES_TO_NC, R_STATUS)';
        EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;

      BEGIN
        Execute Immediate 'CREATE INDEX G_DEFECT_CODES003 ON G_DEFECT_CODES (BUSINESS_UNIT, APPLIES_TO_IP, R_STATUS, DEFECT_CODE)';
        EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;

      -- G_DEPARTMENT_TO_APROVALS
      BEGIN
        Execute Immediate 'CREATE INDEX G_DEPARTMENT_TO_APROVALS02 ON G_DEPARTMENT_TO_APROVALS (BUSINESS_UNIT, DEPT_NUMBER)';
        EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;

      -- G_DEPARTMENT_TO_APROVALS_EXT
      BEGIN
        Execute Immediate 'CREATE INDEX GDEPARTMENTTOAPROVALSEXT001 ON G_DEPARTMENT_TO_APROVALS_EXT (G_DEPARTMENT_TO_APROVALS_PK, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;

      -- G_DISP_CODES
      BEGIN
        Execute Immediate 'CREATE INDEX G_DISP_CODES002 ON G_DISP_CODES (BUSINESS_UNIT, R_STATUS)';
        EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;

      BEGIN
        Execute Immediate 'CREATE INDEX G_DISP_CODES003 ON G_DISP_CODES (BUSINESS_UNIT, DIS_CODE, R_STATUS)';
        EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;

      -- G_DLL_CODES
      BEGIN
        Execute Immediate 'CREATE INDEX GDLLCODES002 ON G_DLL_CODES (BUSINESS_UNIT, PARENT_PK)';
        EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;

      BEGIN
        Execute Immediate 'CREATE INDEX GDLLCODES003 ON G_DLL_CODES (BUSINESS_UNIT, R_STATUS, CODETYPE_SN)';
        EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;

      -- G_DLL_FORMS
      BEGIN
        Execute Immediate 'CREATE INDEX GDLLFORMS002 ON G_DLL_FORMS (BUSINESS_UNIT, DLL_FORM_SN, MODULE)';
        EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;

      BEGIN
        Execute Immediate 'CREATE INDEX GDLLFORMS003 ON G_DLL_FORMS (DLL_FORM_SN, MODULE)';
        EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;

      -- G_DM_CUSTOMER_REL
      BEGIN
        Execute Immediate 'CREATE INDEX G_DM_CUSTOMER_REL002 ON G_DM_CUSTOMER_REL (SITE_ID, DM_DOCUMENT_PK)';
        EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;

      -- G_DM_ITEM_MASTER_REL
      BEGIN
        Execute Immediate 'CREATE INDEX G_DM_ITEM_MASTER_REL002 ON G_DM_ITEM_MASTER_REL (DMSN, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;

      -- G_DM_VENDOR_REL
      BEGIN
        Execute Immediate 'CREATE INDEX G_DM_VENDOR_REL002 ON G_DM_VENDOR_REL (DMSN, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;

      BEGIN
        Execute Immediate 'CREATE INDEX G_DM_VENDOR_REL003 ON G_DM_VENDOR_REL (SUPPLIER, DMSN, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;

      BEGIN
        Execute Immediate 'CREATE INDEX G_DM_VENDOR_REL004 ON G_DM_VENDOR_REL (SUPPLIER, SITE_CODE, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;

      -- G_FACTORY_OPERATION_REL
      BEGIN
        Execute Immediate 'CREATE INDEX G_FACTORY_OPERATION_REL02 ON G_FACTORY_OPERATION_REL (FACTORY_CODE, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;

      -- G_FCTRY_DFCT_REL
      BEGIN
        Execute Immediate 'CREATE INDEX G_FCTRY_DFCT_REL02 ON G_FCTRY_DFCT_REL (DEFECT_CODE, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;

      BEGIN
        Execute Immediate 'CREATE INDEX G_FCTRY_DFCT_REL03 ON G_FCTRY_DFCT_REL (FACTORY_CODE, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;

      -- G_FRACAS_IDENTIFIER
      BEGIN
        Execute Immediate 'CREATE INDEX G_FRACAS_IDENTIFIER002 ON G_FRACAS_IDENTIFIER (BUSINESS_UNIT, R_STATUS)';
        EXCEPTION
        WHEN object_exists THEN
          NULL;
      END;

      -- G_GRP_TO_ATTACH
      BEGIN
        Execute Immediate 'CREATE INDEX G_GRP_TO_ATTACH04 ON G_GRP_TO_ATTACH (ATTACHMENT_GRP, R_STATUS, BUSINESS_UNIT) ';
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