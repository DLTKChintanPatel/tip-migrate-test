/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Chintan Patel
       date: 05/11/2020
   versions: 10.0.0.12
      issue: 40989
       desc: force uppercase to [Upper Serial Number, Lower Serial Number, Upper Lot code, Lower Part Number] fields in SN Traceable configuration Find query.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200511a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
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
	UPDATE Q_FIELD SET FORCE_UPPER = 'T' WHERE ID IN (698, 700, 725, 726);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go	