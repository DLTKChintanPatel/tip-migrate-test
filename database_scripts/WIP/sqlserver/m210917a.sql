/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Riley
       date: 09/17/2021
   versions: 10.0.0.16
      issue: TWJ-53033
       desc: Added forceActionDueDate to CA_TYPE_EXT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210917a'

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
	set @ex = dbo.columnExists('CA_TYPE_EXT', 'FORCE_ACTION_DUE_DATE');
        if @ex < 1
	begin
	        ALTER TABLE CA_TYPE_EXT ADD FORCE_ACTION_DUE_DATE NVARCHAR(1) DEFAULT 'F' WITH VALUES;
    end;
	
	set @ex = dbo.columnExists('CA_TYPE_EXT_HIST', 'FORCE_ACTION_DUE_DATE');
        if @ex < 1
	begin
	        ALTER TABLE CA_TYPE_EXT_HIST ADD FORCE_ACTION_DUE_DATE NVARCHAR(1) DEFAULT 'F' WITH VALUES;
    end;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
