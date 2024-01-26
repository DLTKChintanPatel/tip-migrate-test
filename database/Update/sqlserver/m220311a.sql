/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 03/11/2022
   versions: 10.0.0.17
      issue: TWJ-7642
       desc: Added SENSITIVITY_LEVEL fields to G_CHAR_MANAGEMENT and G_CHARMANAGEMENT_HIST
 New Fields: SENSITIVITY_LEVEL
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220311a'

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
        --			Put all SQL statements here
        -- ---------------------------------------------------------------------- 

        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT', 'SENSITIVITY_LEVEL');
            if @ex < 1
        begin
            ALTER TABLE G_CHAR_MANAGEMENT ADD SENSITIVITY_LEVEL NVARCHAR(1) DEFAULT 'M' NOT NULL;
        end;

        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_HIST', 'SENSITIVITY_LEVEL');
            if @ex < 1
        begin
            ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD SENSITIVITY_LEVEL NVARCHAR(1) DEFAULT 'M' NOT NULL;
        end; 

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
