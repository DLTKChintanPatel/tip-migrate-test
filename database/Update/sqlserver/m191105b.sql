/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/5/2019
    versions: 10.0.0.07
      issue: 
       desc: Create AM Type extension table
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191105b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.07';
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
  if Not exists (select * from sysobjects where name = 'AM_TYPE_EXT')
    CREATE TABLE AM_TYPE_EXT (
		AM_TYPE_PK NUMERIC(10,0) NOT NULL,
		BUSINESS_UNIT NVARCHAR(3) NOT NULL,
		AUDIT_TYPE_CODE NVARCHAR(10) NOT NULL,
		TYPE_REV NUMERIC(10,0) NOT NULL,  
		NOTI_TEMPLT_WARN_USER NVARCHAR(100) DEFAULT 'DEFAULT AM NOTIFICATION TEMPLATE',
		NOTI_TEMPLT_ASSIGNED NVARCHAR(100) DEFAULT 'DEFAULT AM NOTIFICATION TEMPLATE',
		NOTI_TEMPLT_ESCALATION NVARCHAR(100) DEFAULT 'DEFAULT AM NOTIFICATION TEMPLATE',
		NOTI_TEMPLT_TO_BE_AUDITED NVARCHAR(100) DEFAULT 'DEFAULT AM NOTIFICATION TEMPLATE'
		CONSTRAINT AM_TYPE_PK_PRIMARY PRIMARY KEY (AM_TYPE_PK)
	);
	
	execute update_end_step @p_update_filename = @filename;
end
go

