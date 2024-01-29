/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Badri
       date: 10/04/2019
   versions: 10.0.0.06
      issue: 37985
       desc: Missing Q_JOIN entry
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191004b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
	INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_TEXT, JOIN_LEVEL) VALUES ('RI_PO_LINE_ITEM_CLAUSE', 'RI', 'JOIN RI_PO_LINE_ITEM_CLAUSE ON ( RI_RECORD.BUSINESS_UNIT = RI_PO_LINE_ITEM_CLAUSE.BUSINESS_UNIT AND RI_RECORD.PO_NUMBER = RI_PO_LINE_ITEM_CLAUSE.PO_NUMBER AND RI_RECORD.LINE_NUMBER = RI_PO_LINE_ITEM_CLAUSE.PO_LINE AND RI_PO_LINE_ITEM_CLAUSE.RELEASE_NUM = RI_RECORD.RELEASE_NUM )', 1);

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
