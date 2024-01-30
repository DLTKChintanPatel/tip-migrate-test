/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/25/2019
   versions: WEB
      issue: TQ-1530
       desc: Add ALLOW_PROCESS_PRERELEASE_TCM column for G_OPERATION_EXT table
 New Fields: PLAN_APPROVAL_STATUS
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191128a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.08';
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
  IF COL_LENGTH('G_OPERATION_EXT','ALLOW_PROCESS_PRERELEASE_TCM') IS NULL
    ALTER TABLE G_OPERATION_EXT ADD ALLOW_PROCESS_PRERELEASE_TCM NVARCHAR(1);

	execute update_end_step @p_update_filename = @filename;
end
go


