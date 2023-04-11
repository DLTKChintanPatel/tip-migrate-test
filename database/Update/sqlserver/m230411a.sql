DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm230411a'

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
	
	set @ex = dbo.columnExists('IP_TYPE', 'PROMPT_USER_FOR_COMMENT_INPUT_WHEN_REVERSING');
	if @ex < 1
	begin
		ALTER TABLE IP_TYPE ADD PROMPT_USER_FOR_COMMENT_INPUT_WHEN_REVERSING NVARCHAR(1);
	end;

    set @ex = dbo.columnExists('IP_TYPE', 'FORCE_REVERSAL_COMMENT');
	if @ex < 1
	begin
		ALTER TABLE IP_TYPE ADD FORCE_REVERSAL_COMMENT NVARCHAR(1);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go