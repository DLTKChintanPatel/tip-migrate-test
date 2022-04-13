/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: enosis
       date: 04/11/2022
    versions: 10.0.0.17
      issue: TWJ-7708
       desc: Add R_STATUS to G_CHAR_MNGMNT_PART_NUM_REL
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220411a'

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

        set @ex = dbo.columnExists('G_CHAR_MNGMNT_PART_NUM_REL', 'R_STATUS');
		if @ex < 1
        begin
			ALTER TABLE G_CHAR_MNGMNT_PART_NUM_REL ADD R_STATUS NVARCHAR(1) NOT NULL DEFAULT 'A' WITH VALUES;
        end;
		
        UPDATE G_CHAR_MNGMNT_PART_NUM_REL SET R_STATUS = 'I' 
        WHERE G_CHAR_MANAGEMENT_PK 
        IN (SELECT G_CHAR_MANAGEMENT_PK FROM G_CHAR_MANAGEMENT WHERE R_STATUS = 'I');
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go