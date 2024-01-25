/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/01/2019
   versions: WEB
      issue: 
       desc: Create DM_TYPE_EXT_HIST for email notification settings.
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190801c'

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
  if Not exists (select * from sysobjects where name = 'DM_TYPE_EXT_HIST')
    CREATE TABLE DM_TYPE_EXT_HIST (
	  DM_TYPE_HIST_PK NUMERIC(10,0) NOT NULL,
	  DM_TYPE_PK NUMERIC(10,0) NOT NULL,
	  TYPE_REV NUMERIC(10,0) NOT NULL,
	  BUSINESS_UNIT NVARCHAR(3) NOT NULL,
	  TYPE_CODE NVARCHAR(2) NOT NULL,		
	  USE_EMAIL_FOR_DM NVARCHAR(1),	
	  NOTI_TEMPLT_WARN_USER NVARCHAR(100),
	  NOTI_TEMPLT_REASSIGNED NVARCHAR(100),
	  NOTI_TEMPLT_ESCALATION NVARCHAR(100)
	);

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'DM_TYPE_EXT_HIST')
    ALTER TABLE DM_TYPE_EXT_HIST ADD CONSTRAINT  DM_TYPE_EXT_HIST_PK PRIMARY KEY (DM_TYPE_HIST_PK);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go