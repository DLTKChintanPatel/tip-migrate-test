/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Milind Ghawale
   date: 02/26/2026
   versions: 10.20
   issue: 2690104
   desc: Empty marker file. Triggers the MBU -> CBU NcType migration in DBUpdater
         AFTER m260225a has added REQUIRE_REF_DESIG to NC_TYPE / NC_TYPE_HIST.
         Re-sequences the migration originally triggered by m250318a so it runs
         once the NcType entity model's schema prerequisites are in place.
         All migration logic lives in NcTypeUtil; this file intentionally has no DDL/DML.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm260226a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';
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

  -- Empty marker file. MBU -> CBU NcType migration runs from DBUpdater code base.

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
