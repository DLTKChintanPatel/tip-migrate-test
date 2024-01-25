/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/24/2021
   versions: 10.0.0.16
      issue: TWJ-4547
       desc: Add New Coditional Format Fields for Inventory Master, View Allocaiton and View Transaction
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210924a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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

    select @cnt = count(1) from CONDITIONAL_FIELD where id = 'partNumber' and MODULE_TYPE = 'TCM_INVENTORY_MASTER';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('partNumber', 'TCM_INVENTORY_MASTER', 'PART_NUMBER', 1, 'text' );
		End;

    select @cnt = count(1) from CONDITIONAL_FIELD where id = 'shelfLifeExpirationDate' and MODULE_TYPE = 'TCM_INVENTORY_MASTER';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('shelfLifeExpirationDate', 'TCM_INVENTORY_MASTER', 'SHELF_LIFE_EXPIRATION_DATE', 2, 'tcmDate' );
		End;

    select @cnt = count(1) from CONDITIONAL_FIELD where id = 'partNumber' and MODULE_TYPE = 'TCM_VIEW_TRANSACTION';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('partNumber', 'TCM_VIEW_TRANSACTION', 'PART_NUMBER', 1, 'text' );
		End;

    select @cnt = count(1) from CONDITIONAL_FIELD where id = 'shelfLifeExpirationDate' and MODULE_TYPE = 'TCM_VIEW_TRANSACTION';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('shelfLifeExpirationDate', 'TCM_VIEW_TRANSACTION', 'SHELF_LIFE_EXPIRATION_DATE', 2, 'tcmDate' );
		End;

    select @cnt = count(1) from CONDITIONAL_FIELD where id = 'roomTemperatureExpirationDate' and MODULE_TYPE = 'TCM_VIEW_TRANSACTION';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('roomTemperatureExpirationDate', 'TCM_VIEW_TRANSACTION', 'ROOM_TEMP_EXPIRATION', 3, 'tcmDate' );
		End;

    select @cnt = count(1) from CONDITIONAL_FIELD where id = 'partNumber' and MODULE_TYPE = 'TCM_VIEW_ALLOCATION';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('partNumber', 'TCM_VIEW_ALLOCATION', 'PART_NUMBER', 1, 'text' );
		End;

    select @cnt = count(1) from CONDITIONAL_FIELD where id = 'shelfLifeExpirationDate' and MODULE_TYPE = 'TCM_VIEW_ALLOCATION';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('shelfLifeExpirationDate', 'TCM_VIEW_ALLOCATION', 'SHELF_LIFE_EXPIRATION_DATE', 2, 'tcmDate' );
		End;

    select @cnt = count(1) from CONDITIONAL_FIELD where id = 'roomTemperatureExpirationDate' and MODULE_TYPE = 'TCM_VIEW_ALLOCATION';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('roomTemperatureExpirationDate', 'TCM_VIEW_ALLOCATION', 'ROOM_TEMP_EXPIRATION', 3, 'tcmDate' );
		End;

    select @cnt = count(1) from CONDITIONAL_FIELD where id = 'coolerExpirationDate' and MODULE_TYPE = 'TCM_VIEW_ALLOCATION';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('coolerExpirationDate', 'TCM_VIEW_ALLOCATION', 'COOLER_EXPIRATION_DATE', 4, 'tcmDate' );
		End;

    select @cnt = count(1) from CONDITIONAL_FIELD where id = 'remainingCoolerMinutes' and MODULE_TYPE = 'TCM_VIEW_ALLOCATION';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('remainingCoolerMinutes', 'TCM_VIEW_ALLOCATION', 'REMAINING_COOLER_MINUTES', 5, 'numeric' );
		End;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go