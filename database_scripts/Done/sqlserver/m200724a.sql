/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/24/2020
   versions: 10.0.0.14
      issue: TWJ-532
       desc: Update display name for cage code and duns number for supplier master in Q_FIELD
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200724a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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
	UPDATE Q_FIELD SET DISPLAY_KEY = 'ENTID_UN_DUNS' WHERE ID = 15;
	UPDATE Q_FIELD SET DISPLAY_KEY = 'ENTID_D_CAGE_CODE' WHERE ID = 16;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go