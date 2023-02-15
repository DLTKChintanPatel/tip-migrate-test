/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Noah Ratzburg
   date: 11/02/2022
   versions: 10.0.0.17
   issue: TWJ-8690
   desc: Altering CORRECT and CORRECT_HIST column CA_DRAW_NUM length from 20 to 30.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm221102a'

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
		set @ex = dbo.columnExists('CORRECT', 'CA_DRAW_NUM');
        if @ex > 0
		begin
	        ALTER TABLE CORRECT
                ALTER COLUMN CA_DRAW_NUM nvarchar(30);
		end;

        set @ex = dbo.columnExists('CORRECT_HIST', 'CA_DRAW_NUM');
        if @ex > 0
		begin
	        ALTER TABLE CORRECT_HIST
                ALTER COLUMN CA_DRAW_NUM nvarchar(30);
		end;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go