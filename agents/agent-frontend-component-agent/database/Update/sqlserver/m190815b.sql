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
  IF COL_LENGTH('SN_TRANS_CURR','SUPERVISOR') IS NULL
    ALTER TABLE SN_TRANS_CURR ADD SUPERVISOR NVARCHAR(8);
	
  IF COL_LENGTH('SN_TRANS_CURR','COMMENTS_MTSN') IS NULL
    ALTER TABLE SN_TRANS_CURR ADD COMMENTS_MTSN NUMERIC(10, 0);
	
  IF COL_LENGTH('SN_TRANS_CURR','ATTACHMENT_GRP') IS NULL
    ALTER TABLE SN_TRANS_CURR ADD ATTACHMENT_GRP NUMERIC(10, 0);
	
  IF COL_LENGTH('SN_TRANS_CURR_AUDIT','SUPERVISOR') IS NULL
    ALTER TABLE SN_TRANS_CURR_AUDIT ADD SUPERVISOR NVARCHAR(8);
	
  IF COL_LENGTH('SN_TRANS_CURR_AUDIT','COMMENTS_MTSN') IS NULL
    ALTER TABLE SN_TRANS_CURR_AUDIT ADD COMMENTS_MTSN NUMERIC(10, 0);
	
  IF COL_LENGTH('SN_TRANS_CURR_AUDIT','ATTACHMENT_GRP') IS NULL
    ALTER TABLE SN_TRANS_CURR_AUDIT ADD ATTACHMENT_GRP NUMERIC(10, 0);
	
  IF COL_LENGTH('SN_TRANS_HIST','SUPERVISOR') IS NULL
    ALTER TABLE SN_TRANS_HIST ADD SUPERVISOR NVARCHAR(8);
	
  IF COL_LENGTH('SN_TRANS_HIST','COMMENTS_MTSN') IS NULL
    ALTER TABLE SN_TRANS_HIST ADD COMMENTS_MTSN NUMERIC(10, 0);
	
  IF COL_LENGTH('SN_TRANS_HIST_AUDIT','SUPERVISOR') IS NULL
    ALTER TABLE SN_TRANS_HIST_AUDIT ADD SUPERVISOR NVARCHAR(8);
	
  IF COL_LENGTH('SN_TRANS_HIST_AUDIT','COMMENTS_MTSN') IS NULL
    ALTER TABLE SN_TRANS_HIST_AUDIT ADD COMMENTS_MTSN NUMERIC(10, 0);
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go