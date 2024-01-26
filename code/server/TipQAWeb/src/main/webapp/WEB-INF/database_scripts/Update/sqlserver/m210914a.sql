/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 09/14/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Rework G_UI_ELEMENTS so it has separate HOURS and USE settings
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210914a'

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

		set @ex = dbo.columnExists('G_UI_ELEMENTS', 'SEGMENT_STYLE_INCREMENTAL');
		if @ex > 0
		begin
			declare @table_name nvarchar(256);
			declare @command nvarchar(max) = '';
			set @table_name = N'G_UI_ELEMENTS';
			select @command = @command + 'alter table ' + @table_name + ' drop constraint ' + d.name + CHAR(10) + CHAR(13)
			from sys.tables t
			join sys.default_constraints d on d.parent_object_id = t.object_id
			join sys.columns c on c.object_id = t.object_id and c.column_id = d.parent_column_id
			where t.name = @table_name and c.name = 'SEGMENT_STYLE_INCREMENTAL';
			execute (@command);

	        ALTER TABLE G_UI_ELEMENTS DROP COLUMN SEGMENT_STYLE_INCREMENTAL;
	    end;

		set @ex = dbo.columnExists('G_UI_ELEMENTS', 'SEGMENT_STYLE_HOURS');
		if @ex < 1
		begin
	        ALTER TABLE G_UI_ELEMENTS ADD SEGMENT_STYLE_HOURS NVARCHAR(1) DEFAULT 'F' WITH VALUES;
	    end;

		set @ex = dbo.columnExists('G_UI_ELEMENTS', 'SEGMENT_STYLE_USE');
		if @ex < 1
		begin
	        ALTER TABLE G_UI_ELEMENTS ADD SEGMENT_STYLE_USE NVARCHAR(1) DEFAULT 'F' WITH VALUES;
	    end;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
