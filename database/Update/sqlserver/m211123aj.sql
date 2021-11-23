/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add additional performance indexe on CH_CUSTOM_DATA
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm211123aj'
DECLARE @ex int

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
	
	set @ex = dbo.indexExists('CH_CUSTOM_DATA', 'CH_CUSTOM_DATA001');
	if @ex < 1
	begin
	    CREATE INDEX CH_CUSTOM_DATA001 ON CH_CUSTOM_DATA (BUSINESS_UNIT, CHSN, ELEMENT_ID, SCREEN_NAME, CH_LETTER);
	end;

    set @ex = dbo.indexExists('CH_CUSTOM_DATA', 'CH_CUSTOM_DATA002');
	if @ex < 1
	begin
	    CREATE INDEX CH_CUSTOM_DATA002 ON CH_CUSTOM_DATA (BUSINESS_UNIT, CHSN, ELEMENT_ID, SCREEN_NAME, REVISION);
	end;	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
