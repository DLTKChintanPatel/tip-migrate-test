DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm230517b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	
	set @ex = dbo.columnExists('RI_RECORD_AUDIT', 'EDIT_REVERSAL_MTSN');
	if @ex < 1
	begin
		ALTER TABLE RI_RECORD_AUDIT ADD EDIT_REVERSAL_MTSN NUMERIC(10, 0);
	end;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go