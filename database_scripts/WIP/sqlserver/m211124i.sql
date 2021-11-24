/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: ENOSIS
       date: 24/11/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Create new Index on SR_SETUP, SR_VENDOR_RATE_ACTIVITY, SR_VENDOR_RATE_QM, STG_ALT_ITEM AND STG_ASL
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211124i'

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

	set @ex = dbo.indexExists('SR_SETUP', 'SR_SETUP002');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX "SR_SETUP002" ON SR_SETUP (BUSINESS_UNIT, SR_SETUP_PK, SR_CATEGORY, SR_CATEGORY_REV);
	end;
	
	
	set @ex = dbo.indexExists('SR_VENDOR_RATE_ACTIVITY', 'SR_VENDOR_RATE_ACTIVITY002');
	if @ex < 1
	begin
		CREATE INDEX "SR_VENDOR_RATE_ACTIVITY002" ON SR_VENDOR_RATE_ACTIVITY (RATE_FK, RATING_TYPE);
	end;
	
	
	set @ex = dbo.indexExists('SR_VENDOR_RATE_ACTIVITY', 'SR_VENDOR_RATE_ACTIVITY003');
	if @ex < 1
	begin
		CREATE INDEX "SR_VENDOR_RATE_ACTIVITY003" ON SR_VENDOR_RATE_ACTIVITY (BUSINESS_UNIT, RATING_TYPE, V_NUMBER, SITE_CODE, PART_NUMBER, COMM_REF);
	end;
	
	
	set @ex = dbo.indexExists('SR_VENDOR_RATE_QM', 'SR_VENDOR_RATE_QM002');
	if @ex < 1
	begin
		CREATE INDEX "SR_VENDOR_RATE_QM002" ON SR_VENDOR_RATE_QM (RATE_FK, RATING_TYPE);
	end;
	
	
	set @ex = dbo.indexExists('STG_ALT_ITEM', 'STG_ALT_ITEM001');
	if @ex < 1
	begin
		CREATE INDEX "STG_ALT_ITEM001" ON STG_ALT_ITEM (BUSINESS_UNIT, TRANS_TYPE, R_STATUS);
	end;
	
	
	set @ex = dbo.indexExists('STG_ALT_ITEM', 'STG_ALT_ITEM002');
	if @ex < 1
	begin
		CREATE INDEX "STG_ALT_ITEM002" ON STG_ALT_ITEM (BUSINESS_UNIT, PART_NUMBER);
	end;
	
	
	set @ex = dbo.indexExists('STG_ASL', 'STG_ASL001');
	if @ex < 1
	begin
		CREATE INDEX "STG_ASL001" ON STG_ASL (BUSINESS_UNIT, R_STATUS, TRANS_TYPE);
	end;
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go