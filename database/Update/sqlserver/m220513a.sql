/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 05/13/2022
   versions: 10.0.0.17
      issue: TWJ-5804
       desc: Add new fields in SR_SETUP and SR_SETUP_HIST table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220513a'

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
    --            Put all SQL statements here
    -- ----------------------------------------------------------------------
    
    set @ex = dbo.columnExists('SR_SETUP', 'LOCK_PARENT_V_NUMBER_FLD');
    if @ex < 1
    begin
        ALTER TABLE SR_SETUP ADD LOCK_PARENT_V_NUMBER_FLD nvarchar(1) DEFAULT 'F' WITH VALUES;
    end;

    set @ex = dbo.columnExists('SR_SETUP', 'PARENT_V_NUMBER_VALIDATE');
    if @ex < 1
    begin
        ALTER TABLE SR_SETUP ADD PARENT_V_NUMBER_VALIDATE nvarchar(1) DEFAULT 'O' WITH VALUES;
    end;

    set @ex = dbo.columnExists('SR_SETUP_HIST', 'LOCK_PARENT_V_NUMBER_FLD');
    if @ex < 1
    begin
        ALTER TABLE SR_SETUP_HIST ADD LOCK_PARENT_V_NUMBER_FLD nvarchar(1) DEFAULT 'F' WITH VALUES;
    end;

    set @ex = dbo.columnExists('SR_SETUP_HIST', 'PARENT_V_NUMBER_VALIDATE');
    if @ex < 1
    begin
        ALTER TABLE SR_SETUP_HIST ADD PARENT_V_NUMBER_VALIDATE nvarchar(1) DEFAULT 'O' WITH VALUES;
    end;
    

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go