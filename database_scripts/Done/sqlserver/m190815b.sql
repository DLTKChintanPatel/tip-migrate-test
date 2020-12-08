/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Travis
       date: 08/15/2019
   versions: 7.10
      issue: 
       desc: Add new columns in SN_TRANS tables.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190815b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
	set @ex = dbo.columnExists('SN_TRANS_CURR', 'SUPERVISOR');
	if @ex < 1
	begin
		ALTER TABLE SN_TRANS_CURR ADD SUPERVISOR NVARCHAR(8);	
	end;
	
	set @ex = dbo.columnExists('SN_TRANS_CURR', 'COMMENTS_MTSN');
	if @ex < 1
	begin
		ALTER TABLE SN_TRANS_CURR ADD COMMENTS_MTSN NUMERIC(10, 0);	
	end;
	
	set @ex = dbo.columnExists('SN_TRANS_CURR', 'ATTACHMENT_GRP');
	if @ex < 1
	begin
		ALTER TABLE SN_TRANS_CURR ADD ATTACHMENT_GRP NUMERIC(10, 0);	
	end;
	
	set @ex = dbo.columnExists('SN_TRANS_CURR_AUDIT', 'SUPERVISOR');
	if @ex < 1
	begin
		ALTER TABLE SN_TRANS_CURR_AUDIT ADD SUPERVISOR NVARCHAR(8);	
	end;
	
	set @ex = dbo.columnExists('SN_TRANS_CURR_AUDIT', 'COMMENTS_MTSN');
	if @ex < 1
	begin
		ALTER TABLE SN_TRANS_CURR_AUDIT ADD COMMENTS_MTSN NUMERIC(10, 0);	
	end;
	
	set @ex = dbo.columnExists('SN_TRANS_CURR_AUDIT', 'ATTACHMENT_GRP');
	if @ex < 1
	begin
		ALTER TABLE SN_TRANS_CURR_AUDIT ADD ATTACHMENT_GRP NUMERIC(10, 0);	
	end;
	
	set @ex = dbo.columnExists('SN_TRANS_HIST', 'SUPERVISOR');
	if @ex < 1
	begin
		ALTER TABLE SN_TRANS_HIST ADD SUPERVISOR NVARCHAR(8);	
	end;
	
	set @ex = dbo.columnExists('SN_TRANS_HIST', 'COMMENTS_MTSN');
	if @ex < 1
	begin
		ALTER TABLE SN_TRANS_HIST ADD COMMENTS_MTSN NUMERIC(10, 0);	
	end;
	
	set @ex = dbo.columnExists('SN_TRANS_HIST_AUDIT', 'SUPERVISOR');
	if @ex < 1
	begin
		ALTER TABLE SN_TRANS_HIST_AUDIT ADD SUPERVISOR NVARCHAR(8);	
	end;
	
	set @ex = dbo.columnExists('SN_TRANS_HIST_AUDIT', 'COMMENTS_MTSN');
	if @ex < 1
	begin
		ALTER TABLE SN_TRANS_HIST_AUDIT ADD COMMENTS_MTSN NUMERIC(10, 0);	
	end;
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go