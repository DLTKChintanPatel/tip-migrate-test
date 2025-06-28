DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191022k'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.07';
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
	if Not exists (select * from AC_MENU_WEB where MENU_ID = 122)
	 INSERT INTO AC_MENU_WEB (MENU_ID,MODULE_TYPE,MODULE_SEQ,PARENT_MENU_ID,MENU_TYPE,MENU_ITEM,MENU_ITEM_DESC) VALUES (122, 'NC', 13, 119, 'F', 'frmNcHistoryRpt', 'NC History');	
	
	execute update_end_step @p_update_filename = @filename;
end
go
