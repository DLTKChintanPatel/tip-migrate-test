/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/10/2019
      issue: 
       desc: Add new Columns in SR_VALID_STATUS
 New Fields: HOST_MRP_TYPE, HOST_ORGANIZATION, HOST_LAST_IMPORT_DATE
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190710a'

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
	set @ex = dbo.columnExists('SR_VALID_STATUS', 'HOST_MRP_TYPE');
	if @ex < 1
	begin
		ALTER TABLE SR_VALID_STATUS ADD HOST_MRP_TYPE NVARCHAR(20);	
	end;
	
	set @ex = dbo.columnExists('SR_VALID_STATUS', 'HOST_ORGANIZATION');
	if @ex < 1
	begin
		ALTER TABLE SR_VALID_STATUS ADD HOST_ORGANIZATION NVARCHAR(10);	
	end;
	
	set @ex = dbo.columnExists('SR_VALID_STATUS', 'HOST_LAST_IMPORT_DATE');
	if @ex < 1
	begin
		ALTER TABLE SR_VALID_STATUS ADD HOST_LAST_IMPORT_DATE DATETIME;	
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

