/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 07/17/2019
    versions: 7.10.10
      issue: 35655
       desc: Add new Export Classification table
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190718d'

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
  if Not exists (select * from sysobjects where name = 'AC_EXPORT_CLASSIFICATION')
    Create Table AC_EXPORT_CLASSIFICATION (
	  EXPORT_CLASSIFICATION NVARCHAR(50) NOT NULL,
	  EXPORT_CLASSIFICATION_DESC NVARCHAR(255),
	  R_STATUS NVARCHAR(1) NOT NULL,
	  BUSINESS_UNIT NVARCHAR(3) NOT NULL
	);

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'AC_EXPORT_CLASSIFICATION')
    ALTER TABLE AC_EXPORT_CLASSIFICATION ADD CONSTRAINT AC_EXPORT_CLASSIFICATION_PK PRIMARY KEY (EXPORT_CLASSIFICATION, BUSINESS_UNIT);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go