/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/01/2019
   versions: WEB
      issue: TQ-161
       desc: Add entries in QuickField
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190801a'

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
	if Not exists (select * from Q_TYPE_QUICKFIELD where Q_TYPE = 'TCM' AND Q_FIELD_ID = 758)
	  INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('TCM', 758, 5);
	if Not exists (select * from Q_TYPE_QUICKFIELD where Q_TYPE = 'TCM_VIEW_TRANS' AND Q_FIELD_ID = 777)
	  INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('TCM_VIEW_TRANS', 777, 5);
	UPDATE Q_FIELD SET DISPLAY_KEY = 'INVENTORY_ITEM_NUMBER' WHERE ID = 748;
	UPDATE Q_FIELD SET DISPLAY_KEY = 'INVENTORY_ITEM_NUMBER' WHERE ID = 765;
	UPDATE Q_FIELD SET DISPLAY_KEY = 'INVENTORY_ITEM_NUMBER' WHERE ID = 784;

	if Not exists (select * from Q_FIELD where ID = 845)
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(845, 'PART_NUMBER', 'IM_VIEW_ALLOC_INFO_GROUP', 'text', 'G_ITEM_MASTER.PART_NUMBER');
	if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'IM_VIEW_ALLOC' AND Q_FIELD_ID = 845)
	  INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES('IM_VIEW_ALLOC', 845, 28, 'IM_VIEW_ALLOC_INFO_GROUP');
	if Not exists (select * from Q_TYPE_QUICKFIELD where Q_TYPE = 'IM_VIEW_ALLOC' AND Q_FIELD_ID = 845)
	  INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('IM_VIEW_ALLOC', 845, 5);

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
