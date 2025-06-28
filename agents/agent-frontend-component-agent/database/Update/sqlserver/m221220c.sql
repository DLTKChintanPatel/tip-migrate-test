/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 12/20/2022
   versions: 10.0.0.17
      issue: TWJ-8732
       desc: Modify default values for columns in a few tables.
 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @ex2 int
DECLARE @cname  NVARCHAR(128);
DECLARE @iname  NVARCHAR(128);
select @filename = 'm221220c'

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
    --          Put all SQL statements here
    -- ----------------------------------------------------------------------
    set @ex = dbo.columnExists('G_CHAR_MANAGEMENT', 'PERCENT_QTY');
    if @ex > 0
    begin
        -- DELETE THE CONSTRAINT FIRST  -BEGINS
        DECLARE constraint_cur CURSOR
        FOR SELECT NAME constraint_name
        FROM SYS.DEFAULT_CONSTRAINTS 
        WHERE PARENT_OBJECT_ID = OBJECT_ID(N'G_CHAR_MANAGEMENT')
        AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
        WHERE NAME = N'PERCENT_QTY'
        AND object_id = OBJECT_ID(N'G_CHAR_MANAGEMENT'));
            
        OPEN constraint_cur;

        FETCH NEXT FROM constraint_cur INTO @cname;

        WHILE @@FETCH_STATUS = 0
        BEGIN
        EXEC('ALTER TABLE G_CHAR_MANAGEMENT DROP CONSTRAINT ' + @cname);
        EXEC('ALTER TABLE G_CHAR_MANAGEMENT ADD CONSTRAINT ' + @cname + ' DEFAULT 100 FOR PERCENT_QTY');
        FETCH NEXT FROM constraint_cur INTO @cname;
        END;

        CLOSE constraint_cur;
        DEALLOCATE constraint_cur;
        SET @cname = NULL
        
    end;


    set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_HIST', 'PERCENT_QTY');
    if @ex > 0
    begin
        -- DELETE THE CONSTRAINT FIRST  -BEGINS
        DECLARE constraint_cur CURSOR
        FOR SELECT NAME constraint_name
        FROM SYS.DEFAULT_CONSTRAINTS 
        WHERE PARENT_OBJECT_ID = OBJECT_ID(N'G_CHAR_MANAGEMENT_HIST')
        AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
        WHERE NAME = N'PERCENT_QTY'
        AND object_id = OBJECT_ID(N'G_CHAR_MANAGEMENT_HIST'));
            
        OPEN constraint_cur;

        FETCH NEXT FROM constraint_cur INTO @cname;

        WHILE @@FETCH_STATUS = 0
        BEGIN
        EXEC('ALTER TABLE G_CHAR_MANAGEMENT_HIST DROP CONSTRAINT ' + @cname);
        EXEC('ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD CONSTRAINT ' + @cname + ' DEFAULT 100 FOR PERCENT_QTY');
        FETCH NEXT FROM constraint_cur INTO @cname;
        END;

        CLOSE constraint_cur;
        DEALLOCATE constraint_cur;
        SET @cname = NULL
    
    end;


    set @ex = dbo.columnExists('G_MANUFACTURING_PLAN', 'ROUTE_NUMBER');
    if @ex > 0
    begin
        -- DELETE THE CONSTRAINT FIRST  -BEGINS
        DECLARE constraint_cur CURSOR
        FOR SELECT NAME constraint_name
        FROM SYS.DEFAULT_CONSTRAINTS 
        WHERE PARENT_OBJECT_ID = OBJECT_ID(N'G_MANUFACTURING_PLAN')
        AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
        WHERE NAME = N'ROUTE_NUMBER'
        AND object_id = OBJECT_ID(N'G_MANUFACTURING_PLAN'));
            
        OPEN constraint_cur;

        FETCH NEXT FROM constraint_cur INTO @cname;

        WHILE @@FETCH_STATUS = 0
        BEGIN
        EXEC('ALTER TABLE G_MANUFACTURING_PLAN DROP CONSTRAINT ' + @cname);
        EXEC('ALTER TABLE G_MANUFACTURING_PLAN ADD CONSTRAINT ' + @cname + ' DEFAULT 1 FOR ROUTE_NUMBER');
        FETCH NEXT FROM constraint_cur INTO @cname;
        END;

        CLOSE constraint_cur;
        DEALLOCATE constraint_cur;
        SET @cname = NULL
    
    end;


    set @ex = dbo.columnExists('G_MANUFACTURING_PLAN_AUDIT', 'ROUTE_NUMBER');
    if @ex > 0
    begin
        -- DELETE THE CONSTRAINT FIRST  -BEGINS
        DECLARE constraint_cur CURSOR
        FOR SELECT NAME constraint_name
        FROM SYS.DEFAULT_CONSTRAINTS 
        WHERE PARENT_OBJECT_ID = OBJECT_ID(N'G_MANUFACTURING_PLAN_AUDIT')
        AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
        WHERE NAME = N'ROUTE_NUMBER'
        AND object_id = OBJECT_ID(N'G_MANUFACTURING_PLAN_AUDIT'));
            
        OPEN constraint_cur;

        FETCH NEXT FROM constraint_cur INTO @cname;

        WHILE @@FETCH_STATUS = 0
        BEGIN
        EXEC('ALTER TABLE G_MANUFACTURING_PLAN_AUDIT DROP CONSTRAINT ' + @cname);
        EXEC('ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ADD CONSTRAINT ' + @cname + ' DEFAULT 1 FOR ROUTE_NUMBER');
        FETCH NEXT FROM constraint_cur INTO @cname;
        END;

        CLOSE constraint_cur;
        DEALLOCATE constraint_cur;
        SET @cname = NULL
    
    end;


    set @ex = dbo.columnExists('G_WORK_ORDERS', 'ROUTE_NUMBER');
    if @ex > 0
    begin
        -- DELETE THE CONSTRAINT FIRST  -BEGINS
        DECLARE constraint_cur CURSOR
        FOR SELECT NAME constraint_name
        FROM SYS.DEFAULT_CONSTRAINTS 
        WHERE PARENT_OBJECT_ID = OBJECT_ID(N'G_WORK_ORDERS')
        AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
        WHERE NAME = N'ROUTE_NUMBER'
        AND object_id = OBJECT_ID(N'G_WORK_ORDERS'));
            
        OPEN constraint_cur;

        FETCH NEXT FROM constraint_cur INTO @cname;

        WHILE @@FETCH_STATUS = 0
        BEGIN
        EXEC('ALTER TABLE G_WORK_ORDERS DROP CONSTRAINT ' + @cname);
        EXEC('ALTER TABLE G_WORK_ORDERS ADD CONSTRAINT ' + @cname + ' DEFAULT 1 FOR ROUTE_NUMBER');
        FETCH NEXT FROM constraint_cur INTO @cname;
        END;

        CLOSE constraint_cur;
        DEALLOCATE constraint_cur;
        SET @cname = NULL
    
    end;



    set @ex = dbo.columnExists('G_WORK_ORDERS_AUDIT', 'ROUTE_NUMBER');
    if @ex > 0
    begin
        -- DELETE THE CONSTRAINT FIRST  -BEGINS
        DECLARE constraint_cur CURSOR
        FOR SELECT NAME constraint_name
        FROM SYS.DEFAULT_CONSTRAINTS 
        WHERE PARENT_OBJECT_ID = OBJECT_ID(N'G_WORK_ORDERS_AUDIT')
        AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
        WHERE NAME = N'ROUTE_NUMBER'
        AND object_id = OBJECT_ID(N'G_WORK_ORDERS_AUDIT'));
            
        OPEN constraint_cur;

        FETCH NEXT FROM constraint_cur INTO @cname;

        WHILE @@FETCH_STATUS = 0
        BEGIN
        EXEC('ALTER TABLE G_WORK_ORDERS_AUDIT DROP CONSTRAINT ' + @cname);
        EXEC('ALTER TABLE G_WORK_ORDERS_AUDIT ADD CONSTRAINT ' + @cname + ' DEFAULT 1 FOR ROUTE_NUMBER');
        FETCH NEXT FROM constraint_cur INTO @cname;
        END;

        CLOSE constraint_cur;
        DEALLOCATE constraint_cur;
        SET @cname = NULL
    
    end;


    set @ex = dbo.columnExists('G_ROUTE_CODE', 'ROUTE_NUMBER');
    if @ex > 0
    begin
        -- DELETE THE CONSTRAINT FIRST  -BEGINS
        DECLARE constraint_cur CURSOR
        FOR SELECT NAME constraint_name
        FROM SYS.DEFAULT_CONSTRAINTS 
        WHERE PARENT_OBJECT_ID = OBJECT_ID(N'G_ROUTE_CODE')
        AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
        WHERE NAME = N'ROUTE_NUMBER'
        AND object_id = OBJECT_ID(N'G_ROUTE_CODE'));
            
        OPEN constraint_cur;

        FETCH NEXT FROM constraint_cur INTO @cname;

        WHILE @@FETCH_STATUS = 0
        BEGIN
        EXEC('ALTER TABLE G_ROUTE_CODE DROP CONSTRAINT ' + @cname);
        EXEC('ALTER TABLE G_ROUTE_CODE ADD CONSTRAINT ' + @cname + ' DEFAULT 1 FOR ROUTE_NUMBER');
        FETCH NEXT FROM constraint_cur INTO @cname;
        END;

        CLOSE constraint_cur;
        DEALLOCATE constraint_cur;
        SET @cname = NULL
    
    end;


    set @ex = dbo.columnExists('G_ROUTE_CODE', 'ROUTING_SEQUENCE_ID');
    if @ex > 0
    begin
        -- DELETE THE CONSTRAINT FIRST  -BEGINS
        DECLARE constraint_cur CURSOR
        FOR SELECT NAME constraint_name
        FROM SYS.DEFAULT_CONSTRAINTS 
        WHERE PARENT_OBJECT_ID = OBJECT_ID(N'G_ROUTE_CODE')
        AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
        WHERE NAME = N'ROUTING_SEQUENCE_ID'
        AND object_id = OBJECT_ID(N'G_ROUTE_CODE'));
            
        OPEN constraint_cur;

        FETCH NEXT FROM constraint_cur INTO @cname;

        WHILE @@FETCH_STATUS = 0
        BEGIN
        EXEC('ALTER TABLE G_ROUTE_CODE DROP CONSTRAINT ' + @cname);
        EXEC('ALTER TABLE G_ROUTE_CODE ADD CONSTRAINT ' + @cname + ' DEFAULT 0 FOR ROUTING_SEQUENCE_ID');
        FETCH NEXT FROM constraint_cur INTO @cname;
        END;

        CLOSE constraint_cur;
        DEALLOCATE constraint_cur;
        SET @cname = NULL
    
    end;


    set @ex = dbo.columnExists('IP_CRITERIA', 'PERCENT_QTY');
    if @ex > 0
    begin
        -- DELETE THE CONSTRAINT FIRST  -BEGINS
        DECLARE constraint_cur CURSOR
        FOR SELECT NAME constraint_name
        FROM SYS.DEFAULT_CONSTRAINTS 
        WHERE PARENT_OBJECT_ID = OBJECT_ID(N'IP_CRITERIA')
        AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
        WHERE NAME = N'PERCENT_QTY'
        AND object_id = OBJECT_ID(N'IP_CRITERIA'));
            
        OPEN constraint_cur;

        FETCH NEXT FROM constraint_cur INTO @cname;

        WHILE @@FETCH_STATUS = 0
        BEGIN
        EXEC('ALTER TABLE IP_CRITERIA DROP CONSTRAINT ' + @cname);
        EXEC('ALTER TABLE IP_CRITERIA ADD CONSTRAINT ' + @cname + ' DEFAULT 100 FOR PERCENT_QTY');
        FETCH NEXT FROM constraint_cur INTO @cname;
        END;

        CLOSE constraint_cur;
        DEALLOCATE constraint_cur;
        SET @cname = NULL
    
    end;


    set @ex = dbo.columnExists('RI_CRITERIA', 'PERCENT_QTY');
    if @ex > 0
    begin
        -- DELETE THE CONSTRAINT FIRST  -BEGINS
        DECLARE constraint_cur CURSOR
        FOR SELECT NAME constraint_name
        FROM SYS.DEFAULT_CONSTRAINTS 
        WHERE PARENT_OBJECT_ID = OBJECT_ID(N'RI_CRITERIA')
        AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
        WHERE NAME = N'PERCENT_QTY'
        AND object_id = OBJECT_ID(N'RI_CRITERIA'));
            
        OPEN constraint_cur;

        FETCH NEXT FROM constraint_cur INTO @cname;

        WHILE @@FETCH_STATUS = 0
        BEGIN
        EXEC('ALTER TABLE RI_CRITERIA DROP CONSTRAINT ' + @cname);
        EXEC('ALTER TABLE RI_CRITERIA ADD CONSTRAINT ' + @cname + ' DEFAULT 100 FOR PERCENT_QTY');
        FETCH NEXT FROM constraint_cur INTO @cname;
        END;

        CLOSE constraint_cur;
        DEALLOCATE constraint_cur;
        SET @cname = NULL
    
    end;



    set @ex = dbo.columnExists('RI_PO_LINE_ITEM', 'RELEASE_NUM');
    if @ex > 0
    begin
        -- DELETE THE CONSTRAINT FIRST  -BEGINS
        DECLARE constraint_cur CURSOR
        FOR SELECT NAME constraint_name
        FROM SYS.DEFAULT_CONSTRAINTS 
        WHERE PARENT_OBJECT_ID = OBJECT_ID(N'RI_PO_LINE_ITEM')
        AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
        WHERE NAME = N'RELEASE_NUM'
        AND object_id = OBJECT_ID(N'RI_PO_LINE_ITEM'));
            
        OPEN constraint_cur;

        FETCH NEXT FROM constraint_cur INTO @cname;

        WHILE @@FETCH_STATUS = 0
        BEGIN
        EXEC('ALTER TABLE RI_PO_LINE_ITEM DROP CONSTRAINT ' + @cname);
        EXEC('ALTER TABLE RI_PO_LINE_ITEM ADD CONSTRAINT ' + @cname + ' DEFAULT 0 FOR RELEASE_NUM');
        FETCH NEXT FROM constraint_cur INTO @cname;
        END;

        CLOSE constraint_cur;
        DEALLOCATE constraint_cur;
        SET @cname = NULL
    
    end;



    set @ex = dbo.columnExists('G_WORK_ORDERS', 'WORK_ORDER_NOTE_MTSN');
    if @ex > 0
    begin
        -- DELETE THE CONSTRAINT FIRST  -BEGINS
        DECLARE constraint_cur CURSOR
        FOR SELECT NAME constraint_name
        FROM SYS.DEFAULT_CONSTRAINTS 
        WHERE PARENT_OBJECT_ID = OBJECT_ID(N'G_WORK_ORDERS')
        AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
        WHERE NAME = N'WORK_ORDER_NOTE_MTSN'
        AND object_id = OBJECT_ID(N'G_WORK_ORDERS'));
            
        OPEN constraint_cur;

        FETCH NEXT FROM constraint_cur INTO @cname;

        WHILE @@FETCH_STATUS = 0
        BEGIN
        EXEC('ALTER TABLE G_WORK_ORDERS DROP CONSTRAINT ' + @cname);
        EXEC('ALTER TABLE G_WORK_ORDERS ADD CONSTRAINT ' + @cname + ' DEFAULT 0 FOR WORK_ORDER_NOTE_MTSN');
        FETCH NEXT FROM constraint_cur INTO @cname;
        END;

        CLOSE constraint_cur;
        DEALLOCATE constraint_cur;
        SET @cname = NULL
    
    end;
 
    
    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end