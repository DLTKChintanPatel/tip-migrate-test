DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191018a'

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
	DELETE FROM TCM_INVENTORY_REQUALIFICATION;
	
  IF COL_LENGTH('TCM_INVENTORY_REQUALIFICATION','INVENTORY_ITEM_NUMBER') IS NOT NULL
    ALTER TABLE TCM_INVENTORY_REQUALIFICATION DROP COLUMN INVENTORY_ITEM_NUMBER;
	
  IF COL_LENGTH('TCM_INVENTORY_REQUALIFICATION','TCM_INVENTORY_PK') IS NULL
    ALTER TABLE TCM_INVENTORY_REQUALIFICATION ADD TCM_INVENTORY_PK numeric(10, 0) NOT NULL;
	
	execute update_end_step @p_update_filename = @filename;
end
go
