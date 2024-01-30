/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 07/01/2021
   versions: 10.0.0.16
      issue: TWJ-2758
       desc: Removing "Part Number Certified" from Supplier Master's Fast Find and updating Join SQL of that field in Q_JOIN table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210701b';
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

      DELETE FROM Q_TYPE_QUICKFIELD WHERE Q_TYPE = 'SM' AND Q_FIELD_ID = 340 AND Q_ORDER = 9;

      UPDATE Q_JOIN SET JOIN_TEXT = 'JOIN SR_PN_CERT ON G_VENDOR.V_NUMBER = SR_PN_CERT.SUPPLIER_NUMBER AND G_VENDOR_SITES.SITE_CODE = SR_PN_CERT.SITE_CODE AND SR_PN_CERT.BUSINESS_UNIT IN ( :buList )' WHERE Q_TYPE = 'SM' AND JOIN_TABLE = 'SR_PN_CERT';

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