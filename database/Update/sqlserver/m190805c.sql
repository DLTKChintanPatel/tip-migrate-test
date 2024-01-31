/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/05/2019
   versions: WEB
      issue: 
       desc: Create CH_TYPE_EXT table
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190805c'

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
  if Not exists (select * from sysobjects where name = 'CH_TYPE_EXT')
    CREATE TABLE CH_TYPE_EXT (
	  CH_TYPE_PK numeric(10,0) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  TYPE_CODE nvarchar(2) NOT NULL,
	  TYPE_REV numeric(10,0) NOT NULL,
	  USE_EMAIL_FOR_CH nvarchar(1) DEFAULT 'T',
	  NOTI_TEMPLT_ESCALATION nvarchar(100) DEFAULT 'Default CH Escalation Template',
	  NOTI_TEMPLT_WARN_USER nvarchar(100) DEFAULT 'Default CH Escalation Template',
	  NOTI_TEMPLT_REASSIGNED nvarchar(100) DEFAULT 'Default CH Notification Template'
	);

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'CH_TYPE_EXT')
    ALTER TABLE CH_TYPE_EXT ADD CONSTRAINT CH_TYPE_EXT_PK PRIMARY KEY (CH_TYPE_PK);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go