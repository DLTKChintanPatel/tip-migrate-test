/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 08/19/2021
   versions: 10.0.0.16
      issue: TWJ-2299
       desc: New database field PART_GROUP in STG_RECEIVER
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210819a'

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
	set @ex = dbo.columnExists('STG_RECEIVER', 'PART_GROUP');
        if @ex < 1
	begin
	        ALTER TABLE STG_RECEIVER ADD PART_GROUP NVARCHAR(20);

    end;
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
