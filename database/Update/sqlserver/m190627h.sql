/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/27/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190627h'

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
  if Not exists (select * from sysobjects where name = 'RI_SUB_TIER_ASSOCIATION')
    CREATE TABLE RI_SUB_TIER_ASSOCIATION (
	  RI_SUB_TIER_ASSOCIATION_PK numeric(10,0) NOT NULL IDENTITY(1,1),
	  RI_RECORD_PK numeric(10,0) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  SUB_TIER_SUPPLIER_NAME nvarchar(80),
	  SUB_TIER_SUPPLIER_NUMBER nvarchar(30),
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190627h'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'RI_SUB_TIER_ASSOCIATION')
    Alter Table RI_SUB_TIER_ASSOCIATION Add Constraint RI_SUB_TIER_ASSOCIATION_PK Primary Key (RI_SUB_TIER_ASSOCIATION_PK);

  if Not exists (select * from sysindexes where name = 'RI_SUB_TIER_ASSOCIATION')
    CREATE UNIQUE INDEX RI_SUB_TIER_ASSOCIATION ON RI_SUB_TIER_ASSOCIATION (RI_RECORD_PK, BUSINESS_UNIT, SUB_TIER_SUPPLIER_NAME, SUB_TIER_SUPPLIER_NUMBER);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
