/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 01/01/2019
    versions: 10.0.0.09
      issue: TQ-1251
       desc: Adding GT Side report related menu items in  AC_MENU_WEB
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200107b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.09';
if @res = 0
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
	if Not exists (select * from AC_MENU_WEB where MENU_ID = 245)
	 INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC)
	 	VALUES (245,'GT',41,238,'S','','ASSET');
    
	if Not exists (select * from AC_MENU_WEB where MENU_ID = 342)
	 INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC)
	 	VALUES (342,'GT',42,245,'F','frmGtInactiveToolsRpt','INACTIVE_ASSETS');
     
	if Not exists (select * from AC_MENU_WEB where MENU_ID = 241)
	 INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
	 	VALUES(241, 'GT', 43, 245, 'F', 'frmGtOverdueToolsRpt', 'OVERDUE_TOOLS');
    
	if Not exists (select * from AC_MENU_WEB where MENU_ID = 242)
	 INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC)
	 	VALUES (242,'GT',34,239,'F','frmGtCalibHistRpt','CALIBRATION_HISTORY');
    
    if Not exists (select * from AC_MENU_WEB where MENU_ID = 280)	
	 INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC)
	 	VALUES (280,'GT',46,245,'F','frmGtCurrInUseRpt','ASSETS_CURRENTLY_IN_USE');
     
	if Not exists (select * from AC_MENU_WEB where MENU_ID = 459)
	 INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC)
	 	VALUES (459,'GT',44,245,'F','frmReprintRpt','REPRINT_RECEIPTS');
     
	if Not exists (select * from AC_MENU_WEB where MENU_ID = 677) 
	 INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC)
	 	VALUES (677,'GT',36,239,'F','frmGtPmHistRpt','PM History');
    if Not exists (select * from AC_MENU_WEB where MENU_ID = 337)
	 INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC)
		VALUES (337,'GT',45,245,'F','frmGtHistInUseRpt','ASSET_HISTORY');
		
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go