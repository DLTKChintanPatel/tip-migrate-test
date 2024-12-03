/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 12/04/2024
   versions: 10.19
      issue: 2262775
       desc: Insert data into SR_PART_NUMBER_STATUS for All site code when previously saved as default site.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o241204a';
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

		execute immediate
        'INSERT INTO SR_PART_NUMBER_STATUS 
		(SUPPLIER_NUMBER, PART_NUMBER, SUPPLIER_STATUS, SITE_CODE, WHO_MODIFIED, DATE_MODIFIED, HOST_MRP_TYPE, HOST_ORGANIZATION, HOST_LAST_IMPORT_DATE, BUSINESS_UNIT, EFFECTIVE_FROM, EFFECTIVE_TO,  USES_SUB_TIER_SUPPLIERS)
		SELECT 
		  f.SUPPLIER_NUMBER, f.PART_NUMBER, f.SUPPLIER_STATUS, v.SITE_CODE, f.WHO_MODIFIED, f.DATE_MODIFIED, f.HOST_MRP_TYPE, f.HOST_ORGANIZATION, f.HOST_LAST_IMPORT_DATE, f.BUSINESS_UNIT, f.EFFECTIVE_FROM, f.EFFECTIVE_TO,  f.USES_SUB_TIER_SUPPLIERS
		FROM 
			(SELECT 
				SR_PART_NUMBER_STATUS.* 
			 FROM 
				SR_PART_NUMBER_STATUS 
			 JOIN 
				G_BUSINESS_UNIT 
			 ON 
				SR_PART_NUMBER_STATUS.BUSINESS_UNIT = G_BUSINESS_UNIT.BUSINESS_UNIT 
				AND G_BUSINESS_UNIT.R_STATUS = ''A''
				AND G_BUSINESS_UNIT.ACTIVATE_SUPPLIER_BY_SITE_CODE = ''T'' 
				AND SR_PART_NUMBER_STATUS.SITE_CODE = G_BUSINESS_UNIT.DEFAULT_SITE_CODE 
			 WHERE 
				SR_PART_NUMBER_STATUS.HOST_MRP_TYPE = ''DELTEK'') f
		JOIN 
			G_VENDOR_SITES v
		ON 
			f.BUSINESS_UNIT = v.BUSINESS_UNIT 
			AND f.SUPPLIER_NUMBER = v.V_NUMBER
		WHERE 
			NOT EXISTS (
				SELECT 1 
				FROM SR_PART_NUMBER_STATUS s
				WHERE s.BUSINESS_UNIT = f.BUSINESS_UNIT 
				AND s.SUPPLIER_NUMBER = f.SUPPLIER_NUMBER 
				AND s.SITE_CODE = v.SITE_CODE
				and s.part_number = f.part_number
				AND S.HOST_ORGANIZATION = f.HOST_ORGANIZATION
			)';
	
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
