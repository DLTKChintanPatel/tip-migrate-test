DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm230522a'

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
	
	set @ex = dbo.columnExists('RI_SETUP', 'PROMPT_USER_FOR_COM_INP_REV');
	if @ex < 1
	begin
		ALTER TABLE RI_SETUP ADD PROMPT_USER_FOR_COM_INP_REV NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

    set @ex = dbo.columnExists('RI_SETUP', 'FORCE_REVERSAL_COMMENT');
	if @ex < 1
	begin
		ALTER TABLE RI_SETUP ADD FORCE_REVERSAL_COMMENT NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

	set @ex = dbo.columnExists('RI_RECORD_AUDIT', 'EDIT_REVERSAL_MTSN');
	if @ex < 1
	begin
		ALTER TABLE RI_RECORD_AUDIT ADD EDIT_REVERSAL_MTSN NUMERIC(10, 0);
	end;

	set @ex = dbo.columnExists('RI_RECORD', 'EDIT_REVERSAL_MTSN');
	if @ex < 1
	begin
		ALTER TABLE RI_RECORD ADD EDIT_REVERSAL_MTSN NUMERIC(10, 0);
	end;

	set @ex = dbo.columnExists('IP_TYPE_EXT', 'PROMPT_USER_FOR_COM_INP_REV');
	if @ex < 1
	begin
		ALTER TABLE IP_TYPE_EXT ADD PROMPT_USER_FOR_COM_INP_REV NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

    set @ex = dbo.columnExists('IP_TYPE_EXT', 'FORCE_REVERSAL_COMMENT');
	if @ex < 1
	begin
		ALTER TABLE IP_TYPE_EXT ADD FORCE_REVERSAL_COMMENT NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

	set @ex = dbo.columnExists('IP_RECORD_AUDIT', 'EDIT_REVERSAL_MTSN');
	if @ex < 1
	begin
		ALTER TABLE IP_RECORD_AUDIT ADD EDIT_REVERSAL_MTSN NUMERIC(10, 0);
	end;

	set @ex = dbo.columnExists('IP_RECORD', 'EDIT_REVERSAL_MTSN');
	if @ex < 1
	begin
		ALTER TABLE IP_RECORD ADD EDIT_REVERSAL_MTSN NUMERIC(10, 0);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go