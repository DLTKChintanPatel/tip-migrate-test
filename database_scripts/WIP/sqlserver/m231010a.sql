/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: TIP
       date: 10/10/2023
   versions: 10.17.1
      issue: 2019372
       desc: DB Compare mismatch issues
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @ConstraintName nvarchar(200)
select @filename = 'm231010a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.17.1';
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
	
	
	set @cnt = dbo.columnExists('G_ALT_ITEM', 'R_STATUS');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_ALT_ITEM' and column_name = 'R_STATUS' and column_default is not null))
		begin
			ALTER TABLE G_ALT_ITEM ADD DEFAULT ('A') FOR R_STATUS;
		end;
	end;
	
	set @cnt = dbo.columnExists('G_ALT_ITEM', 'PREFERRED_PART');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_ALT_ITEM' and column_name = 'PREFERRED_PART' and column_default is not null))
		begin
			ALTER TABLE G_ALT_ITEM ADD DEFAULT ('T') FOR PREFERRED_PART;
		end;
	end;
	
	set @cnt = dbo.columnExists('G_UI_RECORDS_TO_ELEMENTS', 'IS_LOCKED');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_UI_RECORDS_TO_ELEMENTS' and column_name = 'IS_LOCKED' and column_default is not null))
		begin
			ALTER TABLE G_UI_RECORDS_TO_ELEMENTS ADD DEFAULT ('F') FOR IS_LOCKED;
		end;
	end;
	
	set @cnt = dbo.columnExists('G_UI_RECORDS_TO_ELEMENTS', 'CAN_FLOW_OVER');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_UI_RECORDS_TO_ELEMENTS' and column_name = 'CAN_FLOW_OVER' and column_default is not null))
		begin
			ALTER TABLE G_UI_RECORDS_TO_ELEMENTS ADD DEFAULT ('F') FOR CAN_FLOW_OVER;
		end;
	end;
	
	set @cnt = dbo.columnExists('G_VENDOR', 'R_STATUS');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_VENDOR' and column_name = 'R_STATUS' and column_default is not null))
		begin
			ALTER TABLE G_VENDOR ADD DEFAULT ('A') FOR R_STATUS;
		end;
	end;
	
	set @cnt = dbo.columnExists('G_VENDOR', 'SUBTIER_TYPE');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_VENDOR' and column_name = 'SUBTIER_TYPE' and column_default is not null))
		begin
			ALTER TABLE G_VENDOR ADD DEFAULT ('P') FOR SUBTIER_TYPE;
		end;
	end;
	
	
	set @cnt = dbo.columnExists('G_VENDOR_SITES', 'R_STATUS');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_VENDOR_SITES' and column_name = 'R_STATUS' and column_default is not null))
		begin
			ALTER TABLE G_VENDOR_SITES ADD DEFAULT ('A') FOR R_STATUS;
		end;
	end;
	
	set @cnt = dbo.columnExists('G_VENDOR_SITES', 'USE_FOR_REPORTS');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_VENDOR_SITES' and column_name = 'USE_FOR_REPORTS' and column_default is not null))
		begin
			ALTER TABLE G_VENDOR_SITES ADD DEFAULT ('F') FOR USE_FOR_REPORTS;
		end;
	end;
	
	set @cnt = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'ALT_OPERATION');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_WORK_ORDER_OPERATION_STEPS' and column_name = 'ALT_OPERATION' and column_default is not null))
		begin
			ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD DEFAULT ('N') FOR ALT_OPERATION;
		end;
	end;
	
	set @cnt = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'LAUNCH_EXTERNAL_TYPE');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_WORK_ORDER_OPERATION_STEPS' and column_name = 'LAUNCH_EXTERNAL_TYPE' and column_default is not null))
		begin
			ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD DEFAULT ('N') FOR LAUNCH_EXTERNAL_TYPE;
		end;
	end;
	
	set @cnt = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'R_STATUS');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_WORK_ORDER_OPERATION_STEPS' and column_name = 'R_STATUS' and column_default is not null))
		begin
			ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD DEFAULT ('A') FOR R_STATUS;
		end;
	end;
	
	set @cnt = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'OP_CONTROL_INSPECTION');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_WORK_ORDER_OPERATION_STEPS' and column_name = 'OP_CONTROL_INSPECTION' and column_default is not null))
		begin
			ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD DEFAULT ('F') FOR OP_CONTROL_INSPECTION;
		end;
	end;
	
	set @cnt = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'OP_CONTROL_MANUFACTURING');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_WORK_ORDER_OPERATION_STEPS' and column_name = 'OP_CONTROL_MANUFACTURING' and column_default is not null))
		begin
			ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD DEFAULT ('F') FOR OP_CONTROL_MANUFACTURING;
		end;
	end;
	
	set @cnt = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'OP_CONTROL_OSP');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_WORK_ORDER_OPERATION_STEPS' and column_name = 'OP_CONTROL_OSP' and column_default is not null))
		begin
			ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD DEFAULT ('F') FOR OP_CONTROL_OSP;
		end;
	end;
	
	SET @cnt = dbo.indexExists('STG_GT_CAL_RECORD', 'STG_GT_CAL_RECORD_PK');
    IF @cnt > 0
    BEGIN
        DROP INDEX STG_GT_CAL_RECORD.STG_GT_CAL_RECORD_PK;
    END;
    
    SET @cnt = dbo.indexExists('STG_GT_CAL_RECORD', 'STG_GT_CAL_RECORD_PK');
    IF @cnt < 1
    BEGIN
        CREATE UNIQUE INDEX STG_GT_CAL_RECORD_PK ON STG_GT_CAL_RECORD (STG_GT_CAL_RECORD_ID);
    END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go