/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 12/19/2022
   versions: 10.0.0.17
      issue: TWJ-8761
       desc: Remove Work Order from SN_BOM_LOWER and SN_BOM_UPPER, which does not exist in G_WORK_ORDER table or Subset Work Order in SN_SETUP.
			 Mark all duplicate WORK_ORDER, BUSINESS_UNIT, UL_REV, UL_PART_NUMBER, UL_PART_REV combination inactive. Only keep the max ULSN records as active.
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o221219a';
  res := update_BEGIN_step(filename, '10.0.0.17');
  IF res = 1 then
    BEGIN
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    END;
  Else
    BEGIN
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
		DELETE FROM SN_BOM_LOWER WHERE WORK_ORDER NOT IN (
			SELECT DISTINCT ss.SUBST_WORK_ORDER FROM SN_SETUP ss
			WHERE BUSINESS_UNIT = ss.BUSINESS_UNIT
			UNION ALL
			SELECT DISTINCT WORK_ORDER FROM G_WORK_ORDERS gwo
			WHERE BUSINESS_UNIT = gwo.BUSINESS_UNIT
		);
	
		DELETE FROM SN_BOM_UPPER WHERE WORK_ORDER NOT IN (
			SELECT DISTINCT ss.SUBST_WORK_ORDER as WORK_ORDER  FROM SN_SETUP ss
			WHERE BUSINESS_UNIT = ss.BUSINESS_UNIT
			UNION ALL
			SELECT DISTINCT WORK_ORDER FROM G_WORK_ORDERS gwo
			WHERE BUSINESS_UNIT = gwo.BUSINESS_UNIT
		);

		UPDATE SN_BOM_UPPER
		SET R_STATUS = 'I'
		WHERE SN_BOM_UPPER_PK IN 
		(
			SELECT sbu1.SN_BOM_UPPER_PK FROM SN_BOM_UPPER sbu1
			LEFT JOIN SN_BOM_UPPER sbu2 
			ON sbu1.WORK_ORDER = sbu2.WORK_ORDER 
			AND sbu1.BUSINESS_UNIT  = sbu2.BUSINESS_UNIT 
			AND sbu1.UL_PART_NUMBER  = sbu2.UL_PART_NUMBER 
			AND sbu1.UL_PART_REV  = sbu2.UL_PART_REV 
			WHERE sbu1.R_STATUS = 'A'
			AND sbu1.ULSN < sbu2.ULSN
			AND sbu2.ULSN IS NOT NULL
			AND sbu1.SN_BOM_UPPER_PK IN 
				(SELECT sbu.SN_BOM_UPPER_PK
				FROM SN_BOM_UPPER sbu 
				WHERE sbu.R_STATUS = 'A' 
				AND sbu.WORK_ORDER NOT IN (
					SELECT DISTINCT ss.SUBST_WORK_ORDER FROM SN_SETUP ss
					WHERE sbu.BUSINESS_UNIT = ss.BUSINESS_UNIT
				))
		);


		UPDATE SN_BOM_UPPER
		SET R_STATUS = 'I'
		WHERE SN_BOM_UPPER_PK IN 
		(
			SELECT DISTINCT sbu1.SN_BOM_UPPER_PK FROM SN_BOM_UPPER sbu1
			LEFT JOIN SN_BOM_UPPER sbu2 
			ON sbu1.WORK_ORDER = sbu2.WORK_ORDER 
			AND sbu1.BUSINESS_UNIT  = sbu2.BUSINESS_UNIT 
			AND sbu1.UL_PART_NUMBER  = sbu2.UL_PART_NUMBER 
			AND sbu1.UL_PART_REV  = sbu2.UL_PART_REV 
			AND sbu1.ULSN = sbu2.ULSN
			AND sbu1.UL_REV  < sbu2.UL_REV
			WHERE sbu1.R_STATUS = 'A'
			AND sbu2.UL_REV IS NOT NULL
			AND sbu1.SN_BOM_UPPER_PK IN 
				(SELECT sbu.SN_BOM_UPPER_PK
				FROM SN_BOM_UPPER sbu 
				WHERE sbu.R_STATUS = 'A' 
				AND sbu.WORK_ORDER NOT IN (
					SELECT DISTINCT ss.SUBST_WORK_ORDER FROM SN_SETUP ss
					WHERE sbu.BUSINESS_UNIT = ss.BUSINESS_UNIT
				))
		);

		  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_END_step(filename);
	  commit;
	  
    END;
  END IF;	 
END;
/

Exit;  