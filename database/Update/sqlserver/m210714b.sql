/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Chintan
   date: 07/14/2021
   versions: 10.0.0.16
   issue: TWJ-5400
   desc: Add ALLOW_EDIT_PIECE_LEVEL_DATA into table G_OPERATION_EXT
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210714b'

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

        set @ex = dbo.columnExists('G_OPERATION_EXT', 'ALLOW_EDIT_PIECE_LEVEL_DATA');
		if @ex < 1
        begin
        ALTER TABLE G_OPERATION_EXT ADD ALLOW_EDIT_PIECE_LEVEL_DATA NVARCHAR(1) NOT NULL DEFAULT 'F';
        end;
		
        
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go