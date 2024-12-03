/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 11/19/2024
   versions: 10.19
   issue:2070476
   desc: Add column NEXT_WORK_CENTER to SN_TRANS_CURR, SN_TRANS_HIST table.       
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm241119a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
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

    --SN_TRANS_CURR--
	set @ex = dbo.columnExists('SN_TRANS_CURR', 'NEXT_WORK_CENTER');
	if @ex < 1
	begin
	  ALTER TABLE SN_TRANS_CURR ADD NEXT_WORK_CENTER nvarchar(30);
	end;

	set @ex = dbo.columnExists('SN_TRANS_CURR_AUDIT', 'NEXT_WORK_CENTER');
	if @ex < 1
	begin
	  ALTER TABLE SN_TRANS_CURR_AUDIT ADD NEXT_WORK_CENTER nvarchar(30);
	end;

    --SN_TRANS_HIST--
    set @ex = dbo.columnExists('SN_TRANS_HIST', 'NEXT_WORK_CENTER');
	if @ex < 1
	begin
	  ALTER TABLE SN_TRANS_HIST ADD NEXT_WORK_CENTER nvarchar(30);
	end;

    set @ex = dbo.columnExists('SN_TRANS_HIST_AUDIT', 'NEXT_WORK_CENTER');
	if @ex < 1
	begin
	  ALTER TABLE SN_TRANS_HIST_AUDIT ADD NEXT_WORK_CENTER nvarchar(30);
	end;
	
	BEGIN
        UPDATE Q_FIELD SET DB_FIELD='SN_TRANS_CURR.NEXT_WORK_CENTER' WHERE ID=1396;
     END


    DELETE FROM Q_JOIN WHERE JOIN_TABLE = 'gwopnwc' AND Q_TYPE = 'SFE_WO';
   
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
