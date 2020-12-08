/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Travis
       date: 06/18/2019
   versions: WEB
      issue: 
       desc: Add a new Allow Create and Schedule Audits field that is not-null and defaulting to 'F' to the AM PW Admin table.
	         Set ALW_CREATE_SCHED_AUDIT to 'T' for Security Groups where Menu Item Access Key 'frmAmAuditMaint' = 'E'.
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190618c'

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
	set @ex = dbo.columnExists('AM_PWADMIN', 'ALW_CREATE_SCHED_AUDIT');
	if @ex < 1
	begin
		ALTER TABLE AM_PWADMIN ADD ALW_CREATE_SCHED_AUDIT NVARCHAR(1) DEFAULT 'F' NOT NULL;	
	end;
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190618c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE
		AM_PWADMIN
	SET
		AM_PWADMIN.ALW_CREATE_SCHED_AUDIT = 'T'
	FROM
		AM_PWADMIN AS DST_TABLE
		INNER JOIN AC_MODULE_ACCESS AS MODULE_ACCESS ON DST_TABLE.SECURITY_GROUP = MODULE_ACCESS.SECURITY_GROUP AND DST_TABLE.BUSINESS_UNIT = MODULE_ACCESS.BUSINESS_UNIT
		INNER JOIN AC_MENU AS MENU ON MODULE_ACCESS.MENU_ID = MENU.MENU_ID
	WHERE
		MODULE_ACCESS.ACCESS_TYPE = 'E' AND MENU.MENU_ITEM = 'frmAmAuditMaint';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
