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

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220922e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	
	UPDATE
		IM_MATERIAL_ALLOCATION
	SET
		SHELF_LIFE_EXPIRATION_DATE = A.SHELF_LIFE_EXPIRATION_DATE
	FROM
		(
		SELECT ti.SHELF_LIFE_EXPIRATION_DATE,
			ima.BUSINESS_UNIT ,
			ima.SN_LOWER_LEVEL_PK,
			ti.INVENTORY_ITEM_NUMBER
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
		
	) A
	WHERE
		A.BUSINESS_UNIT = IM_MATERIAL_ALLOCATION.BUSINESS_UNIT
		AND A.INVENTORY_ITEM_NUMBER = IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER
		AND A.SN_LOWER_LEVEL_PK = IM_MATERIAL_ALLOCATION.SN_LOWER_LEVEL_PK
		AND IM_MATERIAL_ALLOCATION.SHELF_LIFE_EXPIRATION_DATE IS NULL;
	
	
	UPDATE
		IM_MATERIAL_ALLOCATION
	SET
		SHELF_LIFE_WIP_EXPIRATION_DATE = B.SHELF_LIFE_WIP_EXPIRATION_DATE
	FROM
		(
		SELECT ti.SHELF_LIFE_WIP_EXPIRATION_DATE,
			ima.BUSINESS_UNIT ,
			ima.SN_LOWER_LEVEL_PK,
			ti.INVENTORY_ITEM_NUMBER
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
		
	) B
	WHERE
		B.BUSINESS_UNIT = IM_MATERIAL_ALLOCATION.BUSINESS_UNIT
		AND B.INVENTORY_ITEM_NUMBER = IM_MATERIAL_ALLOCATION.INVENTORY_ITEM_NUMBER
		AND B.SN_LOWER_LEVEL_PK = IM_MATERIAL_ALLOCATION.SN_LOWER_LEVEL_PK
		AND IM_MATERIAL_ALLOCATION.SHELF_LIFE_WIP_EXPIRATION_DATE IS NULL;
		
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go