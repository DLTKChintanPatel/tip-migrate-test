/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/14/2021
   versions: 10.0.0.16
      issue: TWJ-2322
       desc: Added INSPECTION_TYPE, UOM_TYPE fields to G_CHAR_MANAGEMENT and G_CHARMANAGEMENT_HIST
 New Fields: INSPECTION_TYPE
             UOM_TYPE
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211014a'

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


        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT', 'INSPECTION_TYPE');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT ADD INSPECTION_TYPE NVARCHAR(2);
        end;

        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_HIST', 'INSPECTION_TYPE');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD INSPECTION_TYPE NVARCHAR(2);
        end; 


        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT', 'UOM_TYPE');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT ADD UOM_TYPE NVARCHAR(1);
        end;

        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_HIST', 'UOM_TYPE');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD UOM_TYPE NVARCHAR(1);
        end; 

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
