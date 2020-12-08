DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm191017a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
	set @ex = dbo.columnExists('RI_TRANSACT_HIST', 'INVENTORY_ITEM_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE RI_TRANSACT_HIST ADD INVENTORY_ITEM_NUMBER NVARCHAR(60);	
	end;
	
	execute update_end_step @p_update_filename = @filename;
end
go

