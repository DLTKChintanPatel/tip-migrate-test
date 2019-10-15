/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Paul
       date: 08/16/2019
   versions: 7.10
      issue: WEB
       desc: 
*/ 

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190816b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.11';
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
	delete from q_type_fields where q_type = 'RI' and q_field_id < 100000;

	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI',   5, 363, 'RI_INFO_GROUP', 'text');          -- ALTERNATE_REJECTION_DOCUMENT
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI',  10, 364, 'RI_INFO_GROUP', 'tfOnly');        -- APPLIES_TO_FRACAS
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI',  15, 848, 'RI_INFO_GROUP', 'tfOnly');        -- AUTOMATED_RECEIVER
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI',  20, 365, 'RI_INFO_GROUP', 'text');          -- BUYER
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI',  25, 858, 'RI_INFO_GROUP', 'text');          -- CLAUSE_ID
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI',  30, 104, 'RI_INFO_GROUP', 'text');          -- COMMODITY_CODE
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI',  35, 343, 'RI_INFO_GROUP', 'text');          -- CONTRACT
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI',  40, 366, 'RI_INFO_GROUP', 'tfOnly');        -- COTS_ITEM
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI',  45, 853, 'RI_INFO_GROUP', 'text');          -- COUNTRY
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI',  50, 854, 'RI_INFO_GROUP', 'text');          -- COUNTRY_OF_MELT
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI',  55, 844, 'RI_INFO_GROUP', 'text');          -- CURRENT_OPERATION
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI',  60, 869, 'RI_INFO_GROUP', 'text');          -- CURRENT_OPERATION_DESCRIPTION
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI',  65, 344, 'RI_INFO_GROUP', 'text');          -- CUSTOMER
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI',  70, 864, 'RI_INFO_GROUP', 'text');          -- DATE_CODE
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI',  75, 857, 'RI_INFO_GROUP', 'date');          -- DATE_CREATED
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI',  80, 359, 'RI_INFO_GROUP', 'date');          -- DATE_INSPECTION_COMPLETED
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI',  85, 358, 'RI_INFO_GROUP', 'date');          -- DATE_INSP_STARTED
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI',  90, 162, 'RI_INFO_GROUP', 'date');          -- DATE_MRP_NEEDED
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI',  95, 164, 'RI_INFO_GROUP', 'date');          -- DATE_PROMISED
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 100, 367, 'RI_INFO_GROUP', 'date');          -- DATE_RECEIVED
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 105, 163, 'RI_INFO_GROUP', 'date');          -- DATE_SCHEDULED
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 110, 368, 'RI_INFO_GROUP', 'date');          -- DATE_SOURCE_INSERTED
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 115, 370, 'RI_INFO_GROUP', 'text');          -- DESIGN_AUTHORITY
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 120, 345, 'RI_INFO_GROUP', 'text');          -- DRAWING_NUMBER
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 125, 346, 'RI_INFO_GROUP', 'text');          -- DRAWING REVISION
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 130, 371, 'RI_INFO_GROUP', 'text');          -- END_USE_PART_MODEL_NUM
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 135, 372, 'RI_INFO_GROUP', 'text');          -- FACTORY_CODE
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 140, 847, 'RI_INFO_GROUP', 'tfOnly');        -- HAS_INSPECTORS_REMARK_ATTACHMENT
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 145, 373, 'RI_INFO_GROUP', 'trueFalse');     -- HAZMAT_CONTROLLED
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 150, 865, 'RI_INFO_GROUP', 'text');          -- HEAT_CODE
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 155, 856, 'RI_INFO_GROUP', 'text');          -- HOST_ORDER_NUMBER
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 160, 855, 'RI_INFO_GROUP', 'text');          -- HOST_ORGANIZATION
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 165, 347, 'RI_INFO_GROUP', 'text');          -- INSPECTED_BY
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 170, 862, 'RI_INFO_GROUP', 'inspOrigin');    -- INSPECTION_ORIGIN
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 175, 374, 'RI_INFO_GROUP', 'inspPriority');  -- INSPECTION_PRIORITY
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 180, 375, 'RI_INFO_GROUP', 'trueFalse');     -- INSPECTION_REQUIRED
	--insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 185, 868, 'RI_INFO_GROUP', 'inspStatus');    -- INSPECTION_STATUS
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 190, 376, 'RI_INFO_GROUP', 'inspType');      -- INSPECTION_TYPE
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 195, 377, 'RI_INFO_GROUP', 'text');          -- INVENTORY_CODE
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 200, 378, 'RI_INFO_GROUP', 'text');          -- ITEM_CLASS_CODE
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 205, 379, 'RI_INFO_GROUP', 'itemType');      -- ITEM_TYPE
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 210, 850, 'RI_INFO_GROUP', 'text');          -- LOCATION_CODE
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 215, 863, 'RI_INFO_GROUP', 'text');          -- LOT_CODE
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 220, 348, 'RI_INFO_GROUP', 'text');          -- MANUFACTURER
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 225, 867, 'RI_INFO_GROUP', 'text');          -- MANUFACTURER_CAGE_CODE
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 230, 100, 'RI_INFO_GROUP', 'text');          -- MFG_PART_NUMBER
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 235, 861, 'RI_INFO_GROUP', 'text');          -- MANUFACTURER_PROCESS_REF
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 240, 380, 'RI_INFO_GROUP', 'text');          -- MSDS_NUMBER
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 245, 381, 'RI_INFO_GROUP', 'text');          -- NATIONAL_STOCK_NUMBER
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 250, 382, 'RI_INFO_GROUP', 'tfOnly');        -- ON_HOLD
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 255, 103, 'RI_INFO_GROUP', 'text');          -- PART_CRITICALITY
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 260, 369, 'RI_INFO_GROUP', 'text');          -- PART_DESCRIPTION
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 265, 102, 'RI_INFO_GROUP', 'text');          -- PART_FAMILY
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 270, 105, 'RI_INFO_GROUP', 'text');          -- PART_GROUP
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 275,  98, 'RI_INFO_GROUP', 'text');          -- PART_NUMBER
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 280, 350, 'RI_INFO_GROUP', 'text');          -- PART_REVISION
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 285,  93, 'RI_INFO_GROUP', 'number');        -- PO_LINE_NUMBER
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 290,  92, 'RI_INFO_GROUP', 'text');          -- PO_NUMBER
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 295, 383, 'RI_INFO_GROUP', 'text');          -- PRODUCT_GROUP
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 300, 384, 'RI_INFO_GROUP', 'text');          -- PRODUCT_SUB_GROUP
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 305, 851, 'RI_INFO_GROUP', 'text');          -- PROGRAM_CODE
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 310, 351, 'RI_INFO_GROUP', 'text');          -- PROJECT
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 315, 352, 'RI_INFO_GROUP', 'number');        -- QTY_RECEIVED
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 320, 846, 'RI_INFO_GROUP', 'text');          -- RECEIPT_LINE
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 325, 385, 'RI_INFO_GROUP', 'text');          -- RECEIVER_NUMBER
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 330, 849, 'RI_INFO_GROUP', 'tfOnly');        -- REINSPECTION
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 335,  96, 'RI_INFO_GROUP', 'number');        -- RELEASE_NUM
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 340, 353, 'RI_INFO_GROUP', 'text');          -- REVISED_BY
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 345, 355, 'RI_INFO_GROUP', 'text');          -- SALES_ORDER_NUMBER
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 350, 354, 'RI_INFO_GROUP', 'text');          -- SALES_ORDER_LINE_NUMBER
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 355, 356, 'RI_INFO_GROUP', 'number');        -- SEQUENCE_NUMBER
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 360, 391, 'RI_INFO_GROUP', 'text');          -- SERIAL_NUMBER
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 365, 842, 'RI_INFO_GROUP', 'tfOnly');        -- SERIALIZED_RECEIPT
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 370, 106, 'RI_INFO_GROUP', 'text');          -- SITE_CODE
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 375, 357, 'RI_INFO_GROUP', 'text');          -- STARTED_BY
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 380, 843, 'RI_INFO_GROUP', 'number');        -- SOURCE_INSPECTION
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 385, 830, 'RI_INFO_GROUP', 'text');          -- SUB_TIER_SUPPLIER_NAME
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 390, 831, 'RI_INFO_GROUP', 'text');          -- SUB_TIER_SUPPLIER_NUMBER
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 395,  97, 'RI_INFO_GROUP', 'text');          -- SUPPLIER
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 400, 101, 'RI_INFO_GROUP', 'text');          -- SUPPLIER_PART_NUMBER
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 405, 386, 'RI_INFO_GROUP', 'text');          -- SUPPLIER_SERIAL
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 410, 860, 'RI_INFO_GROUP', 'text');          -- SYSTEM_LOT
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 415, 866, 'RI_INFO_GROUP', 'text');          -- TRACE_CODE
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 420, 859, 'RI_INFO_GROUP', 'text');          -- TRACEABLE_MFG
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 425, 852, 'RI_INFO_GROUP', 'text');          -- WAREHOUSE
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 430, 387, 'RI_CRITERIA_GROUP', 'text');      -- CRITERIA_CODE
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 435, 388, 'RI_CRITERIA_GROUP', 'text');      -- CRITERIA_STATUS
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 440, 389, 'RI_CRITERIA_GROUP', 'text');      -- DEFECT_CODE
	insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values('RI', 445, 390, 'RI_CRITERIA_GROUP', 'critType');  -- TYPE_OF_CRIT

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
