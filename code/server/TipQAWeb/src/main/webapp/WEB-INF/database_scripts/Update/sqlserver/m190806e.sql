/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/06/2019
   versions: WEB
      issue: 
       desc: Create MATERIAL_EXPIR_SUP_OVERRIDE table
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190806e'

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
	if exists (select * from sysobjects where name = 'MATERIAL_EXPIR_SUP_OVERRIDE')
		DROP TABLE MATERIAL_EXPIR_SUP_OVERRIDE;

  if Not exists (select * from sysobjects where name = 'MATERIAL_EXPIR_SUP_OVERRIDE')
    CREATE TABLE MATERIAL_EXPIR_SUP_OVERRIDE(
	  MATERIAL_EXPIR_SUP_OVERRIDE_PK numeric(10, 0) IDENTITY(1,1) NOT NULL,
	  MOD_LINK_FROM nvarchar(20) NOT NULL,
	  MOD_LINK_PK numeric(10,0) NOT NULL,
	  MOD_LINK_REV numeric(10,0),
	  OVERRIDE_MTSN numeric(10,0) NOT NULL,
	  OVERRIDE_ATTACHMENT_GRP numeric(10,0) NOT NULL,
	  WHO_APPROVED nvarchar(8) NOT NULL,
	  DATE_APPROVED datetime NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  OVERRIDDEN_FOR nvarchar(8)
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190806e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'MATERIAL_EXPIR_SUP_OVERRIDE')
    Alter Table MATERIAL_EXPIR_SUP_OVERRIDE Add Constraint MATERIAL_EXPIR_SUP_OVERRIDE_PK Primary Key (MATERIAL_EXPIR_SUP_OVERRIDE_PK);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
