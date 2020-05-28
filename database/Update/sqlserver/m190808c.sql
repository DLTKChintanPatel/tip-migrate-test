/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj J Patel
       date: 08/08/2019
   versions: 10.0.0-TIPWEB.04
      issue: 37188
       desc: Keep track of migration of TIPQA popups to WEB
 New Fields: N/A
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190808c'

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
  if Not exists (select * from sysobjects where name = 'POPUP_MIGRATION_STATUS')
    CREATE TABLE POPUP_MIGRATION_STATUS (
	  FORM_ID numeric(10,0) NOT NULL,
	  MODULE nvarchar(3) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  DATE_COMPLETED datetime
	);

  if Not exists (select * from sysindexes where name = 'POPUP_MIGRATION_STATUS001')
    CREATE UNIQUE INDEX POPUP_MIGRATION_STATUS001 ON POPUP_MIGRATION_STATUS (FORM_ID, MODULE, BUSINESS_UNIT);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go