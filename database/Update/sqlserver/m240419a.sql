/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 04/19/2024
   versions: 10.19
      issue: 2119467
       desc: Added 6 new columns(CHANGE_EVENT_PARENT_WORK_ORDER, BLD_INVT_ABBRV, BLD_PROJ_ABBRV, SASY_INVT_ABBRV, RM_INVT_ABBRV, CS_INVT_ABBRV) to G_WORK_ORDERS.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm240419a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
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
	
	set @res = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'CHANGE_EVENT_PARENT_WORK_ORDER');
	if @res < 1
	begin
		ALTER TABLE G_WORK_ORDERS_AUDIT ADD CHANGE_EVENT_PARENT_WORK_ORDER NVARCHAR(50);
	end;

	set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'BLD_INVT_ABBRV');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS_AUDIT ADD BLD_INVT_ABBRV NVARCHAR(20);
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'BLD_PROJ_ABBRV');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS_AUDIT ADD BLD_PROJ_ABBRV NVARCHAR(6);
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'SASY_INVT_ABBRV');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS_AUDIT ADD SASY_INVT_ABBRV NVARCHAR(20);
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'RM_INVT_ABBRV');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS_AUDIT ADD RM_INVT_ABBRV NVARCHAR(20);
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'CS_INVT_ABBRV');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS_AUDIT ADD CS_INVT_ABBRV NVARCHAR(20);
	end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go