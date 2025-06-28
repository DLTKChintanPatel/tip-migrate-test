/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: TIP
       date: 03/27/2023
   versions: 10.0.0.17
      issue: TWJ-8815
       desc: Add new column NOTIFICATION in tables G_DM_CUSTOMER_REL, G_DM_VENDOR_REL and G_DM_VENDOR_REL_HIST 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm230327a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	
	set @ex = dbo.columnExists('G_DM_CUSTOMER_REL', 'NOTIFICATION');
	if @ex < 1
	begin
		ALTER TABLE G_DM_CUSTOMER_REL ADD NOTIFICATION nvarchar(1) DEFAULT 'T' WITH VALUES;
	end;

	set @ex = dbo.columnExists('G_DM_VENDOR_REL', 'NOTIFICATION');
	if @ex < 1
	begin
		ALTER TABLE G_DM_VENDOR_REL ADD NOTIFICATION nvarchar(1) DEFAULT 'T' WITH VALUES;
	end;

    set @ex = dbo.columnExists('G_DM_VENDOR_REL_HIST', 'NOTIFICATION');
	if @ex < 1
	begin
		ALTER TABLE G_DM_VENDOR_REL_HIST ADD NOTIFICATION nvarchar(1) DEFAULT 'T' WITH VALUES;
	end;
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go