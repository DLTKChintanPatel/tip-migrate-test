/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/06/2021
   versions: 10.0.0.16
      issue: TWJ-6284
       desc: Added 5 new columns(BLD_INVT_ABBRV, BLD_PROJ_ABBRV, SASY_INVT_ABBRV, RM_INVT_ABBRV, CS_INVT_ABBRV) to STG_WORK_ORDER and G_WORK_ORDERS.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211206g'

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

	set @ex = dbo.columnExists('STG_WORK_ORDER', 'BLD_INVT_ABBRV');
	if @ex < 1
	begin
		ALTER TABLE STG_WORK_ORDER ADD BLD_INVT_ABBRV NVARCHAR(20);
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'BLD_PROJ_ABBRV');
	if @ex < 1
	begin
		ALTER TABLE STG_WORK_ORDER ADD BLD_PROJ_ABBRV NVARCHAR(6);
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'SASY_INVT_ABBRV');
	if @ex < 1
	begin
		ALTER TABLE STG_WORK_ORDER ADD SASY_INVT_ABBRV NVARCHAR(20);
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'RM_INVT_ABBRV');
	if @ex < 1
	begin
		ALTER TABLE STG_WORK_ORDER ADD RM_INVT_ABBRV NVARCHAR(20);
	end;
	
	set @ex = dbo.columnExists('STG_WORK_ORDER', 'CS_INVT_ABBRV');
	if @ex < 1
	begin
		ALTER TABLE STG_WORK_ORDER ADD CS_INVT_ABBRV NVARCHAR(20);
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDERS', 'BLD_INVT_ABBRV');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS ADD BLD_INVT_ABBRV NVARCHAR(20);
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDERS', 'BLD_PROJ_ABBRV');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS ADD BLD_PROJ_ABBRV NVARCHAR(6);
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDERS', 'SASY_INVT_ABBRV');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS ADD SASY_INVT_ABBRV NVARCHAR(20);
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDERS', 'RM_INVT_ABBRV');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS ADD RM_INVT_ABBRV NVARCHAR(20);
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDERS', 'CS_INVT_ABBRV');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS ADD CS_INVT_ABBRV NVARCHAR(20);
	end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go