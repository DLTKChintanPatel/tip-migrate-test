/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/11/2021
   versions: 10.0.0.17
      issue: TWJ-8727
       desc: Update database field for standard asset number in GT Master Query Builder. 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm221110a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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

    SET @cnt = dbo.columnExists('Q_FIELD', 'DB_FIELD');
	IF @cnt > 0
	BEGIN
       UPDATE Q_FIELD SET DB_FIELD = 'GT_STD_USED.STD_TOOL_NUM' WHERE ID = 970;
	END;
	
	SELECT @cnt = COUNT(1) FROM Q_JOIN WHERE JOIN_TABLE = 'GT_STD_USED' AND Q_TYPE = 'GT_MS' AND JOIN_LEVEL = 1;
    IF @cnt < 1
    BEGIN
        INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) VALUES ('GT_STD_USED', 'GT_MS', 1, 'JOIN GT_STD_USED ON GT_MASTER.TOOL_NUM = GT_STD_USED.TOOL_NUM AND GT_STD_USED.BUSINESS_UNIT IN ( :buList )');
	End;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go