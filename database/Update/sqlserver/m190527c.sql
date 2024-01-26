/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/27/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: Add additional items for Query Builder
*/
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190527c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
	UPDATE Q_FIELD SET DISPLAY_KEY = 'INVENTORY_PART_NUMBER' WHERE GROUPING_KEY = 'IM_VIEW_ALLOC_INFO_GROUP' AND DISPLAY_KEY = 'PART_NUMBER' AND ID = 790;
				
	UPDATE Q_FIELD SET DISPLAY_KEY = 'WORK_ORDER_PART_NUMBER', DB_FIELD = 'G_WORK_ORDERS.PART_NUMBER' WHERE GROUPING_KEY = 'IM_VIEW_ALLOC_INFO_GROUP' AND DISPLAY_KEY = 'PART_NUMBER' AND ID = 798;
							
	if Not exists (select * from Q_FIELD where ID = 808)
	 INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES (808, 'DATE_CURED', 'IM_VIEW_ALLOC_INFO_GROUP', 'date', 'IM_MATERIAL_ALLOCATION.DATE_CURED');
    if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'IM_VIEW_ALLOC' AND Q_FIELD_ID =  808)
     INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES ('IM_VIEW_ALLOC', 808, 21, 'IM_VIEW_ALLOC_INFO_GROUP');

	if Not exists (select * from Q_FIELD where ID = 809)
	 INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES (809, 'CURE_LOGIN_ID', 'IM_VIEW_ALLOC_INFO_GROUP', 'text', 'IM_MATERIAL_ALLOCATION.CURE_LOGIN_ID');
    if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'IM_VIEW_ALLOC' AND Q_FIELD_ID =  809)
     INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES ('IM_VIEW_ALLOC', 809, 22, 'IM_VIEW_ALLOC_INFO_GROUP');

	if Not exists (select * from Q_FIELD where ID = 810)
	 INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES (810, 'OVEN_AUTOCLAVE', 'IM_VIEW_ALLOC_INFO_GROUP', 'text', 'IM_MATERIAL_ALLOCATION.OVEN_AUTOCLAVE');
    if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'IM_VIEW_ALLOC' AND Q_FIELD_ID =  810)
     INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES ('IM_VIEW_ALLOC', 810, 23, 'IM_VIEW_ALLOC_INFO_GROUP');
				  
	if Not exists (select * from Q_FIELD where ID = 811)
	 INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES (811, 'LOCATION_CODE', 'IM_VIEW_ALLOC_INFO_GROUP', 'text', 'TCM_TRANSACTION.LOCATION_CODE');
    if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'IM_VIEW_ALLOC' AND Q_FIELD_ID =  811)
     INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES ('IM_VIEW_ALLOC', 811, 24, 'IM_VIEW_ALLOC_INFO_GROUP');
				  
	if Not exists (select * from Q_FIELD where ID = 812)
	 INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES (812, 'DATE_OF_TRANSACTION', 'IM_VIEW_ALLOC_INFO_GROUP', 'date', 'TCM_TRANSACTION.DATE_REVISED');
    if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'IM_VIEW_ALLOC' AND Q_FIELD_ID =  812)
     INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES ('IM_VIEW_ALLOC', 812, 25, 'IM_VIEW_ALLOC_INFO_GROUP');
				  
	if Not exists (select * from Q_FIELD where ID = 813)
	 INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES (813, 'TRANSACTED_BY', 'IM_VIEW_ALLOC_INFO_GROUP', 'text', 'TCM_TRANSACTION.REVISED_BY');
    if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'IM_VIEW_ALLOC' AND Q_FIELD_ID =  813)
     INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES ('IM_VIEW_ALLOC', 813, 26, 'IM_VIEW_ALLOC_INFO_GROUP');
				  
	if Not exists (select * from Q_FIELD where ID = 814)
	 INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES (814, 'ROOM_TEMP_EXPIRATION', 'IM_VIEW_ALLOC_INFO_GROUP', 'date', 'TCM_TRANSACTION.ROOM_TEMP_EXPIRATION');
    if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'IM_VIEW_ALLOC' AND Q_FIELD_ID =  814)
     INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES ('IM_VIEW_ALLOC', 814, 27, 'IM_VIEW_ALLOC_INFO_GROUP');

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go