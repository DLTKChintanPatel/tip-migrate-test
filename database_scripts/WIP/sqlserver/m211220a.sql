/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/20/2021
   versions: WEB
      issue: TWJ-5802
       desc: Convert AM_AUDIT_TO_CRIT_HIST.DATE_MODIFIED datetime values to UTC date time
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @timeDifferece INT =  DATEDIFF(MI, GETDATE(), GETUTCDATE());
DECLARE @currentFileName varchar(15);
SELECT @filename = 'm211220a'
DECLARE @version varchar(10) = '10.0.0.16'
    
execute @res = update_begin_step @p_update_filename = @filename, @p_version = @version;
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

  set @currentFileName = 'm210903b28';
	execute @res = update_begin_step @p_update_filename = @currentFileName, @p_version = @version;
	if @res = 0
	begin
		set @ex = dbo.columnExists('AM_AUDIT_TO_CRIT_HIST', 'DATE_MODIFIED');
    if @ex > 0
    begin
        UPDATE AM_AUDIT_TO_CRIT_HIST SET DATE_MODIFIED = DATEADD(MI, @timeDifferece, DATE_MODIFIED) WHERE DATE_MODIFIED IS NOT NULL;
    end;
    execute update_end_step @p_update_filename = @currentFileName;
	end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go