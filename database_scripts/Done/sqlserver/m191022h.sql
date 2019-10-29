DECLARE @filename varchar(10)
DECLARE @res int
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
	ALTER TABLE STG_WO_PICK_LIST ADD LOCATOR_ID NUMERIC(10,0);
	ALTER TABLE STG_WO_PICK_LIST ADD PROJECT_ID NUMERIC(10,0);
	ALTER TABLE STG_WO_PICK_LIST ADD TASK_ID NUMERIC(10,0);
	ALTER TABLE STG_WO_PICK_LIST ADD PLANNING_GROUP NVARCHAR(30);
	ALTER TABLE STG_WO_PICK_LIST ADD TRANSACTION_ID NUMERIC(10,0);
	
	ALTER TABLE G_WORK_ORDERS_PICK_LIST ADD LOCATOR_ID NUMERIC(10,0);
	ALTER TABLE G_WORK_ORDERS_PICK_LIST ADD PROJECT_ID NUMERIC(10,0);
	ALTER TABLE G_WORK_ORDERS_PICK_LIST ADD TASK_ID NUMERIC(10,0);
	ALTER TABLE G_WORK_ORDERS_PICK_LIST ADD PLANNING_GROUP NVARCHAR(30);
	ALTER TABLE G_WORK_ORDERS_PICK_LIST ADD TRANSACTION_ID NUMERIC(10,0);
	execute update_end_step @p_update_filename = @filename;
end
go