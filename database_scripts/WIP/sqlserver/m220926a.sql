/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis Solutions
       date: 26/09/2022
      issue: TWJ-8401
       desc: Make old data of UL_LOT_CODE, UL_HEAT_CODE, UL_DATE_CODE, and UL_TRACE_CODE fields uppercase in SN_UPPER_LEVEL table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm220926a'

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
	UPDATE SN_UPPER_LEVEL
	SET UL_LOT_CODE = UPPER(UL_LOT_CODE), UL_DATE_CODE = UPPER(UL_DATE_CODE), UL_HEAT_CODE = UPPER(UL_HEAT_CODE), UL_TRACE_CODE = UPPER(UL_TRACE_CODE);

	execute update_end_step @p_update_filename = @filename;
end
go
