/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 01/06/2021
   versions: 10.0.0.16
   issue: TWJ-1695
   desc:  Create new table RI_PWADMIN_EXT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210601a'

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
	set @ex = dbo.tableExists('RI_PWADMIN_EXT');
	if @ex < 1
	begin
		CREATE TABLE RI_PWADMIN_EXT (
			RI_PWADMIN_PK NUMERIC(10,0) NOT NULL,
			BUSINESS_UNIT NVARCHAR(3) NOT NULL,
			SECURITY_GROUP NVARCHAR(10) NOT NULL,
			ALLOW_USER_TO_EDIT_SRC_INSP NVARCHAR(1) DEFAULT 'T' NOT NULL,
			CONSTRAINT RI_PWADMIN_EXT_PRIMARY PRIMARY KEY (RI_PWADMIN_PK)
		);

	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go