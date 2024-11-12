/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 01/06/2019
    versions: 10.0.0.09
      issue: TQ-1640
       desc: Adding Query Builder fields for IM_MATERIAL_ALLOCATION.SUPPRESS_MAT_ALLOC_TO_HOST
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200107a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.09';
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
	
	if Not exists (select * from Q_FIELD where ID = 884)
	 INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(884, 'SUPPRESS_MAT_ALLOC_TO_HOST', 'IM_VIEW_ALLOC_INFO_GROUP', 'trueFalse', 'IM_MATERIAL_ALLOCATION.SUPPRESS_MAT_ALLOC_TO_HOST','F');
	
	if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'IM_VIEW_ALLOC' AND Q_FIELD_ID = 884)
	 INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES('IM_VIEW_ALLOC', 884, 29, 'IM_VIEW_ALLOC_INFO_GROUP', 'trueFalse');
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go