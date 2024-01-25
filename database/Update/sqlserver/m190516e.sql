/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 05/16/2019
   versions: WEB
      issue: 
       desc: Create tables to hold additional non-legacy nc type information (validations, locks, requiredness)
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190516e'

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
  if Not exists (select * from sysobjects where name = 'NC_TYPE_EXT')
    CREATE TABLE NC_TYPE_EXT (
	  NC_TYPE_PK NUMERIC(10) NOT NULL,
	  BUSINESS_UNIT NVARCHAR(3) NOT NULL,
	  TYPE_CODE NVARCHAR(2) NOT NULL,
	  LOCK_COMMODITY NVARCHAR(1) NOT NULL,
	  COMMODITY_VALIDATE NVARCHAR(1) NOT NULL,
	  ENDUSE_PART_MODEL_VALIDATE NVARCHAR(1) NOT NULL,
	  LOCK_PART_FAM NVARCHAR(1) NOT NULL,
	  PO_VALIDATE NVARCHAR(1) NOT NULL,
	  GT_COMM_REF_VALIDATE NVARCHAR(1) NOT NULL,
	  LOCK_PROD_GROUP NVARCHAR(1) NOT NULL,
	  LOCK_PROD_SUBGROUP NVARCHAR(1) NOT NULL,
	  LOCK_NC_RELEASE_NUM NVARCHAR(1) NOT NULL,
	  NC_RELEASE_VALIDATE NVARCHAR(1) NOT NULL,
	  LOCK_STEP_ORDER NVARCHAR(1) NOT NULL,
	  LOCK_SUBSTEP_ORDER NVARCHAR(1) NOT NULL,
	  LOCK_NC_END_ITEM_SN NVARCHAR(1) NOT NULL,
	  FORCE_DEFECT_LOC NVARCHAR(1) NOT NULL
	);
	
  if Not exists (select * from sysobjects where name = 'NC_TYPE_EXT_HIST')
    CREATE TABLE NC_TYPE_EXT_HIST (
	  NC_TYPE_HIST_PK NUMERIC(10) NOT NULL,
	  NC_TYPE_PK NUMERIC(10) NOT NULL,
	  TYPE_REV NUMERIC(10) NOT NULL,
	  BUSINESS_UNIT NVARCHAR(3) NOT NULL,
	  TYPE_CODE NVARCHAR(2) NOT NULL,
	  LOCK_COMMODITY NVARCHAR(1) NOT NULL,
	  COMMODITY_VALIDATE NVARCHAR(1) NOT NULL,
	  ENDUSE_PART_MODEL_VALIDATE NVARCHAR(1) NOT NULL,
	  LOCK_PART_FAM NVARCHAR(1) NOT NULL,
	  PO_VALIDATE NVARCHAR(1) NOT NULL,
	  GT_COMM_REF_VALIDATE NVARCHAR(1) NOT NULL,
	  LOCK_PROD_GROUP NVARCHAR(1) NOT NULL,
	  LOCK_PROD_SUBGROUP NVARCHAR(1) NOT NULL,
	  LOCK_NC_RELEASE_NUM NVARCHAR(1) NOT NULL,
	  NC_RELEASE_VALIDATE NVARCHAR(1) NOT NULL,
	  LOCK_STEP_ORDER NVARCHAR(1) NOT NULL,
	  LOCK_SUBSTEP_ORDER NVARCHAR(1) NOT NULL,
	  LOCK_NC_END_ITEM_SN NVARCHAR(1) NOT NULL,
	  FORCE_DEFECT_LOC NVARCHAR(1) NOT NULL
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190516e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'NC_TYPE_EXT')
    Alter table NC_TYPE_EXT ADD CONSTRAINT NC_TYPE_EXT_PRIMARY PRIMARY KEY (NC_TYPE_PK);

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'NC_TYPE_EXT_HIST')
    Alter table NC_TYPE_EXT_HIST ADD CONSTRAINT NC_TYPE_EXT_HIST_PRIMARY PRIMARY KEY (NC_TYPE_HIST_PK);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
