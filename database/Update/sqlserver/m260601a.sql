/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: asikgazi
       date: 06/01/2026
   versions: 10.20.0
      issue: 2649943
       desc: Reclassify numeric SFE Work Order query-builder fields (Work Order Offset,
             Work Order Priority) from the 'text' op group to the 'number' op group so the
             Equals / relational operators compare numerically and work on both Oracle and
             SQL Server. Host Order Work Priority is normalized to 'number' defensively.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm260601a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20.0';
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

	-- 181 = Work Order Priority (G_WORK_ORDERS.WO_PRIORITY, NUMERIC(10,0))
	-- 182 = Work Order Offset   (G_WORK_ORDERS.WO_OFFSET,   NUMERIC(10,4))
	-- 952 = Host Order Work Priority (G_WORK_ORDERS.HOST_WORK_ORDER_PRIORITY, NUMERIC(10,0))
	UPDATE Q_FIELD
	   SET Q_OP_GROUP_NAME = 'number'
	 WHERE ID IN (181, 182, 952)
	   AND Q_OP_GROUP_NAME <> 'number';

	UPDATE Q_TYPE_FIELDS
	   SET Q_OP_GROUP_NAME = 'number'
	 WHERE Q_FIELD_ID IN (181, 182, 952)
	   AND Q_OP_GROUP_NAME <> 'number';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
