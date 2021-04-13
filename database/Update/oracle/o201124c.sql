/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 11/24/2020
   versions: 10.0.0.15
      issue: TWJ-2093
       desc: Cleaning up old bad data in SR_VENDOR tables
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o201124c';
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
        EXECUTE IMMEDIATE 'DELETE FROM SR_VENDOR_RATE_ACTIVITY where rowid in
		  (select srv.rowid FROM SR_VENDOR_RATE_ACTIVITY srv
				LEFT JOIN SR_VENDOR_RATE_ACTIVITY srvl 
					ON srv.BUSINESS_UNIT = srvl.BUSINESS_UNIT 
						AND srv.V_NUMBER = srvl.V_NUMBER 
						AND (srv.SITE_CODE = srvl.SITE_CODE OR (srv.SITE_CODE IS NULL AND srvl.SITE_CODE IS NULL)) 
						AND srv.RATING_TYPE = srvl.RATING_TYPE 
						AND (srv.PART_NUMBER = srvl.PART_NUMBER OR (srv.PART_NUMBER IS NULL AND srvl.PART_NUMBER IS NULL))
						AND (srv.COMM_REF = srvl.COMM_REF OR (srv.COMM_REF IS NULL AND srvl.COMM_REF IS NULL)) 
						AND srv.R_YR = srvl.R_MNT 
						AND srv.R_MNT = srvl.R_YR
				WHERE srv.R_MNT > 12 AND srvl.V_NUMBER IS NOT NULL)';
      END;
	  
	  BEGIN
        EXECUTE IMMEDIATE 'DELETE FROM SR_VENDOR_RATE_QM where rowid in
			(select srv .rowid FROM SR_VENDOR_RATE_QM srv 
				LEFT JOIN SR_VENDOR_RATE_QM srvl 
					ON srv.BUSINESS_UNIT = srvl.BUSINESS_UNIT 
						AND srv.V_NUMBER = srvl.V_NUMBER 
						AND (srv.SITE_CODE = srvl.SITE_CODE OR (srv.SITE_CODE IS NULL AND srvl.SITE_CODE IS NULL)) 
						AND srv.RATING_TYPE = srvl.RATING_TYPE 
						AND (srv.PART_NUMBER = srvl.PART_NUMBER OR (srv.PART_NUMBER IS NULL AND srvl.PART_NUMBER IS NULL))
						AND (srv.COMM_REF = srvl.COMM_REF OR (srv.COMM_REF IS NULL AND srvl.COMM_REF IS NULL)) 
						AND srv.R_YR = srvl.R_MNT 
						AND srv.R_MNT = srvl.R_YR
				WHERE srv.R_MNT > 12 AND srvl.V_NUMBER IS NOT NULL)';
      END;
	  
	  BEGIN
        EXECUTE IMMEDIATE 'DELETE FROM SR_VENDOR_RATE_QIC where rowid in  
		(select srv.rowid FROM SR_VENDOR_RATE_QIC srv 
				LEFT JOIN SR_VENDOR_RATE_QIC srvl 
					ON srv.BUSINESS_UNIT = srvl.BUSINESS_UNIT 
						AND srv.SUPPLIER_NUMBER = srvl.SUPPLIER_NUMBER 
						AND (srv.SITE_CODE = srvl.SITE_CODE OR (srv.SITE_CODE IS NULL AND srvl.SITE_CODE IS NULL))  
						AND srv.QIC_CODE = srvl.QIC_CODE 
						AND srv.R_YR = srvl.R_MNT 
						AND srv.R_MNT = srvl.R_YR
				WHERE srv.R_MNT > 12 AND srvl.SUPPLIER_NUMBER IS NOT NULL)';
      END;
	  
	  BEGIN
        EXECUTE IMMEDIATE 'DELETE FROM SR_VENDOR_RATE_CC where rowid in  
		(select srv.rowid FROM SR_VENDOR_RATE_CC srv 
				LEFT JOIN SR_VENDOR_RATE_CC srvl 
					ON srv.BUSINESS_UNIT = srvl.BUSINESS_UNIT 
						AND srv.V_NUMBER = srvl.V_NUMBER 
						AND (srv.SITE_CODE = srvl.SITE_CODE OR (srv.SITE_CODE IS NULL AND srvl.SITE_CODE IS NULL))  
						AND (srv.COMM_REF = srvl.COMM_REF OR (srv.COMM_REF IS NULL AND srvl.COMM_REF IS NULL)) 
						AND srv.R_YR = srvl.R_MNT 
						AND srv.R_MNT = srvl.R_YR
				WHERE srv.R_MNT > 12 AND srvl.V_NUMBER IS NOT NULL)';
      END;
	  
	  BEGIN
        EXECUTE IMMEDIATE 'DELETE FROM SR_VENDOR_RATE_PN where rowid in
		(select srv.rowid FROM SR_VENDOR_RATE_PN srv 
				LEFT JOIN SR_VENDOR_RATE_PN srvl 
					ON srv.BUSINESS_UNIT = srvl.BUSINESS_UNIT 
						AND srv.V_NUMBER = srvl.V_NUMBER 
						AND (srv.SITE_CODE = srvl.SITE_CODE OR (srv.SITE_CODE IS NULL AND srvl.SITE_CODE IS NULL)) 
						AND (srv.PART_NUMBER = srvl.PART_NUMBER OR (srv.PART_NUMBER IS NULL AND srvl.PART_NUMBER IS NULL)) 
						AND srv.R_YR = srvl.R_MNT 
						AND srv.R_MNT = srvl.R_YR
				WHERE srv.R_MNT > 12 AND srvl.V_NUMBER IS NOT NULL)';
      END;
	  
	  BEGIN
        EXECUTE IMMEDIATE 'UPDATE SR_VENDOR_RATE_ACTIVITY SET R_MNT = R_YR, R_YR = R_MNT WHERE R_MNT > 12';
      END;
	  
	   BEGIN
        EXECUTE IMMEDIATE 'UPDATE SR_VENDOR_RATE_QM SET R_MNT = R_YR, R_YR = R_MNT WHERE R_MNT > 12';
      END;
	  
	   BEGIN
        EXECUTE IMMEDIATE 'UPDATE SR_VENDOR_RATE_QIC SET R_MNT = R_YR, R_YR = R_MNT WHERE R_MNT > 12';
      END;
	  
	   BEGIN
        EXECUTE IMMEDIATE 'UPDATE SR_VENDOR_RATE_CC SET R_MNT = R_YR, R_YR = R_MNT WHERE R_MNT > 12';
      END;
	  
	   BEGIN
        EXECUTE IMMEDIATE 'UPDATE SR_VENDOR_RATE_PN SET R_MNT = R_YR, R_YR = R_MNT WHERE R_MNT > 12';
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