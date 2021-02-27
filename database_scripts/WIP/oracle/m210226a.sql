/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: njp
       date: 02/26/2021
   versions: WEB
      issue: TWJ-3881
       desc: Add IP report First Pass Yield
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @cnt int
select @filename = 'm210226a'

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
    
    select @cnt = count(1) from AC_MENU_WEB where MENU_ID = 1095;
    if @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB 
        (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM,             MENU_ITEM_DESC)
         VALUES 
        (1095,    'IP',         10,          1092,          'F',      'frmIpFirstPassYieldRpt', 'First Pass Yield' );
    End;
    

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	execute update_end_step @p_update_filename = @filename;
end
go