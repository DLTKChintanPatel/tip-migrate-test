/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Add columns in TCM_INVENTORY table
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190529c'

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
	IF COL_LENGTH('TCM_INVENTORY','WORK_ORDER') IS NULL ALTER TABLE TCM_INVENTORY ADD WORK_ORDER nvarchar(50);
	IF COL_LENGTH('TCM_INVENTORY','DATE_CONTAINER_OPENED') IS NULL ALTER TABLE TCM_INVENTORY ADD DATE_CONTAINER_OPENED datetime;
	IF COL_LENGTH('TCM_INVENTORY','CONTAINER_OPENED') IS NULL ALTER TABLE TCM_INVENTORY ADD CONTAINER_OPENED nvarchar(1) NOT NULL DEFAULT 'F';
	IF COL_LENGTH('TCM_INVENTORY_HIST','WORK_ORDER') IS NULL ALTER TABLE TCM_INVENTORY_HIST ADD WORK_ORDER nvarchar(50);
	IF COL_LENGTH('TCM_INVENTORY_HIST','DATE_CONTAINER_OPENED') IS NULL ALTER TABLE TCM_INVENTORY_HIST ADD DATE_CONTAINER_OPENED datetime;
	IF COL_LENGTH('TCM_INVENTORY_HIST','CONTAINER_OPENED') IS NULL ALTER TABLE TCM_INVENTORY_HIST ADD CONTAINER_OPENED nvarchar(1) NOT NULL DEFAULT 'F';
	  
	if Not exists (select * from Q_FIELD where ID = 817)
	 INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(817, 'WORK_ORDER', 'TCM_INFO_GROUP', 'text', 'TCM_INVENTORY.WORK_ORDER');
	if Not exists (select * from Q_FIELD where ID = 818)
	 INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(818, 'PROJECT', 'TCM_INFO_GROUP', 'text', 'G_WORK_ORDERS.PROJECT');
	if Not exists (select * from Q_FIELD where ID = 819)
	 INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(819, 'CUSTOMER', 'TCM_INFO_GROUP', 'text', 'G_WORK_ORDERS.CUSTOMER_ID');
	if Not exists (select * from Q_FIELD where ID = 820)
	 INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(820, 'DATE_CONTAINER_OPENED', 'TCM_INFO_GROUP', 'date', 'TCM_INVENTORY.DATE_CONTAINER_OPENED');
	if Not exists (select * from Q_FIELD where ID = 821)
	 INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(821, 'SDS_NUMBER', 'TCM_INFO_GROUP', 'text', 'G_ITEM_MASTER.MSDS_NUMBER');

	if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'TCM' AND Q_FIELD_ID =  817)
	 INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('TCM', 817, 18, 'TCM_INFO_GROUP', NULL, NULL, NULL);
	if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'TCM' AND Q_FIELD_ID =  818)
	 INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('TCM', 818, 19, 'TCM_INFO_GROUP', NULL, NULL, NULL);
	if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'TCM' AND Q_FIELD_ID =  819)
	 INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('TCM', 819, 20, 'TCM_INFO_GROUP', NULL, NULL, NULL);
	if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'TCM' AND Q_FIELD_ID =  820)
	 INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('TCM', 820, 21, 'TCM_INFO_GROUP', NULL, NULL, NULL);
	if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'TCM' AND Q_FIELD_ID =  821)
	 INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('TCM', 821, 22, 'TCM_INFO_GROUP', NULL, NULL, NULL);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
