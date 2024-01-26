/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 04/28/2023
   versions: WEB
      issue: TWJ-7945
       desc: Update WAREHOUSE value blank to NULL 
*/

DECLARE @filename varchar(10)
DECLARE @res int

select @filename = 'm230428b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	
	UPDATE RI_COMM_TO_CRIT 
	SET WAREHOUSE = NULL 
	WHERE LTRIM(RTRIM(WAREHOUSE))  = '';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  	execute update_end_step @p_update_filename = @filename;
end
go
