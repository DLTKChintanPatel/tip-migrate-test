/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K.
       date: 05/28/2020
   versions: WEB
      issue: 40859
       desc: Add LOCATION_CMNTS to Query builder for GT Master
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200528a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.13';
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

		select @cnt = count(1) from q_field where id = 895;
		if @cnt < 1
		BEGIN
			insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (895, 'LOCATION_COMMENTS', 'GT_MASTER_GROUP', 'text', 'GT_MASTER.LOCATION_CMNTS');
		End;

		select @cnt = count(1) from q_type_fields where q_field_id = 895 and q_type = 'GT_MS';
		if @cnt < 1
		BEGIN
			insert into q_type_fields (Q_TYPE, Q_FIELD_ID, Q_ORDER) values ('GT_MS', 895, 25);
		End;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
