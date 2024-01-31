/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: njp
       date: 02/16/2022
    versions: 10.0.0.17
      issue: TWJ-6358
       desc:  move column HOST_MAT_CONSUMPTION from G_BUSINESS_UNIT TO G_BUSINESS_UNIT_EXT and make it not null.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220216a'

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

        set @ex = dbo.columnExists('G_BUSINESS_UNIT_EXT', 'HOST_MAT_CONSUMPTION');
		if @ex < 1
        begin
			ALTER TABLE G_BUSINESS_UNIT_EXT ADD HOST_MAT_CONSUMPTION NVARCHAR(1) NOT NULL DEFAULT 'T';
        end;
		
        set @ex = dbo.columnExists('G_BUSINESS_UNIT', 'HOST_MAT_CONSUMPTION');
	    if @ex > 0
	    begin
		   ALTER TABLE G_BUSINESS_UNIT DROP COLUMN HOST_MAT_CONSUMPTION;
	    end;
	 
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go