/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 11/25/2020
   versions: 10.0.0.15
   issue: TWJ-2126
   desc: UPDATE JOIN_TEXT FOR RI JOIN with G_ITEM_MASTER table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm201125a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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
		
		SELECT @cnt = COUNT(1) FROM Q_JOIN WHERE JOIN_TABLE = 'G_ITEM_MASTER' AND Q_TYPE = 'RI' AND JOIN_LEVEL = 1 AND JOIN_TEXT = 'JOIN G_ITEM_MASTER ON RI_RECORD.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND RI_RECORD.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT';
		if @cnt < 1
		BEGIN
			INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_TEXT, JOIN_LEVEL) VALUES('G_ITEM_MASTER', 'RI', 'JOIN G_ITEM_MASTER gim ON RI_RECORD.PART_NUMBER = gim.PART_NUMBER AND RI_RECORD.BUSINESS_UNIT = gim.BUSINESS_UNIT', 1);
		End;
		ELSE
		BEGIN
			UPDATE Q_JOIN SET JOIN_TEXT = 'JOIN G_ITEM_MASTER gim ON RI_RECORD.PART_NUMBER = gim.PART_NUMBER AND RI_RECORD.BUSINESS_UNIT = gim.BUSINESS_UNIT' 
			WHERE JOIN_TABLE = 'G_ITEM_MASTER' AND Q_TYPE = 'RI' AND JOIN_LEVEL = 1 AND JOIN_TEXT = 'JOIN G_ITEM_MASTER ON RI_RECORD.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND RI_RECORD.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT';
		END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
