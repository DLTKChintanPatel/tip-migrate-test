	/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Noah Ratzburg
       date: 09/20/2022
   versions: 10.0.0.17
      issue: TWJ-8319
       desc: ALLOW_CLOCK_OFF_OTHER_USER no longer allowed to be T when ALLOW_VIEW_ALL_WORK_ORDER_TIME is F.
			 Updating fields accordingly.
*/

DECLARE @filename varchar(10)
select @filename = 'm220920a'
DECLARE @res int
DECLARE @ex int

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
	BEGIN
		UPDATE 
			SFE_PWADMIN
		SET
			SFE_PWADMIN.ALLOW_CLOCK_OFF_OTHER_USER='F'
		WHERE
			SFE_PWADMIN.ALLOW_VIEW_ALL_WORK_ORDER_TIME='F'
	END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go