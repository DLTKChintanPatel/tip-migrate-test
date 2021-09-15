/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09-13-2021
   versions: WEB
      issue: TWJ-5850
       desc: Added CMNUMBER, CM_DATE_CREATED, CM_STATUS and CM_DATE_CLOSED columns to G_MANUFACTURING_PLAN_AUDIT
 New Fields: CMNUMBER
             CM_DATE_CREATED
             CM_STATUS
			 CM_DATE_CLOSED
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210913v'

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
    set @ex = dbo.columnExists('G_MANUFACTURING_PLAN_AUDIT', 'CMNUMBER');
	if @ex < 1
	begin
		ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ADD CMNUMBER NVARCHAR(12) NULL;
	end;
	
	set @ex = dbo.columnExists('G_MANUFACTURING_PLAN_AUDIT', 'CM_DATE_CREATED');
	if @ex < 1
	begin
		ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ADD CM_DATE_CREATED DATETIME NULL;
	end;
	
	set @ex = dbo.columnExists('G_MANUFACTURING_PLAN_AUDIT', 'CM_STATUS');
	if @ex < 1
	begin
		ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ADD CM_STATUS NVARCHAR(3) NULL;
	end;
	
	set @ex = dbo.columnExists('G_MANUFACTURING_PLAN_AUDIT', 'CM_DATE_CLOSED');
	if @ex < 1
	begin
		ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ADD CM_DATE_CLOSED DATETIME NULL;
	end;
    
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
