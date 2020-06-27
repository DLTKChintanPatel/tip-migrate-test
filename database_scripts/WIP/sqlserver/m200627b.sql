/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/27/2020
   versions: WEB
      issue: TWJ-88
       desc: Add Menu item for end use part / model number
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200627b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.13';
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

	
INSERT INTO 
	AC_MENU_WEB
	(MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
VALUES
	(1074, 'MD', 69, 953, 'F', 'frmGModelNumber', 'END_USE_PART_MODEL');

INSERT INTO AC_MODULE_ACCESS
	(SECURITY_GROUP, MODULE_TYPE, ACCESS_TYPE, AC_GTSN, MENU_ID, BUSINESS_UNIT)
SELECT SECURITY_GROUP, 'MD', ACCESS_TYPE, 0, 1074, BUSINESS_UNIT
FROM AC_MODULE_ACCESS
WHERE MENU_ID = 625;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go