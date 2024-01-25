/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: enosis
       date: 04/26/2022
    versions: 10.0.0.17
      issue: TWJ-7708
       desc: Set R_STATUS to 'I' for G_CHAR_MNGMNT_PART_NUM_REL records for which G_CHAR_MANAGEMENT
       record is inactive
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220426b'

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
		if @ex > 1
        begin
            UPDATE G_CHAR_MNGMNT_PART_NUM_REL SET R_STATUS = 'I' 
            WHERE G_CHAR_MANAGEMENT_PK 
            IN (SELECT G_CHAR_MANAGEMENT_PK FROM G_CHAR_MANAGEMENT WHERE R_STATUS = 'I');
        end;
		

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go