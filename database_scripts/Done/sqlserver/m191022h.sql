DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm191022h'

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
	set @ex = dbo.columnExists('STG_WO_PICK_LIST', 'LOCATOR_ID');
	if @ex < 1
	begin
		ALTER TABLE STG_WO_PICK_LIST ADD LOCATOR_ID NUMERIC(10,0);	
	end;
	set @ex = dbo.columnExists('STG_WO_PICK_LIST', 'PROJECT_ID');
	if @ex < 1
	begin
		ALTER TABLE STG_WO_PICK_LIST ADD PROJECT_ID NUMERIC(10,0);	
	end;
	set @ex = dbo.columnExists('STG_WO_PICK_LIST', 'TASK_ID');
	if @ex < 1
	begin
		ALTER TABLE STG_WO_PICK_LIST ADD TASK_ID NUMERIC(10,0);	
	end;
	set @ex = dbo.columnExists('STG_WO_PICK_LIST', 'PLANNING_GROUP');
	if @ex < 1
	begin
		ALTER TABLE STG_WO_PICK_LIST ADD PLANNING_GROUP NVARCHAR(30);	
	end;
	set @ex = dbo.columnExists('STG_WO_PICK_LIST', 'TRANSACTION_ID');
	if @ex < 1
	begin
		ALTER TABLE STG_WO_PICK_LIST ADD TRANSACTION_ID NUMERIC(10,0);	
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDERS_PICK_LIST', 'LOCATOR_ID');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS_PICK_LIST ADD LOCATOR_ID NUMERIC(10,0);	
	end;
	set @ex = dbo.columnExists('G_WORK_ORDERS_PICK_LIST', 'PROJECT_ID');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS_PICK_LIST ADD PROJECT_ID NUMERIC(10,0);	
	end;
	set @ex = dbo.columnExists('G_WORK_ORDERS_PICK_LIST', 'TASK_ID');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS_PICK_LIST ADD TASK_ID NUMERIC(10,0);	
	end;
	set @ex = dbo.columnExists('G_WORK_ORDERS_PICK_LIST', 'PLANNING_GROUP');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS_PICK_LIST ADD PLANNING_GROUP NVARCHAR(30);	
	end;
	set @ex = dbo.columnExists('G_WORK_ORDERS_PICK_LIST', 'TRANSACTION_ID');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS_PICK_LIST ADD TRANSACTION_ID NUMERIC(10,0);	
	end;
	
	execute update_end_step @p_update_filename = @filename;
end
go