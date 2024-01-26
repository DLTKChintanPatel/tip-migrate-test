/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Riley
   date: 10/07/2020
   versions: 10.0.0.15
   issue: 42012
   desc: Cleaning up data for G_VENDOR s that were updated via vendor status but v_status and supplier_status was not updated
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o201007b';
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
			EXECUTE IMMEDIATE 'Update G_VENDOR SET G_VENDOR.SUPPLIER_STATUS = 
							(SELECT 
							CASE 
								WHEN SUPPLIER_STATUS is null THEN ''U''
								ELSE SUPPLIER_STATUS
							END AS SUPPLIER_STATUS
							FROM SR_STAT_CHANGE ssc 
							WHERE ssc.C_DATETIME = 
								( SELECT MAX(dssc.C_DATETIME ) 
								FROM SR_STAT_CHANGE dssc 
								WHERE ssc.V_NUMBER = dssc.V_NUMBER 
								AND ssc.BUSINESS_UNIT = dssc.BUSINESS_UNIT AND ROWNUM = 1 GROUP BY dssc.V_NUMBER, dssc.BUSINESS_UNIT )
							AND ssc.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT
							AND ssc.V_NUMBER = G_VENDOR.V_NUMBER )
						, G_VENDOR.V_STATUS = 
							(SELECT 
							CASE 
								WHEN NEW_STATUS is null THEN ''U''
								ELSE NEW_STATUS
							END AS NEW_STATUS
							FROM SR_STAT_CHANGE ssc 
							WHERE ssc.C_DATETIME = 
								( SELECT MAX(dssc.C_DATETIME ) 
								FROM SR_STAT_CHANGE dssc 
								WHERE ssc.V_NUMBER = dssc.V_NUMBER 
								AND ssc.BUSINESS_UNIT = dssc.BUSINESS_UNIT AND ROWNUM = 1 GROUP BY dssc.V_NUMBER, dssc.BUSINESS_UNIT )
							AND ssc.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT
							AND ssc.V_NUMBER = G_VENDOR.V_NUMBER )
						WHERE G_VENDOR.BUSINESS_UNIT IN (
							SELECT bu.BUSINESS_UNIT FROM G_BUSINESS_UNIT bu
							WHERE bu.ACTIVATE_SUPPLIER_BY_SITE_CODE = ''F''
							AND bu.BUSINESS_UNIT_REV = (
								SELECT MAX(sbu.BUSINESS_UNIT_REV) FROM G_BUSINESS_UNIT sbu
								WHERE sbu.BUSINESS_UNIT = bu.BUSINESS_UNIT ))
						AND EXISTS(
							SELECT wssc.V_NUMBER FROM SR_STAT_CHANGE wssc 
							WHERE wssc.V_NUMBER = G_VENDOR.V_NUMBER
							AND wssc.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT)';
		EXCEPTION
		WHEN others THEN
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
