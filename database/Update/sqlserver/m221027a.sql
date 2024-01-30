/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/27/2022
   versions: 10.0.0.17
   issue: TWJ-8646
   desc:  Create new INDEX in SFE_CLOCK table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm221027a'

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

    SET @ex = dbo.indexExists('SFE_CLOCK', 'SFE_CLOCK003');
    IF @ex < 1
    BEGIN
       CREATE INDEX SFE_CLOCK003 ON SFE_CLOCK (LOGINID, CLOCK_SN, BUSINESS_UNIT);
    END;
		
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go