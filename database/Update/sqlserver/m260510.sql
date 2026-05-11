/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: mwi
       date: 05/10/2026
   versions: 10.19.12
      issue: 2647570
       desc: Populate ChangeEvent field where it is null
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm260510a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.12';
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
	
	UPDATE IP_SAMP_LEVEL 
	SET CHANGE_EVENT = CHANGE_DATE
	WHERE CHANGE_EVENT IS NULL;
	
	UPDATE RI_SAMP_LEVEL 
	SET CHANGE_EVENT = CHANGE_DATE
	WHERE CHANGE_EVENT IS NULL;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go