/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: tab
       date: 09/12/2022
   versions: 10.0.0.17
      issue: TWJ-7739
       desc: Populate work center for existing values in SPC_SESSION
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220912b'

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

     UPDATE SPC_SESSION
     SET SPC_SESSION.WORK_CENTER = IP_RECORD.WORK_CENTER
     FROM SPC_SESSION
     INNER JOIN IP_RECORD ON IP_RECORD.IPSN = SPC_SESSION.MOD_LINK_SN AND IP_RECORD.BUSINESS_UNIT = SPC_SESSION.BUSINESS_UNIT
     WHERE SPC_SESSION.MOD_LINK_FROM = 'IP' AND SPC_SESSION.WORK_CENTER IS NULL
      
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go