/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Tip Tech. Engg team
       date: 08/04/2020
   versions: 10.0.0.14
      issue: NA
       desc: force uppercase to Supplier fields in SM find query.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200804b'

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
	UPDATE Q_FIELD SET FORCE_UPPER = 'T' WHERE ID IN (1);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go	