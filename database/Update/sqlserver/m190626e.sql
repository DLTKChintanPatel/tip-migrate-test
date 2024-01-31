/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/26/2019
   versions: WEB
      issue: 
       desc: Add IP_CRIT_REQ_TOOLS table.
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190626e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
  if exists (select * from sysobjects where name = 'IP_CRIT_REQ_TOOLS')
    DROP TABLE IP_CRIT_REQ_TOOLS;

  if Not exists (select * from sysobjects where name = 'IP_CRIT_REQ_TOOLS')
    CREATE TABLE IP_CRIT_REQ_TOOLS (
	  IP_CRIT_REQ_TOOLS_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
	  CRIT_SN numeric(10,0) NOT NULL,
	  CRIT_CODE nvarchar(20) NOT NULL,
	  CRIT_REV numeric(10,0) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  ASSET_NAME nvarchar(32) NOT NULL,
	  ASSET_TYPE nvarchar(1) NOT NULL
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190626e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'IP_CRIT_REQ_TOOLS')
    Alter Table IP_CRIT_REQ_TOOLS Add Constraint IP_CRIT_REQ_TOOLS_PK Primary Key (IP_CRIT_REQ_TOOLS_PK);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
