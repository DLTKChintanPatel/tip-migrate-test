/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 03/11/2022
   versions: 10.0.0.17
      issue: TWJ-7641
       desc: Added MAPPED_FIELD_REL_PK to G_CHAR_MNGMNT_BUBBLES and G_CHAR_MNGMNT_BUBBLES_HIST
 New Fields: MAPPED_FIELD_REL_PK
			 
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220311b'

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
        set @ex = dbo.columnExists('G_CHAR_MNGMNT_BUBBLES', 'MAPPED_FIELD_REL_PK');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MNGMNT_BUBBLES ADD MAPPED_FIELD_REL_PK numeric(10,0) NOT NULL DEFAULT 0;
        end;

        set @ex = dbo.columnExists('G_CHAR_MNGMNT_BUBBLES_HIST', 'MAPPED_FIELD_REL_PK');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MNGMNT_BUBBLES_HIST ADD MAPPED_FIELD_REL_PK numeric(10,0) NOT NULL DEFAULT 0;
        end;
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
