/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: PLAN_NUMBER, PLAN_REVISION, ALTERNATE, PLAN_APPROVAL_STATUS, COMMON_OPERATION, APPROVAL_MTSN, ATTACH_GRP_APPR, PLANNING_APPROVAL_TYPE, MANUFACTURING_PLAN_REQUIRED 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190509e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
	set @ex = dbo.columnExists('G_WORK_ORDERS', 'PLAN_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS ADD PLAN_NUMBER NUMERIC(10,0);
	end;
	set @ex = dbo.columnExists('G_WORK_ORDERS', 'PLAN_REVISION');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS ADD PLAN_REVISION NUMERIC(10,0);
	end;
	set @ex = dbo.columnExists('G_WORK_ORDERS', 'ALTERNATE');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS ADD ALTERNATE NVARCHAR(10);
	end;
	set @ex = dbo.columnExists('G_WORK_ORDERS', 'PLAN_APPROVAL_STATUS');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS ADD PLAN_APPROVAL_STATUS nvarchar(8) DEFAULT 'APPROVED';
	end;
	
	set @ex = dbo.columnExists('G_ROUTE_CODE', 'PLAN_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE G_ROUTE_CODE ADD PLAN_NUMBER numeric(10,0);	
	end;
	set @ex = dbo.columnExists('G_ROUTE_CODE', 'PLAN_REVISION');
	if @ex < 1
	begin
		ALTER TABLE G_ROUTE_CODE ADD PLAN_REVISION numeric(10,0);	
	end;
	set @ex = dbo.columnExists('G_ROUTE_CODE', 'PLAN_APPROVAL_STATUS');
	if @ex < 1
	begin
		ALTER TABLE G_ROUTE_CODE ADD PLAN_APPROVAL_STATUS nvarchar(8);	
	end;
	set @ex = dbo.columnExists('G_ROUTE_CODE', 'APPROVAL_MTSN');
	if @ex < 1
	begin
		ALTER TABLE G_ROUTE_CODE ADD APPROVAL_MTSN numeric(10,0);	
	end;
	set @ex = dbo.columnExists('G_ROUTE_CODE', 'ATTACH_GRP_APPR');
	if @ex < 1
	begin
		ALTER TABLE G_ROUTE_CODE ADD ATTACH_GRP_APPR numeric(10,0);	
	end;
	
	set @ex = dbo.columnExists('G_OPERATION_EXT', 'PLAN_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_EXT ADD PLAN_NUMBER numeric(10,0);	
	end;
	set @ex = dbo.columnExists('G_OPERATION_EXT', 'PLAN_REVISION');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_EXT ADD PLAN_REVISION numeric(10,0);	
	end;
	set @ex = dbo.columnExists('G_OPERATION_EXT', 'COMMON_OPERATION');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_EXT ADD COMMON_OPERATION nvarchar(1);	
	end;
	set @ex = dbo.columnExists('G_OPERATION_EXT', 'PLAN_APPROVAL_STATUS');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_EXT ADD PLAN_APPROVAL_STATUS nvarchar(8);
	end;
	set @ex = dbo.columnExists('G_OPERATION_EXT', 'G_OPERATION_PK');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_EXT ADD G_OPERATION_PK numeric(10,0);	
	end;
	set @ex = dbo.columnExists('G_OPERATION_EXT', 'APPROVAL_MTSN');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_EXT ADD APPROVAL_MTSN numeric(10,0);	
	end;
	set @ex = dbo.columnExists('G_OPERATION_EXT', 'ATTACH_GRP_APPR');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_EXT ADD ATTACH_GRP_APPR numeric(10,0);	
	end;

	set @ex = dbo.columnExists('G_OPERATION_TO_SN_DEFECT', 'PLAN_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_TO_SN_DEFECT ADD PLAN_NUMBER numeric(10,0);	
	end;
	set @ex = dbo.columnExists('G_OPERATION_TO_SN_DEFECT', 'PLAN_REVISION');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_TO_SN_DEFECT ADD PLAN_REVISION numeric(10,0);	
	end;

	set @ex = dbo.columnExists('G_OPERATION_TO_SKILL', 'PLAN_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_TO_SKILL ADD PLAN_NUMBER numeric(10,0);	
	end;
	set @ex = dbo.columnExists('G_OPERATION_TO_SKILL', 'PLAN_REVISION');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_TO_SKILL ADD PLAN_REVISION numeric(10,0);	
	end;
	
	set @ex = dbo.columnExists('G_OPERATION', 'PLAN_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION ADD PLAN_NUMBER numeric(10,0);	
	end;
	set @ex = dbo.columnExists('G_OPERATION', 'PLAN_REVISION');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION ADD PLAN_REVISION numeric(10,0);	
	end;
	
	set @ex = dbo.columnExists('G_ROUTE_OPERATION_STEPS', 'PLAN_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE G_ROUTE_OPERATION_STEPS ADD PLAN_NUMBER numeric(10,0);	
	end;
	set @ex = dbo.columnExists('G_ROUTE_OPERATION_STEPS', 'PLAN_REVISION');
	if @ex < 1
	begin
		ALTER TABLE G_ROUTE_OPERATION_STEPS ADD PLAN_REVISION numeric(10,0);	
	end;
	
	set @ex = dbo.columnExists('G_ITEM_MASTER_EXT', 'PLANNING_APPROVAL_TYPE');
	if @ex < 1
	begin
		IF COL_LENGTH('G_ITEM_MASTER_EXT','PLANNING_APPROVAL_TYPE') IS NULL ALTER TABLE G_ITEM_MASTER_EXT ADD PLANNING_APPROVAL_TYPE nvarchar(50);
	end;
	set @ex = dbo.columnExists('G_ITEM_MASTER_EXT', 'MANUFACTURING_PLAN_REQUIRED');
	if @ex < 1
	begin
		IF COL_LENGTH('G_ITEM_MASTER_EXT','MANUFACTURING_PLAN_REQUIRED') IS NULL ALTER TABLE G_ITEM_MASTER_EXT ADD MANUFACTURING_PLAN_REQUIRED nvarchar(1);	
	end;
	
	-- DELETE THE CONSTRAINT FIRST  -BEGINS
        DECLARE @cname  NVARCHAR(128);
        DECLARE constraint_cur CURSOR
          FOR select o.name constraint_name
          from sys.sysconstraints c 
          join sys.objects o ON o.object_id = c.constid
          where c.id = object_id('G_OPERATION_EXT')
          and o.name = 'G_OPERATION_EXT_PK'
              
        OPEN constraint_cur;
        
        FETCH NEXT FROM constraint_cur INTO @cname;
        
        WHILE @@FETCH_STATUS = 0
        BEGIN
          EXEC('ALTER TABLE G_OPERATION_EXT DROP CONSTRAINT ' + @cname);
        
          FETCH NEXT FROM constraint_cur INTO @cname;
        END;
        
        CLOSE constraint_cur;
		DEALLOCATE constraint_cur;
        -- DELETE THE CONSTRAINT FIRST  -ENDS
		
	DROP INDEX G_OPERATION_TO_SN_DEFECT.G_OPERATION_TO_SN_DEFECT001;
	DROP INDEX G_OPERATION_TO_SKILL.G_OPERATION_TO_SKILL001;
	DROP INDEX G_OPERATION.GOPERATION001;
	DROP INDEX G_OPERATION_HIST.G_OPERATION_HIST001;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
