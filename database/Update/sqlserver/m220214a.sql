/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 02/14/2022
   versions: 10.0.0.17
      issue: TWJ-7542
       desc: Added APPROVAL_MTSN and ATTACH_GRP_APPR G_WORK_ORDERS and G_WORK_ORDERS_AUDIT.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220214a'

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

	
	set @ex = dbo.columnExists('G_WORK_ORDERS', 'APPROVAL_MTSN');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS ADD APPROVAL_MTSN NUMERIC(10,0);
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDERS', 'ATTACH_GRP_APPR');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS ADD ATTACH_GRP_APPR NUMERIC(10,0);
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'APPROVAL_MTSN');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS_AUDIT ADD APPROVAL_MTSN NUMERIC(10,0);
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'ATTACH_GRP_APPR');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS_AUDIT ADD ATTACH_GRP_APPR NUMERIC(10,0);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go