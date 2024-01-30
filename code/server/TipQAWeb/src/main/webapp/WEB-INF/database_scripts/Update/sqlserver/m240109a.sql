/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 01/09/2024
   versions: 10.18
      issue: 2016681
       desc: Add Location as new query builder field for View Allocation screen.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm240109a'

    execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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

        select @ex = count(1) from Q_FIELD where ID = 1429;
        if @ex < 1
        begin
        Insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values (1429, 'LOCATION', 'IM_VIEW_ALLOC_INFO_GROUP', 'text', 'IM_MATERIAL_ALLOCATION.LOCATION', 'F');
        end;

        select @ex = count(1) from q_type_fields where q_field_id = 1429 and q_type = 'IM_VIEW_ALLOC';
        if @ex < 1
        BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('IM_VIEW_ALLOC', 1429, 38, 'IM_VIEW_ALLOC_INFO_GROUP', NULL, NULL, NULL);
        End;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
execute update_end_step @p_update_filename = @filename;
end
go