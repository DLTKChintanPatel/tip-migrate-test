/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 09/09/2021
      issue: TWJ-4668
       desc: Fix unique index for RSK_TYPE_CA_TYPE_REL.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210909b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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

	if exists (select * from sys.indexes where name='RSK_TYPE_CA_TYPE_REL001' AND object_id = OBJECT_ID('RSK_TYPE_CA_TYPE_REL'))
      drop index RSK_TYPE_CA_TYPE_REL.RSK_TYPE_CA_TYPE_REL001;
	
	if Not exists (select * from sys.indexes where name='RSK_TYPE_CA_TYPE_REL001' AND object_id = OBJECT_ID('RSK_TYPE_CA_TYPE_REL'))
      create unique index RSK_TYPE_CA_TYPE_REL001 on RSK_TYPE_CA_TYPE_REL (RSK_TYPE, CA_TYPE, RISK_IMPACT, BUSINESS_UNIT);


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go