/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 12/28/2020
   versions: 10.0.0.15
   issue: TWJ-2555
   desc: Added new column CLONE_ASSOCIATED_SPEC_INST into table G_OPERATION_EXT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201228a'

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
        --			Put all SQL statements here
        -- ----------------------------------------------------------------------

        set @ex = dbo.columnExists('G_OPERATION_EXT', 'CLONE_ASSOCIATED_SPEC_INST');
        if @ex < 1
        begin
        ALTER TABLE G_OPERATION_EXT ADD CLONE_ASSOCIATED_SPEC_INST NVARCHAR(1) NOT NULL DEFAULT 'T';
        end;
        
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go