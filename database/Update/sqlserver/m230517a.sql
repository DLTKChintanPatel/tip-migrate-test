DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm230517a'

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
	
	set @ex = dbo.columnExists('RI_SETUP', 'PROMPT_USER_FOR_COMMENT_INPUT_WHEN_REVERSING');
	if @ex < 1
	begin
		ALTER TABLE RI_SETUP ADD PROMPT_USER_FOR_COMMENT_INPUT_WHEN_REVERSING NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

    set @ex = dbo.columnExists('RI_SETUP', 'FORCE_REVERSAL_COMMENT');
	if @ex < 1
	begin
		ALTER TABLE RI_SETUP ADD FORCE_REVERSAL_COMMENT NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go