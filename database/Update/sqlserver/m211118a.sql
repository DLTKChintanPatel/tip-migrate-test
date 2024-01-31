/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/18/2021
   versions: 10.0.0.16
      issue: TWJ-2348
       desc: Added SHOP_FLOOR_HEADER_MTSN, SHOP_FLOOR_HEADER_ATTACH_GRP, SHOP_FLOOR_HEADER_ENABLE fields to G_MANUFACTURING_PLAN and G_MANUFACTURING_PLAN_AUDIT
 New Fields: SHOP_FLOOR_HEADER_MTSN
             SHOP_FLOOR_HEADER_ATTACH_GRP
             SHOP_FLOOR_HEADER_ENABLE
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211118a'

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


        set @ex = dbo.columnExists('G_MANUFACTURING_PLAN', 'SHOP_FLOOR_HEADER_MTSN');
            if @ex < 1
        begin
            ALTER TABLE G_MANUFACTURING_PLAN ADD SHOP_FLOOR_HEADER_MTSN NUMERIC(10,0);
        end;

        set @ex = dbo.columnExists('G_MANUFACTURING_PLAN_AUDIT', 'SHOP_FLOOR_HEADER_MTSN');
            if @ex < 1
        begin
            ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ADD SHOP_FLOOR_HEADER_MTSN NUMERIC(10,0);
        end; 


        set @ex = dbo.columnExists('G_MANUFACTURING_PLAN', 'SHOP_FLOOR_HEADER_ATTACH_GRP');
            if @ex < 1
        begin
            ALTER TABLE G_MANUFACTURING_PLAN ADD SHOP_FLOOR_HEADER_ATTACH_GRP NUMERIC(10,0) NOT NULL DEFAULT 0;
        end;

        set @ex = dbo.columnExists('G_MANUFACTURING_PLAN_AUDIT', 'SHOP_FLOOR_HEADER_ATTACH_GRP');
            if @ex < 1
        begin
            ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ADD SHOP_FLOOR_HEADER_ATTACH_GRP NUMERIC(10,0) NOT NULL DEFAULT 0;
        end;


        set @ex = dbo.columnExists('G_MANUFACTURING_PLAN', 'SHOP_FLOOR_HEADER_ENABLE');
            if @ex < 1
        begin
            ALTER TABLE G_MANUFACTURING_PLAN ADD SHOP_FLOOR_HEADER_ENABLE NVARCHAR(1);
        end;

        set @ex = dbo.columnExists('G_MANUFACTURING_PLAN_AUDIT', 'SHOP_FLOOR_HEADER_ENABLE');
            if @ex < 1
        begin
            ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ADD SHOP_FLOOR_HEADER_ENABLE NVARCHAR(1);
        end; 

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
