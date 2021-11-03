/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/03/2021
   versions: 10.0.0.16
      issue: TWJ-637
       desc: Adding menu item entries for Consumable Item, Consumable Inventory, Reorder Point, Viewable Consumable Transaction, 
             Consumable Transaction and renaming Asset Status menu item's description.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm211103a'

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

    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = 1150;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1150, 'GT', 101, 261, 'S', '', 'CONSUMABLE_INVENTORY');
    END;

    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = 1151;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1151, 'GT', 102, 1150, 'F', 'frmConsumableItem', 'CONSUMABLE_ITEM');
    END;

    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = 1152;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1152, 'GT', 103, 1150, 'F', 'frmConsumableInventory', 'CONSUMABLE_INVENTORY');
    END;

    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = 1154;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1154, 'GT', 104, 1150, 'F', 'frmViewConsumableTransactions', 'VIEW_CONSUMABLE_TRANSACTIONS');
    END;

    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = 1155;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1155, 'GT', 105, 231, 'F', 'frmConsumableTransaction', 'CONSUMABLE_TRANSACTION');
    END;

    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = 1156;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1156, 'GT', 106, 238, 'S', '', 'CONSUMABLE_INVENTORY');
    END;

    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = 1157;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC) VALUES (1157, 'GT', 107, 1156, 'F', 'frmReorderPoint', 'REORDER_POINT');
    END;

    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = 266;
    if @cnt >= 1
    BEGIN
        UPDATE AC_MENU_WEB SET MENU_ITEM_DESC = 'TOOLCONSUMABLE_STATUS' WHERE MENU_ID = 266;
    END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
