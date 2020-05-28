/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/11/2019
    versions: WEB
      issue: 
       desc: Add staging table for po distribution interface
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190711c'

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
  if Not exists (select * from sysobjects where name = 'STG_PO_DISTRIBUTIONS')
    CREATE TABLE STG_PO_DISTRIBUTIONS(
	  PO_DISTRIBUTIONS_ID numeric(10,0) IDENTITY(1,1) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  RECEIVER_NUM NVARCHAR(50) NOT NULL,
	  PO_DISTRIBUTION_ID numeric(10,0) NOT NULL,
	  PROJECT nvarchar(50) NOT NULL,
	  PROJECT_ID numeric(10,0),
	  TASK_ID numeric(10,0),
	  PO_NUMBER nvarchar(20),
	  PO_LINE numeric(10,0),
	  QUANTITY_ORDERED numeric(14,4) NOT NULL,
	  HOST_LAST_IMPORT_DATE datetime,
	  HOST_ORGANIZATION nvarchar(10),
	  R_STATUS nvarchar(1) NOT NULL,
	  TRANS_TYPE nvarchar(1) NOT NULL
	);

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_PO_DISTRIBUTIONS')
    ALTER TABLE STG_PO_DISTRIBUTIONS ADD CONSTRAINT STG_PO_DISTRIBUTIONS_PK PRIMARY KEY(PO_DISTRIBUTIONS_ID);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
