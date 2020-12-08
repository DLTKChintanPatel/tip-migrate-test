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
DECLARE @ex int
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
	set @ex = dbo.columnExists('G_OPERATION_EXT', 'ALLOW_PROCESS_PRERELEASE_TCM');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_EXT ADD ALLOW_PROCESS_PRERELEASE_TCM NVARCHAR(1);	
	end;

	execute update_end_step @p_update_filename = @filename;
end
go


