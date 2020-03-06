/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K.
       date: 03/05/2020
   versions: 10.0.0.11
      issue: 39460
       desc: Add fields to query builder q_type_fields
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200305d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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

		select @res = count(1) from q_type_fields where q_type = 'GT_PR' and Q_FIELD_ID = 886;
		if @res = 0
		BEGIN
			insert into q_type_fields (q_type, q_order, q_field_id, grouping_key) values('GT_PR', 23, 886, 'GT_PROCESS_GROUP');
		END

		select @res = count(1) from q_type_fields where q_type = 'GT_PR' and Q_FIELD_ID = 887;
		if @res = 0
		BEGIN
			insert into q_type_fields (q_type, q_order, q_field_id, grouping_key) values('GT_PR', 24, 887, 'GT_PROCESS_GROUP');
		END

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

