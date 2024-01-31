/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K
       date: 10/29/2020
   versions: 10.0.0.15
      issue: TWJ-1948
       desc: Fix problem with wrong additional information in NC_APPR join
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm201029a'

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

      update q_join
      set join_text = 'JOIN NC_APPR ON NC_APPR.NCSN = NONCONFORM.NCSN AND NC_APPR.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT'
      where join_table = 'NC_APPR'
      and q_type = 'NC';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
