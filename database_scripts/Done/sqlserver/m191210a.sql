/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj J Patel
       date: 12/10/2019
   versions: 10.0.0.08
      issue: 38789
       desc: Need ability to capture data per serial
 New Fields: SN_TRANS_HIST_SNSN	, SERIAL_NUM
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm191210a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.08';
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
	set @ex = dbo.columnExists('SN_CUST_DATA_CALC_HIST', 'SN_TRANS_HIST_SNSN');
	if @ex < 1
	begin
		ALTER TABLE SN_CUST_DATA_CALC_HIST ADD SN_TRANS_HIST_SNSN numeric(10, 0);	
	end;
	set @ex = dbo.columnExists('SN_CUST_DATA_CALC_HIST', 'SERIAL_NUM');
	if @ex < 1
	begin
		ALTER TABLE SN_CUST_DATA_CALC_HIST ADD SERIAL_NUM NVARCHAR(40);	
	end;
	
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191210a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.08';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	
	UPDATE SN_CUST_DATA_CALC_HIST SET SN_TRANS_HIST_SNSN = 0;
	ALTER TABLE SN_CUST_DATA_CALC_HIST ALTER COLUMN SN_TRANS_HIST_SNSN numeric(10, 0) not null;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
