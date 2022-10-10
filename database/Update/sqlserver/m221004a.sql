/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 10/04/2022
   versions: 10.0.0.17
      issue: TWJ-4628
       desc: Update "Q_ORDER" column for "Supplier Name" and "Supplier Number" in Q_TYPE_QUICKFIELD table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm221004a'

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
	
	UPDATE Q_TYPE_QUICKFIELD SET Q_ORDER = 1 WHERE Q_FIELD_ID = 1 and Q_TYPE = 'SM';
	UPDATE Q_TYPE_QUICKFIELD SET Q_ORDER = 2 WHERE Q_FIELD_ID = 2 and Q_TYPE = 'SM';
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go