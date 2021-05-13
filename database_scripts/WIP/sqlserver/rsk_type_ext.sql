/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Selva
       date: 05/11/2021
   versions: WEB
      issue: 
       desc: Create RSK_TYPE_EXT and RSK_TYPE_EXT_HIST
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'rsk_type_ext'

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
  if Not exists (select * from sysobjects where name = 'RSK_TYPE_EXT')
    CREATE TABLE RSK_TYPE_EXT (
	  RSK_TYPE_PK numeric(10,0) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  TYPE_CODE nvarchar(2) NOT NULL,
	  TYPE_REV numeric(10,0) NOT NULL,
	  USE_EMAIL_FOR_RSK nvarchar(1) DEFAULT 'T',
	  NOTI_TEMPLT_ESCALATION nvarchar(100) DEFAULT 'Default RSK Escalation Template',
	  NOTI_TEMPLT_WARN_USER nvarchar(100) DEFAULT 'Default RSK Escalation Template',
	  NOTI_TEMPLT_REASSIGNED nvarchar(100) DEFAULT 'Default RSK Notification Template'
	);

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'RSK_TYPE_EXT')
    ALTER TABLE RSK_TYPE_EXT ADD CONSTRAINT RSK_TYPE_EXT_PK PRIMARY KEY (RSK_TYPE_PK);
	
  if Not exists (select * from sysobjects where name = 'RSK_TYPE_EXT_HIST')
    CREATE TABLE RSK_TYPE_EXT_HIST (
	  RSK_TYPE_HIST_PK numeric(10,0) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  TYPE_CODE nvarchar(2) NOT NULL,
	  TYPE_REV numeric(10,0) NOT NULL,
	  USE_EMAIL_FOR_CA nvarchar(1) DEFAULT 'T',
	  NOTI_TEMPLT_ESCALATION nvarchar(100) DEFAULT 'Default RSK Escalation Template',
	  NOTI_TEMPLT_WARN_USER nvarchar(100) DEFAULT 'Default RSK Escalation Template',
	  NOTI_TEMPLT_REASSIGNED nvarchar(100) DEFAULT 'Default RSK Notification Template'
	);

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'RSK_TYPE_EXT_HIST')
    ALTER TABLE RSK_TYPE_EXT_HIST ADD CONSTRAINT RSK_TYPE_EXT_HIST_PK PRIMARY KEY (RSK_TYPE_HIST_PK);  

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go