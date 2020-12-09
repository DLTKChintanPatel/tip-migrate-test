/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Travis
       date: 08/16/2019
   versions: 7.10
      issue: 36879
       desc: Add comments mtsn and attachment group fields to SR Qualitative Analysis records.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190820b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.11';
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
	set @ex = dbo.columnExists('SR_QIC_RANKS', 'COMMENTS_MTSN');
	if @ex < 1
	begin
		ALTER TABLE SR_QIC_RANKS ADD COMMENTS_MTSN NUMERIC(10, 0);	
	end;
	
	set @ex = dbo.columnExists('SR_QIC_RANKS', 'ATTACHMENT_GRP');
	if @ex < 1
	begin
		ALTER TABLE SR_QIC_RANKS ADD ATTACHMENT_GRP NUMERIC(10, 0);	
	end;
	
	

end
go
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190820b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.11';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	
	UPDATE SR_QIC_RANKS SET ATTACHMENT_GRP = 0;
	ALTER TABLE SR_QIC_RANKS ALTER COLUMN ATTACHMENT_GRP NUMERIC(10, 0) NOT NULL;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go