DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191022b'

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
	IF OBJECT_ID (N'RI_RECORD_EXT', N'U') IS NOT NULL DROP TABLE RI_RECORD_EXT;
	execute update_end_step @p_update_filename = @filename;
end
go




