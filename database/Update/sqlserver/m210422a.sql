/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 04/22/2021
   versions: 10.0.0.16
   issue: TWJ-4937
   desc: Add INCLUDE_TRAVELER_IN_GENEALOGY column in SN_SETUP_EXT table as a genealogy report parameter
*/

DECLARE @filename varchar(10)
    DECLARE @res int
    DECLARE @ex int
    select @filename = 'm210422a'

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

    set @ex = dbo.columnExists('SN_SETUP_EXT', 'INCLUDE_TRAVELER_IN_GENEALOGY');
	if @ex < 1
	begin
	  ALTER TABLE SN_SETUP_EXT ADD INCLUDE_TRAVELER_IN_GENEALOGY NVARCHAR(1) NOT NULL DEFAULT 'F' WITH VALUES;
	end;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go