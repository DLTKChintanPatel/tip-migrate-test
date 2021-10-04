/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/04/2021
   versions: WEB
      issue: TWJ-5637
       desc: Updating PARENT_BU for G_BUSINESS_UNIT which are null or empty
*/

DECLARE @filename varchar(10)
DECLARE @res int

select @filename = 'm211004a'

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
		  
	UPDATE
		G_BUSINESS_UNIT
	SET
		PARENT_BU = BUSINESS_UNIT
	WHERE
		PARENT_BU IS NULL
		OR PARENT_BU = '';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
