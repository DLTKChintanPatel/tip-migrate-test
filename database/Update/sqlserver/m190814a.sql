/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 08/14/2019
    versions: WEB
      issue: 36849
       desc: Add primary key to CA_6M_POPUP_CODES_REL
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190814a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'CA_6M_POPUP_CODES_REL')
    ALTER TABLE CA_6M_POPUP_CODES_REL ADD CONSTRAINT CA_6M_POPUP_CODES_REL_PK PRIMARY KEY (CA_6M_POPUP_PK, G_DLL_CODES_PK);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go