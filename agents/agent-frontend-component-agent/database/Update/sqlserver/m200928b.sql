/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Riley
       date: 09/28/2020
   versions: 10.0.0.15
      issue: TWJ-1320
       desc: Fast Find and Query Builder 'Contained in List' not always showing list of values - Module Code 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200928b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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
	
	UPDATE Q_CHOICE SET Q_VALUE = 'N/A' WHERE OP_ID = 328 AND Q_ORDER = 1;
	UPDATE Q_CHOICE SET Q_VALUE = 'AM' WHERE OP_ID = 328 AND Q_ORDER = 2;
	UPDATE Q_CHOICE SET Q_VALUE = 'RI' WHERE OP_ID = 328 AND Q_ORDER = 3;
	UPDATE Q_CHOICE SET Q_VALUE = 'PO' WHERE OP_ID = 328 AND Q_ORDER = 4;
	UPDATE Q_OPERATION SET TEMPLATE = '( col in (snip) OR col IS NULL )' WHERE ID = 328;
	  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
