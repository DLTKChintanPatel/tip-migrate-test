/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/25/2019
   versions: WEB
      issue:  
       desc: 
 New Fields: Add G_NOTIFICATION_TEMPLATE table
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190725b'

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
  if Not exists (select * from sysobjects where name = 'G_NOTIFICATION_TEMPLATE')
    CREATE TABLE G_NOTIFICATION_TEMPLATE (
	  G_NOTIFICATION_TEMPLATE_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
	  DESCRIPTION NVARCHAR(100) NOT NULL,
	  BUSINESS_UNIT NVARCHAR(3) NOT NULL,
	  MODULE_TYPE NVARCHAR(20) NOT NULL,
	  SUBJECT NVARCHAR(255),
	  FROM_EMAIL NVARCHAR(100) NOT NULL,
	  CONTENT_MTSN NUMERIC(10,0) NOT NULL,
	  REVISED_BY NVARCHAR(20),
	  DATE_REVISED DATETIME
	);

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'G_NOTIFICATION_TEMPLATE')
    ALTER TABLE G_NOTIFICATION_TEMPLATE ADD CONSTRAINT G_NOTIFICATION_TEMPLATE_PK PRIMARY KEY (G_NOTIFICATION_TEMPLATE_PK);
	
  if Not exists (select * from sysindexes where name = 'G_NOTIFICATION_TEMPLATE0001')
    CREATE UNIQUE INDEX G_NOTIFICATION_TEMPLATE0001 ON G_NOTIFICATION_TEMPLATE (BUSINESS_UNIT,MODULE_TYPE,DESCRIPTION);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
	

