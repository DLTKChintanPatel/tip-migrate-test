/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add additional performance indexe on CH_EVALUATION
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm211123am'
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
	
	set @ex = dbo.indexExists('CH_EVALUATION', 'CH_EVALUATION002');
	if @ex < 1
	begin
	    CREATE INDEX CH_EVALUATION002 ON CH_EVALUATION (BUSINESS_UNIT, CHSN);
	end;	
	
	set @ex = dbo.indexExists('CH_EVALUATION', 'CH_EVALUATION003');
	if @ex < 1
	begin
	    CREATE INDEX CH_EVALUATION003 ON CH_EVALUATION (BUSINESS_UNIT, NCSN);
	end;	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
