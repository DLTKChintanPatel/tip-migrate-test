/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 03/11/2022
   versions: 10.0.0.17
      issue: TWJ-7641
       desc: Added BUBBLE_ADDITIONAL_PROPERTIES to G_CHAR_MNGMNT_BUBBLES and G_CHAR_MNGMNT_BUBBLES_HIST
 New Field: BUBBLE_ADDITIONAL_PROPERTIES
			 
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220311d'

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

        set @ex = dbo.columnExists('G_CHAR_MNGMNT_BUBBLES', 'BUBBLE_ADDITIONAL_PROPERTIES');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MNGMNT_BUBBLES ADD BUBBLE_ADDITIONAL_PROPERTIES NVARCHAR(MAX) NULL;
        end;

        set @ex = dbo.columnExists('G_CHAR_MNGMNT_BUBBLES_HIST', 'BUBBLE_ADDITIONAL_PROPERTIES');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MNGMNT_BUBBLES_HIST ADD BUBBLE_ADDITIONAL_PROPERTIES NVARCHAR(MAX) NULL;
        end;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
