/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 03/10/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: Update G_CATEGORY table to aDD APPLIES_TO_FME column
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210603c'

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
		set @ex = dbo.columnExists('AC_IDS_BUM_EXT', 'FME_ACCESS');
        if @ex < 1
		begin
	        ALTER TABLE AC_IDS_BUM_EXT ADD FME_ACCESS NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
		end;

		set @ex = dbo.columnExists('AC_IDS_BUM_AUDIT_EXT', 'FME_ACCESS');
        if @ex < 1
		begin
	        ALTER TABLE AC_IDS_BUM_AUDIT_EXT ADD FME_ACCESS NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
		end;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
