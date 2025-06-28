/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 01/04/2024
   versions: 10.18
   issue: 2016684
   desc: Add REMAINING_HANDLING_LIFE_MINUTES, STORAGE_LIFE_EXPIRATION_DATE, STORAGE_LIFE_DAYS, HANDLING_LIFE_MINUTES, HANDLING_LIFE_WARNING_MINUTES in TCM_INVENTORY, TCM_INVENTORY_HIST table 
         and REMAINING_HANDLING_LIFE_MINUTES in TCM_TRANSACTION table
*/
DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm240104d'
execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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
    set @ex = dbo.columnExists('TCM_INVENTORY', 'REMAINING_HANDLING_LIFE_MINUTES');
    if @ex < 1
    begin
        ALTER TABLE TCM_INVENTORY ADD REMAINING_HANDLING_LIFE_MINUTES NUMERIC(10,0) DEFAULT 0 WITH VALUES;
    end;
    set @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'REMAINING_HANDLING_LIFE_MINUTES');
    if @ex < 1
    begin
        ALTER TABLE TCM_INVENTORY_HIST ADD REMAINING_HANDLING_LIFE_MINUTES NUMERIC(10,0) DEFAULT 0 WITH VALUES;
    end;
    set @ex = dbo.columnExists('TCM_TRANSACTION', 'REMAINING_HANDLING_LIFE_MINUTES');
    if @ex < 1
    begin
        ALTER TABLE TCM_TRANSACTION ADD REMAINING_HANDLING_LIFE_MINUTES NUMERIC(10,0) DEFAULT 0 WITH VALUES;
    end;



    set @ex = dbo.columnExists('TCM_INVENTORY', 'STORAGE_LIFE_EXPIRATION_DATE');
    if @ex < 1
    begin
      ALTER TABLE TCM_INVENTORY ADD STORAGE_LIFE_EXPIRATION_DATE datetime;
    end;

    set @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'STORAGE_LIFE_EXPIRATION_DATE');
    if @ex < 1
    begin
      ALTER TABLE TCM_INVENTORY_HIST ADD STORAGE_LIFE_EXPIRATION_DATE datetime;
    end;



    set @ex = dbo.columnExists('TCM_INVENTORY', 'STORAGE_LIFE_DAYS');
    if @ex < 1
    begin
        ALTER TABLE TCM_INVENTORY ADD STORAGE_LIFE_DAYS NUMERIC(10,0) DEFAULT 0 WITH VALUES;
    end;

    set @ex = dbo.columnExists('TCM_INVENTORY', 'HANDLING_LIFE_MINUTES');
    if @ex < 1
    begin
        ALTER TABLE TCM_INVENTORY ADD HANDLING_LIFE_MINUTES NUMERIC(10,0) DEFAULT 0 WITH VALUES;
    end;

    set @ex = dbo.columnExists('TCM_INVENTORY', 'HANDLING_LIFE_WARNING_MINUTES');
    if @ex < 1
    begin
        ALTER TABLE TCM_INVENTORY ADD HANDLING_LIFE_WARNING_MINUTES NUMERIC(10,0) DEFAULT 0 WITH VALUES;
    end;



    set @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'STORAGE_LIFE_DAYS');
    if @ex < 1
    begin
        ALTER TABLE TCM_INVENTORY_HIST ADD STORAGE_LIFE_DAYS NUMERIC(10,0) DEFAULT 0 WITH VALUES;
    end;

    set @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'HANDLING_LIFE_MINUTES');
    if @ex < 1
    begin
        ALTER TABLE TCM_INVENTORY_HIST ADD HANDLING_LIFE_MINUTES NUMERIC(10,0) DEFAULT 0 WITH VALUES;
    end;

    set @ex = dbo.columnExists('TCM_INVENTORY_HIST', 'HANDLING_LIFE_WARNING_MINUTES');
    if @ex < 1
    begin
        ALTER TABLE TCM_INVENTORY_HIST ADD HANDLING_LIFE_WARNING_MINUTES NUMERIC(10,0) DEFAULT 0 WITH VALUES;
    end;
    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go