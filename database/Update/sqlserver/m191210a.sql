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
  IF COL_LENGTH('SN_CUST_DATA_CALC_HIST','SN_TRANS_HIST_SNSN') IS NULL
    ALTER TABLE SN_CUST_DATA_CALC_HIST ADD SN_TRANS_HIST_SNSN numeric(10, 0);
  IF COL_LENGTH('SN_CUST_DATA_CALC_HIST','SERIAL_NUM') IS NULL
    ALTER TABLE SN_CUST_DATA_CALC_HIST ADD SERIAL_NUM NVARCHAR(40);
	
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

  IF COL_LENGTH('SN_CUST_DATA_CALC_HIST','SN_TRANS_HIST_SNSN') IS NOT NULL
    ALTER TABLE SN_CUST_DATA_CALC_HIST ALTER COLUMN SN_TRANS_HIST_SNSN numeric(10, 0) not null;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
