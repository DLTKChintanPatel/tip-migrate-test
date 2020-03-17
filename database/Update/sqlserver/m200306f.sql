/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 03/06/2019
   versions: WEB
      issue: TQ-1936
       desc: Add BATCH_NUMBER field in SN_TRANS_HIST, SN_CUSTOM_DATA, SN_CUST_DATA_CALC_HIST and SN_TRANS_HIST_AUDIT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200306f'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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

	set @ex = dbo.columnExists('SN_TRANS_HIST', 'BATCH_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE SN_TRANS_HIST ADD BATCH_NUMBER nvarchar(3);
	end;

	set @ex = dbo.columnExists('SN_CUSTOM_DATA', 'BATCH_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE SN_CUSTOM_DATA ADD BATCH_NUMBER nvarchar(3);
	end;

	set @ex = dbo.columnExists('SN_CUST_DATA_CALC_HIST', 'BATCH_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE SN_CUST_DATA_CALC_HIST ADD BATCH_NUMBER nvarchar(3);
	end;

	set @ex = dbo.columnExists('SN_TRANS_HIST_AUDIT', 'BATCH_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE SN_TRANS_HIST_AUDIT ADD BATCH_NUMBER nvarchar(3);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go