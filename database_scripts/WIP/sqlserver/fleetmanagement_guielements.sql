/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: selva
       date: 07/13/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Update G_UI_ELEMENTS table to ADD APPLIES_TO_FLEET_MANAGEMENT column
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'fleetmanagement_guielements'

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
	set @ex = dbo.columnExists('G_UI_ELEMENTS', 'APPLIES_TO_FLEET_MANAGEMENT');
        if @ex < 1
	begin
	        ALTER TABLE G_UI_ELEMENTS ADD APPLIES_TO_FLEET_MANAGEMENT NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
    end;

    set @ex = dbo.columnExists('G_UI_ELEMENTS', 'SEGMENT_STYLE');
        if @ex < 1
	begin
	        ALTER TABLE G_UI_ELEMENTS ADD SEGMENT_STYLE NVARCHAR(1);
    end;

    set @ex = dbo.columnExists('G_UI_ELEMENTS', 'SEGMENT_STYLE_FORM_DATA');
        if @ex < 1
	begin
	        ALTER TABLE G_UI_ELEMENTS ADD SEGMENT_STYLE_FORM_DATA NVARCHAR(1);
    end;

    set @ex = dbo.columnExists('G_UI_ELEMENTS', 'SEGMENT_STYLE_INCREMENTAL_USE');
        if @ex < 1
	begin
	        ALTER TABLE G_UI_ELEMENTS ADD SEGMENT_STYLE_INCREMENTAL_USE NVARCHAR(1);
    end;

    set @ex = dbo.columnExists('G_UI_ELEMENTS', 'SEGMENT_STYLE_INCREMENTAL_HR');
        if @ex < 1
	begin
	        ALTER TABLE G_UI_ELEMENTS ADD SEGMENT_STYLE_INCREMENTAL_HR NVARCHAR(1);
    end;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
