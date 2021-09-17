/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/16/2021
      issue: TWJ-5928
       desc: Update unique index for Q_SAVED_QUERY to add BUSINESSUNIT.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210916a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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

	if exists (select * from sys.indexes where name='Q_SAVED_QUERY_IDX' AND object_id = OBJECT_ID('Q_SAVED_QUERY'))
      drop index Q_SAVED_QUERY.Q_SAVED_QUERY_IDX;
	
    create unique index Q_SAVED_QUERY_IDX on Q_SAVED_QUERY (OWNER_ID, [NAME], Q_TYPE, BUSINESS_UNIT);


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go