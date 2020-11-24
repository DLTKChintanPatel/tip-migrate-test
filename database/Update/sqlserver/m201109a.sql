/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/09/2020
   versions: 10.0.0.15
      issue: TWJ-1037
       desc: Add DISCREPANCY_DESC and FOLLOW_UP_DESC column to CA_TYPE_EXT and CA_TYPE_EXT_HIST table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201109a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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

    set @ex = dbo.columnExists('CA_TYPE_EXT', 'DISCREPANCY_DESC');
    if @ex < 1
    begin
        ALTER TABLE CA_TYPE_EXT ADD DISCREPANCY_DESC NVARCHAR(40);
    end;
    
    set @ex = dbo.columnExists('CA_TYPE_EXT', 'DISCREPANCY_DESC_TABLE');
    if @ex < 1
    begin
        ALTER TABLE CA_TYPE_EXT ADD DISCREPANCY_DESC_TABLE NVARCHAR(40);
    end;

    set @ex = dbo.columnExists('CA_TYPE_EXT_HIST', 'DISCREPANCY_DESC');
    if @ex < 1
    begin
        ALTER TABLE CA_TYPE_EXT_HIST ADD DISCREPANCY_DESC NVARCHAR(40);
    end;
    
    set @ex = dbo.columnExists('CA_TYPE_EXT_HIST', 'DISCREPANCY_DESC_TABLE');
    if @ex < 1
    begin
        ALTER TABLE CA_TYPE_EXT_HIST ADD DISCREPANCY_DESC_TABLE NVARCHAR(40);
    end;
    
    set @ex = dbo.columnExists('CA_TYPE_EXT', 'FOLLOW_UP_DESC');
    if @ex < 1
    begin
        ALTER TABLE CA_TYPE_EXT ADD FOLLOW_UP_DESC NVARCHAR(40);
    end;
    
    set @ex = dbo.columnExists('CA_TYPE_EXT', 'FOLLOW_UP_DESC_TABLE');
    if @ex < 1
    begin
        ALTER TABLE CA_TYPE_EXT ADD FOLLOW_UP_DESC_TABLE NVARCHAR(40);
    end;

    set @ex = dbo.columnExists('CA_TYPE_EXT_HIST', 'FOLLOW_UP_DESC');
    if @ex < 1
    begin
        ALTER TABLE CA_TYPE_EXT_HIST ADD FOLLOW_UP_DESC NVARCHAR(40);
    end;
    
    set @ex = dbo.columnExists('CA_TYPE_EXT_HIST', 'FOLLOW_UP_DESC_TABLE');
    if @ex < 1
    begin
        ALTER TABLE CA_TYPE_EXT_HIST ADD FOLLOW_UP_DESC_TABLE NVARCHAR(40);
    end;
    

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go