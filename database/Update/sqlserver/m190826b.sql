/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/26/2019
   versions: 
      issue: 
       desc: Added a dropdown item 'Shelf Life WIP Expiration Date' in query builder for 'Inventory Master' screen.
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190826b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.11';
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
	if Not exists (select * from Q_FIELD where ID = 870)
	 Insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (870, 'SHELF_LIFE_WIP_EXPIRATION_DATE', 'TCM_INFO_GROUP', 'date', 'TCM_INVENTORY.SHELF_LIFE_WIP_EXPIRATION_DATE');
    
	if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'TCM' AND Q_FIELD_ID = 870)
	  Insert into Q_TYPE_FIELDS (Q_TYPE, Q_ORDER, Q_FIELD_ID, GROUPING_KEY) values('TCM', 24, 870, 'TCM_INFO_GROUP');

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
