/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Add G_MANUFACTURING_PLAN and G_MANUFACTURING_PLAN_AUDIT tables. 
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190509i'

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
  if Not exists (select * from sysobjects where name = 'G_MANUFACTURING_PLAN')
    CREATE TABLE G_MANUFACTURING_PLAN(
	  G_MANUFACTURING_PLAN_PK numeric(10, 0) IDENTITY(1,1) NOT NULL,
	  PLAN_NUMBER numeric(10, 0) NOT NULL,
	  PLAN_REVISION numeric(10, 0) NOT NULL,
	  PART_NUMBER nvarchar(50) NOT NULL,
	  PART_REVISION nvarchar(10) NOT NULL,
	  PRIOR_PLAN_ON_HOLD nvarchar(1) NOT NULL,
	  AUDIT_REVISION numeric(10, 0) NOT NULL,
	  R_STATUS nvarchar(1) NOT NULL,
	  CHANGE_COMMENTS_MTSN numeric(10, 0),
	  CHANGE_COMMENTS_ATTACHMENT_GRP numeric(10, 0) NOT NULL,
	  PLAN_COMMENTS_MTSN numeric(10, 0),
	  PLAN_COMMENTS_ATTACHMENT_GRP numeric(10, 0) NOT NULL,
	  APPROVAL_MTSN numeric(10, 0),
	  ATTACH_GRP_APPR numeric(10, 0),
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  PLAN_APPROVAL_STATUS nvarchar(8) NOT NULL,
	  PLANNING_APPROVAL_TYPE nvarchar(50) NOT NULL,
	  PLANNING_TYPE nvarchar(20),
	  WHO_MODIFIED nvarchar(8),
	  DATE_MODIFIED datetime
	);
	
  if Not exists (select * from sysobjects where name = 'G_MANUFACTURING_PLAN_AUDIT')
    CREATE TABLE G_MANUFACTURING_PLAN_AUDIT(
	  G_MANUFACTURING_PLAN_AUDIT_PK numeric(10, 0) IDENTITY(1,1) NOT NULL,
	  G_MANUFACTURING_PLAN_PK numeric(10, 0)NOT NULL,
	  PLAN_NUMBER numeric(10, 0) NOT NULL,
	  PLAN_REVISION numeric(10, 0) NOT NULL,
	  PART_NUMBER nvarchar(50) NOT NULL,
	  PART_REVISION nvarchar(10) NOT NULL,
	  PRIOR_PLAN_ON_HOLD nvarchar(1) NOT NULL,
	  AUDIT_REVISION numeric(10, 0) NOT NULL,
	  R_STATUS nvarchar(1) NOT NULL,
	  CHANGE_COMMENTS_MTSN numeric(10, 0),
	  CHANGE_COMMENTS_ATTACHMENT_GRP numeric(10, 0) NOT NULL,
	  PLAN_COMMENTS_MTSN numeric(10, 0),
	  PLAN_COMMENTS_ATTACHMENT_GRP numeric(10, 0) NOT NULL,
	  APPROVAL_MTSN numeric(10, 0),
	  ATTACH_GRP_APPR numeric(10, 0),
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  PLAN_APPROVAL_STATUS nvarchar(8) NOT NULL,
	  PLANNING_APPROVAL_TYPE nvarchar(50) NOT NULL,
	  PLANNING_TYPE nvarchar(20),
	  WHO_MODIFIED nvarchar(8),
	  DATE_MODIFIED datetime
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190509i'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'G_MANUFACTURING_PLAN')
    Alter Table G_MANUFACTURING_PLAN Add Constraint G_MANUFACTURING_PLAN_PK Primary Key (G_MANUFACTURING_PLAN_PK);
  
  if Not exists (select * from sysindexes where name = 'G_MANUFACTURING_PLAN001')
    CREATE UNIQUE INDEX G_MANUFACTURING_PLAN001 ON G_MANUFACTURING_PLAN (PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT);

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'G_MANUFACTURING_PLAN_AUDIT')
    Alter Table G_MANUFACTURING_PLAN_AUDIT Add Constraint G_MANUFACTURING_PLAN_AUDIT_PK Primary Key (G_MANUFACTURING_PLAN_AUDIT_PK);
  
  if Not exists (select * from sysindexes where name = 'G_MANUFACTURING_PLAN_AUDIT001')
    CREATE UNIQUE INDEX G_MANUFACTURING_PLAN_AUDIT001 ON G_MANUFACTURING_PLAN_AUDIT (PLAN_NUMBER, PLAN_REVISION, AUDIT_REVISION, BUSINESS_UNIT);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
