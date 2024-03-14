/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj J Patel
       date: 05/08/2019
   versions: 7.10.9
      issue: 36591
       desc: Need new field to have ability to capture the data at Operation Level or Piece level
 New Fields: DATA_CAPTURE_LEVEL	
*/


DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190510a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
  IF COL_LENGTH('SN_CUSTOM_DATA','SERIAL_NUM') IS NULL
    alter table SN_CUSTOM_DATA add SERIAL_NUM nvarchar(40);
  IF COL_LENGTH('SN_CUSTOM_DATA','SN_TRANS_HIST_SNSN') IS NULL
    alter table SN_CUSTOM_DATA add SN_TRANS_HIST_SNSN numeric(10, 0);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190510a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE SN_CUSTOM_DATA SET SN_TRANS_HIST_SNSN = 0;
  IF COL_LENGTH('SN_CUSTOM_DATA','SN_TRANS_HIST_SNSN') IS NOT NULL
    alter table SN_CUSTOM_DATA alter column SN_TRANS_HIST_SNSN numeric(10, 0) not null;
  if exists (select * from sysindexes where name = 'SN_CUSTOM_DATA001')
    drop index SN_CUSTOM_DATA.SN_CUSTOM_DATA001;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
