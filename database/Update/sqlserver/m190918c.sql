/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/18/2019
   versions: 
      issue: 
       desc: Add PROJECT_ID to G_PROJECT_TASK 
 New Fields: PROJECT_ID
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190918c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
  IF COL_LENGTH('G_PROJECT_TASK','PROJECT_ID') IS NULL
    ALTER TABLE G_PROJECT_TASK ADD PROJECT_ID NUMERIC(10,0);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
end
go


DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190918c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE G_PROJECT_TASK SET PROJECT_ID = 0;
    
	IF COL_LENGTH('G_PROJECT_TASK','PROJECT_ID') IS NOT NULL
		alter table G_PROJECT_TASK alter column PROJECT_ID numeric(10, 0) not null;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
