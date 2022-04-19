/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
    date: 04/18/2022
   versions: 10.0.0.17
      issue: TWJ-7887
      desc: Create AC_IDS_BUM Extension records if not exists
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220418a'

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
	
	INSERT INTO AC_IDS_BUM_EXT
		(LOGINID, BUSINESS_UNIT, DM_VIEWER_ONLY)
	SELECT AC_IDS_BUM.LOGINID, AC_IDS_BUM.BUSINESS_UNIT, 'F' AS DM_VIEWER_ONLY FROM AC_IDS_BUM
	LEFT JOIN AC_IDS_BUM_EXT ext
		ON AC_IDS_BUM.LOGINID = ext.LOGINID
		AND AC_IDS_BUM.BUSINESS_UNIT = ext.BUSINESS_UNIT
	WHERE ext.LOGINID IS NULL;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
