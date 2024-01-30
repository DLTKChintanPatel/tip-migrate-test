/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 09/22/2022
   versions: 10.0.0.17
      issue: TWJ-6083
       desc: Update SHELF_LIFE_EXPIRATION_DATE, SHELF_LIFE_WIP_EXPIRATION_DATE column of IM_MATERIAL_ALLOCATION table by TCM_INVENTORY's 
			 SHELF_LIFE_EXPIRATION_DATE, SHELF_LIFE_WIP_EXPIRATION_DATE column
			
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o220922e';
  res := update_begin_step(filename, '10.0.0.17');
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
	  
    Execute Immediate 'UPDATE
		IM_MATERIAL_ALLOCATION
	SET 
		SHELF_LIFE_EXPIRATION_DATE 
		
	= (
		SELECT
			ti.SHELF_LIFE_EXPIRATION_DATE
		FROM
			IM_MATERIAL_ALLOCATION ima
		JOIN SN_LOWER_LEVEL sll ON
			ima.SN_LOWER_LEVEL_PK = sll.SN_LOWER_LEVEL_PK
		JOIN TCM_INVENTORY ti ON
			ti.PART_NUMBER = sll.LL_PART_NUMBER
			AND ti.INVENTORY_ITEM_NUMBER = ima.INVENTORY_ITEM_NUMBER
			AND (
			ti.BUSINESS_UNIT = ima.BUSINESS_UNIT
				OR
			ti.BUSINESS_UNIT = (
				SELECT
					PARENT_BU
				FROM
					G_BUSINESS_UNIT
				WHERE
					BUSINESS_UNIT = ima.BUSINESS_UNIT)
			 )
		WHERE
			ti.BUSINESS_UNIT = IM_MATERIAL_ALLOCATION.BUSINESS_UNIT
			AND ti.INVENTORY_ITEM_NUMBER = IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER
			AND ima.SN_LOWER_LEVEL_PK = IM_MATERIAL_ALLOCATION.SN_LOWER_LEVEL_PK
	)
	WHERE
		IM_MATERIAL_ALLOCATION.SHELF_LIFE_EXPIRATION_DATE IS NULL';
		
	
	
	
	Execute Immediate 'UPDATE
			IM_MATERIAL_ALLOCATION
		SET 
			SHELF_LIFE_WIP_EXPIRATION_DATE 
			
		= (
			SELECT
				ti.SHELF_LIFE_WIP_EXPIRATION_DATE
			FROM
				IM_MATERIAL_ALLOCATION ima
			JOIN SN_LOWER_LEVEL sll ON
				ima.SN_LOWER_LEVEL_PK = sll.SN_LOWER_LEVEL_PK
			JOIN TCM_INVENTORY ti ON
				ti.PART_NUMBER = sll.LL_PART_NUMBER
				AND ti.INVENTORY_ITEM_NUMBER = ima.INVENTORY_ITEM_NUMBER
				AND (
				ti.BUSINESS_UNIT = ima.BUSINESS_UNIT
					OR
				ti.BUSINESS_UNIT = (
					SELECT
						PARENT_BU
					FROM
						G_BUSINESS_UNIT
					WHERE
						BUSINESS_UNIT = ima.BUSINESS_UNIT)
				 )
			WHERE
				ti.BUSINESS_UNIT = IM_MATERIAL_ALLOCATION.BUSINESS_UNIT
				AND ti.INVENTORY_ITEM_NUMBER = IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER
				AND ima.SN_LOWER_LEVEL_PK = IM_MATERIAL_ALLOCATION.SN_LOWER_LEVEL_PK
		)
		WHERE
			IM_MATERIAL_ALLOCATION.SHELF_LIFE_WIP_EXPIRATION_DATE IS NULL';
			
			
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