/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 09/29/2023
   versions: 10.17.1
      issue: 1980176
       desc: Updating Null 'SITE_CODE' in 'AC_ID_SUPPLIER_REL'.
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  AcIdSupplierRelPk int;
  AcIdSiteCode VARCHAR(15);
  BusinessUnit VARCHAR(3);
  BuSiteCode VARCHAR(15);
  
  CURSOR AcIdSupplierRelCursor is 
    select AC_ID_SUPPLIER_REL.AC_ID_SUPPLIER_REL_PK, AC_ID_SUPPLIER_REL.SITE_CODE, AC_ID_SUPPLIER_REL.BUSINESS_UNIT FROM  AC_ID_SUPPLIER_REL;
  
	
BEGIN
  filename := 'o230929a';
  res := update_begin_step(filename, '10.17.1');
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
	  
	  OPEN AcIdSupplierRelCursor; 
	   LOOP 
	   FETCH AcIdSupplierRelCursor into AcIdSupplierRelPk, AcIdSiteCode, BusinessUnit; 
		  EXIT WHEN AcIdSupplierRelCursor%notfound; 
		  
		BEGIN
			IF(AcIdSiteCode is Null) THEN
			
				BuSiteCode := NULL;
				
				SELECT G_BUSINESS_UNIT.DEFAULT_SITE_CODE INTO BuSiteCode FROM  G_BUSINESS_UNIT WHERE G_BUSINESS_UNIT.BUSINESS_UNIT = BusinessUnit AND G_BUSINESS_UNIT.BUSINESS_UNIT_REV = (SELECT MAX(G_BUSINESS_UNIT.BUSINESS_UNIT_REV) FROM G_BUSINESS_UNIT where G_BUSINESS_UNIT.BUSINESS_UNIT = BusinessUnit);
									
									
				IF(BuSiteCode IS NULL) THEN
					
					UPDATE AC_ID_SUPPLIER_REL SET AC_ID_SUPPLIER_REL.SITE_CODE = 'N/A' WHERE AC_ID_SUPPLIER_REL.AC_ID_SUPPLIER_REL_PK = AcIdSupplierRelPk;
				ELSE 
				
					UPDATE AC_ID_SUPPLIER_REL SET AC_ID_SUPPLIER_REL.SITE_CODE = BuSiteCode WHERE AC_ID_SUPPLIER_REL.AC_ID_SUPPLIER_REL_PK = AcIdSupplierRelPk;
				END IF;
					
			END IF;
		END;
		END LOOP; 
	   CLOSE AcIdSupplierRelCursor; 
	  
	  
		
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	
    end;
  End If;
END;
/
EXIT;