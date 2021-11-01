/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/19/2021
   versions: WEB
      issue: TWJ-5850
       desc: Drop CMNUMBER, CM_DATE_CREATED, CM_STATUS and CM_DATE_CLOSED columns from G_MANUFACTURING_PLAN and add CM_RECORD_PK
 New Fields: CM_RECORD_PK
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211019e'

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
    set @ex = dbo.columnExists('G_MANUFACTURING_PLAN', 'CMNUMBER');
	if @ex > 0
	begin
		ALTER TABLE G_MANUFACTURING_PLAN DROP COLUMN CMNUMBER;
	end;
	
	set @ex = dbo.columnExists('G_MANUFACTURING_PLAN', 'CM_DATE_CREATED');
	if @ex > 0
	begin
		ALTER TABLE G_MANUFACTURING_PLAN DROP COLUMN CM_DATE_CREATED;
	end;
	
	set @ex = dbo.columnExists('G_MANUFACTURING_PLAN', 'CM_STATUS');
	if @ex > 0
	begin
		ALTER TABLE G_MANUFACTURING_PLAN DROP COLUMN CM_STATUS;
	end;
	
	set @ex = dbo.columnExists('G_MANUFACTURING_PLAN', 'CM_DATE_CLOSED');
	if @ex > 0
	begin
		ALTER TABLE G_MANUFACTURING_PLAN DROP COLUMN CM_DATE_CLOSED;
	end;
	
	set @ex = dbo.columnExists('G_MANUFACTURING_PLAN', 'CM_RECORD_PK');
	if @ex < 1
	begin
		ALTER TABLE G_MANUFACTURING_PLAN ADD CM_RECORD_PK NUMERIC(10,0) NULL;
	end;
    
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
