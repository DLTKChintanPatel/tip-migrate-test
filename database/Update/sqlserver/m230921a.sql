/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   mods by: Enosis
   date: 09/21/2023
   versions: 10.17.1
   issue: 2009764
   desc: DROP SFE_CLOCK002 index from SFE_CLOCK and create it as non-unique index.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm230921a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.17.1';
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

    SET @ex = dbo.indexExists('SFE_CLOCK', 'SFE_CLOCK002');
    IF @ex > 0
    BEGIN
        DROP INDEX SFE_CLOCK.SFE_CLOCK002;
    END;
    

    SET @ex = dbo.indexExists('SFE_CLOCK', 'SFE_CLOCK002');
    IF @ex < 1
    BEGIN
        CREATE INDEX SFE_CLOCK002 ON SFE_CLOCK (BUSINESS_UNIT, LOGINID);
    END;

    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
