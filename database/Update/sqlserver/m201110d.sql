/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K
       date: 10/11/2020
   versions: WEB
      issue: TWJ-1010
       desc: Add Reports menu for IP, add Reports menu items for IP and RI
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @cnt int
select @filename = 'm201110d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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

    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = 1092;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB 
        (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
         VALUES 
        (1092,    'IP',         8,          0,             'M',        '',       'Reports' );
    End;
    
    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = 1093;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB 
        (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM,             MENU_ITEM_DESC)
         VALUES 
        (1093,    'IP',         9,          1092,          'F',      'frmIpFirstArticleRpt', 'First Article Inspection' );
    End;
    
    
    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = 1094;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB 
        (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM,              MENU_ITEM_DESC)
         VALUES 
        (1094,    'RI',         11,          36,           'F',      'frmRiFirstArticleRpt', 'First Article Inspection' );
    End;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	execute update_end_step @p_update_filename = @filename;
end
go