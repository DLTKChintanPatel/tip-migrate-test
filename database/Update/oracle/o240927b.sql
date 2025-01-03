/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: TIP Engineering - Nikita P
       date: 09/27/2024
   versions: 10.19
      issue: Audit Management Pagination Implementation
       desc: Add indexes to improve query performance for Audit Management > Audit List screen.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  index_set_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(index_set_exist, -1408);
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o240927b';
  res := update_begin_step(filename, '10.19');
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
	    Execute Immediate 'CREATE INDEX IDX_AM_RECORD_AMSN_BUSINESS_UNIT_AUDIT_STATUS ON AM_RECORD (AMSN, BUSINESS_UNIT, AUDIT_STATUS, R_STATUS)';
	  EXCEPTION
	    WHEN object_exists THEN
		  NULL;
		WHEN index_set_exist THEN
		  NULL;
	  END;
	  
	  BEGIN
	    Execute Immediate 'CREATE INDEX IDX_AM_RECORD_SUPPLIER_SITE_CODE ON AM_RECORD (SUPPLIER, SITE_CODE)';
	  EXCEPTION
	    WHEN object_exists THEN
		  NULL;
		WHEN index_set_exist THEN
		  NULL;
	  END;
	  
	  BEGIN
	    Execute Immediate 'CREATE INDEX IDX_AM_RECORD_ASSIGNED_TO ON AM_RECORD (ASSIGNED_TO, AUDIT_PERFORMED_BY, TO_BE_AUDITED, INSP_BY)';
	  EXCEPTION
	    WHEN object_exists THEN
		  NULL;
		WHEN index_set_exist THEN
		  NULL;
	  END;
	  
	  BEGIN
	    Execute Immediate 'CREATE INDEX IDX_AC_EXPORT_LICENSE_BUSINESS_UNIT_ELSN_R_STATUS ON AC_EXPORT_LICENSE (BUSINESS_UNIT, ELSN, R_STATUS, IS_LICENSE_DELETED, EXPORT_DATE_VALID)';
	  EXCEPTION
	    WHEN object_exists THEN
		  NULL;
		WHEN index_set_exist THEN
		  NULL;
	  END;
	  
	  BEGIN
	    Execute Immediate 'CREATE INDEX IDX_AC_EXPORT_LICENSE_DETAIL_PART_NUMBER_COUNTRY_CODE ON AC_EXPORT_LICENSE (BUSINESS_UNIT, ELSN, R_STATUS, IS_LICENSE_DELETED, EXPORT_DATE_VALID)';
	  EXCEPTION
	    WHEN object_exists THEN
		  NULL;
		WHEN index_set_exist THEN
		  NULL;
	  END;
	  
	  BEGIN
	    Execute Immediate 'CREATE INDEX IDX_G_ITEM_MASTER_PART_NUMBER_COUNTRY_PROPRIETARY ON G_ITEM_MASTER (PART_NUMBER, BUSINESS_UNIT, COUNTRY_CODE, PROPRIETARY)';
	  EXCEPTION
	    WHEN object_exists THEN
		  NULL;
		WHEN index_set_exist THEN
		  NULL;
	  END;
	  
	  BEGIN
	    Execute Immediate 'CREATE INDEX IDX_G_ITEM_MASTER_PROPRIETARY ON G_ITEM_MASTER (PROPRIETARY)';
	  EXCEPTION
	    WHEN object_exists THEN
		  NULL;
		WHEN index_set_exist THEN
		  NULL;
	  END;
	  
	  BEGIN
	    Execute Immediate 'CREATE INDEX IDX_AC_ID_SECGRP_REL_LOGINID_SECURITY_GROUP ON AC_ID_SECGRP_REL (LOGINID, SECURITY_GROUP)';
	  EXCEPTION
	    WHEN object_exists THEN
		  NULL;
		WHEN index_set_exist THEN
		  NULL;
	  END;
	  
	  BEGIN
	    Execute Immediate 'CREATE INDEX IDX_G_BUSINESS_UNIT ON G_BUSINESS_UNIT (BUSINESS_UNIT)';
	  EXCEPTION
	    WHEN object_exists THEN
		  NULL;
		WHEN index_set_exist THEN
		  NULL;
	  END;
	  
	  BEGIN
	    Execute Immediate 'CREATE INDEX IDX_G_VENDOR_V_NUMBER ON G_VENDOR (V_NUMBER)';
	  EXCEPTION
	    WHEN object_exists THEN
		  NULL;
		WHEN index_set_exist THEN
		  NULL;
	  END;
	  
	  BEGIN
	    Execute Immediate 'CREATE INDEX IDX_G_CUSTOMER_CUSTOMER_NUMBER ON G_CUSTOMER (CUSTOMER_NUMBER)';
	  EXCEPTION
	    WHEN object_exists THEN
		  NULL;
		WHEN index_set_exist THEN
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