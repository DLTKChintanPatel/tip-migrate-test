/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/25/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add additional performance indices
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm211125c'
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
	
	set @ex = dbo.indexExists('CH_SERIAL_PRODUCT', 'CH_SERIAL_PRODUCT002');
	if @ex < 1
	begin
	    CREATE INDEX CH_SERIAL_PRODUCT002 ON CH_SERIAL_PRODUCT (BUSINESS_UNIT, CHSN, CH_LETTER);
	end;	
	
	set @ex = dbo.indexExists('CH_TYPE', 'CH_TYPE002');
	if @ex < 1
	begin
	    CREATE INDEX CH_TYPE002 ON CH_TYPE (BUSINESS_UNIT, CH_TYPE, R_STATUS);
	end;
	
	set @ex = dbo.indexExists('CH_TYPE_CA_TYPE_REL', 'CH_TYPE_CA_TYPE_REL002');
	if @ex < 1
	begin
	    CREATE INDEX CH_TYPE_CA_TYPE_REL002 ON CH_TYPE_CA_TYPE_REL (BUSINESS_UNIT, CH_TYPE);
	end;
	
	set @ex = dbo.indexExists('CH_TYPE_RPT_TYPE_REL', 'CH_TYPE_RPT_TYPE_REL002');
	if @ex < 1
	begin
	    CREATE INDEX CH_TYPE_RPT_TYPE_REL002 ON CH_TYPE_RPT_TYPE_REL (BUSINESS_UNIT, CH_TYPE);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
