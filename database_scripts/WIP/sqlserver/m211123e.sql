/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: ENOSIS
       date: 23/11/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Create new Index on SR_PN_CERT_AUDIT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm2111123e'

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

	set @ex = dbo.indexExists('SR_PN_CERT_AUDIT', 'SR_PN_CERT_AUDIT001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX "SR_PN_CERT_AUDIT001" ON SR_PN_CERT_AUDIT (BUSINESS_UNIT, SUPPLIER_NUMBER, PART_NUMBER, SITE_CODE, HOST_ORGANIZATION);
	end;
	
	
	set @ex = dbo.indexExists('SR_PN_CERT_AUDIT', 'SR_PN_CERT_AUDIT002');
	if @ex < 1
	begin
		CREATE INDEX "SR_PN_CERT_AUDIT002" ON SR_PN_CERT_AUDIT (BUSINESS_UNIT, PART_NUMBER);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go