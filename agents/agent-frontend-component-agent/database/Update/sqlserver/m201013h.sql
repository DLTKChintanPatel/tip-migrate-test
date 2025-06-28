/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K.
       date: 10/13/2020
   versions: 10.0.0.15
      issue: TWJ-1920
       desc: Problem with Operation Code 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201013h'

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

        UPDATE Q_FIELD SET FORCE_UPPER = 'T' WHERE ID = 195;  -- SN_TRANS_CURR.LAST_OPERATION	F
        UPDATE Q_FIELD SET FORCE_UPPER = 'T' WHERE ID = 198;  -- SN_TRANS_CURR.NEXT_OPERATION	F
        UPDATE Q_FIELD SET FORCE_UPPER = 'T' WHERE ID = 218;  -- NONCONFORM.OPERATION_CODE	F
        UPDATE Q_FIELD SET FORCE_UPPER = 'T' WHERE ID = 520;  -- IP_RECORD.OPERATION_CODE	F
        UPDATE Q_FIELD SET FORCE_UPPER = 'T' WHERE ID = 701;  -- SN_UPPER_LEVEL.UL_OPERATION	F
        UPDATE Q_FIELD SET FORCE_UPPER = 'T' WHERE ID = 844;  -- RI_RECORD.CURRENT_OPERATION	F

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go