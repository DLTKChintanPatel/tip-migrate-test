/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/19/2021
   versions: 10.0.0.16
      issue: TWJ-5850
       desc: Change datatype of REF_DOC_REV column 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm211019a'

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

  set @cnt = dbo.columnExists('CM_RECORD', 'REF_DOC_REV');
	if @cnt > 0
	begin
		ALTER TABLE CM_RECORD ALTER COLUMN REF_DOC_REV NVARCHAR(5);
	end;

  set @cnt = dbo.columnExists('CM_RECORD_HIST', 'REF_DOC_REV');
	if @cnt > 0
	begin
		ALTER TABLE CM_RECORD_HIST ALTER COLUMN REF_DOC_REV NVARCHAR(5);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go