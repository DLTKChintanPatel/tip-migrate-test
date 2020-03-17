/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
<<<<<<< HEAD
    mods by: Riley
       date: 03/16/2020
   versions: 10.0.0.11
      issue: 
       desc: Adding Change Event to work instructions
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200316b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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

<<<<<<< HEAD
	set @ex = dbo.columnExists('G_WORK_ORDERS', 'CHANGE_EVENT_NUM');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS ADD CHANGE_EVENT_NUM numeric(10,0) NULL DEFAULT (0) WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'CHANGE_EVENT_NUM');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS_AUDIT ADD CHANGE_EVENT_NUM numeric(10,0) NULL DEFAULT (0) WITH VALUES
	end;
	
	set @ex = dbo.columnExists('G_WORK_ORDER_OPERATION_STEPS', 'CHANGE_EVENT_NUM');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDER_OPERATION_STEPS ADD CHANGE_EVENT_NUM numeric(10,0) NULL DEFAULT (0) WITH VALUES
	end;
	
	set @ex = dbo.columnExists('SN_SPEC_INSTRUCTIONS', 'CHANGE_EVENT_NUM');
	if @ex < 1
	begin
		ALTER TABLE SN_SPEC_INSTRUCTIONS ADD CHANGE_EVENT_NUM numeric(10,0) NULL DEFAULT (0) WITH VALUES
	end;
end










