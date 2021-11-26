/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: ENOSIS
       date: 26/11/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Create new Index on multiple tables.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211126b'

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
	
	
	set @ex = dbo.indexExists('STG_ASL_STATUS', 'STG_ASL_STATUS001');
	if @ex < 1
	begin
		CREATE INDEX "STG_ASL_STATUS001" ON STG_ASL_STATUS (BUSINESS_UNIT, R_STATUS);
	end;
	
	
	set @ex = dbo.indexExists('STG_BOM_LOWER', 'STG_BOM_LOWER001');
	if @ex < 1
	begin
		CREATE INDEX "STG_BOM_LOWER001" ON STG_BOM_LOWER (BUSINESS_UNIT, BOM_UPPER_ID, R_STATUS, TRANS_TYPE);
	end;
	
	
	set @ex = dbo.indexExists('STG_BOM_UPPER', 'STG_BOM_UPPER001');
	if @ex < 1
	begin
		CREATE INDEX "STG_BOM_UPPER001" ON STG_BOM_UPPER (BUSINESS_UNIT, R_STATUS, TRANS_TYPE);
	end;
	
	
	set @ex = dbo.indexExists('STG_CLAUSE_CODE', 'STG_CLAUSE_CODE001');
	if @ex < 1
	begin
		CREATE INDEX "STG_CLAUSE_CODE001" ON STG_CLAUSE_CODE (BUSINESS_UNIT, R_STATUS, TRANS_TYPE);
	end;
	
	
	set @ex = dbo.indexExists('STG_COMM_CODE', 'STG_COMM_CODE001');
	if @ex < 1
	begin
		CREATE INDEX "STG_COMM_CODE001" ON STG_COMM_CODE (BUSINESS_UNIT, R_STATUS, TRANS_TYPE);
	end;
	
	set @ex = dbo.indexExists('STG_CUSTOMER', 'STG_CUSTOMER001');
	if @ex < 1
	begin
		CREATE INDEX "STG_CUSTOMER001" ON STG_CUSTOMER (BUSINESS_UNIT, R_STATUS, TRANS_TYPE);
	end;
	
	set @ex = dbo.indexExists('STG_CUSTOMER_SITE_CONTACTS', 'STG_CUSTOMER_SITE_CONTACTS001');
	if @ex < 1
	begin
		CREATE INDEX "STG_CUSTOMER_SITE_CONTACTS001" ON STG_CUSTOMER_SITE_CONTACTS (BUSINESS_UNIT, R_STATUS, TRANS_TYPE);
	end;
	
	set @ex = dbo.indexExists('STG_CUSTOMER_SITES', 'STG_CUSTOMER_SITES001');
	if @ex < 1
	begin
		CREATE INDEX "STG_CUSTOMER_SITES001" ON STG_CUSTOMER_SITES (BUSINESS_UNIT, R_STATUS, TRANS_TYPE);
	end;
	
	set @ex = dbo.indexExists('STG_GAGE_MASTER', 'STG_GAGE_MASTER001');
	if @ex < 1
	begin
		CREATE INDEX "STG_GAGE_MASTER001" ON STG_GAGE_MASTER (BUSINESS_UNIT, R_STATUS);
	end;
	
	set @ex = dbo.indexExists('STG_GT_CAL_RECORD', 'STG_GT_CAL_RECORD001');
	if @ex < 1
	begin
		CREATE INDEX "STG_GT_CAL_RECORD001" ON STG_GT_CAL_RECORD (BUSINESS_UNIT, R_STATUS);
	end;
	
	set @ex = dbo.indexExists('STG_GT_TST_STATION', 'STG_GT_TST_STATION001');
	if @ex < 1
	begin
		CREATE INDEX "STG_GT_TST_STATION001" ON STG_GT_TST_STATION (BUSINESS_UNIT, R_STATUS, TRANS_TYPE);
	end;
	
	set @ex = dbo.indexExists('STG_ITEM_MASTER', 'STG_ITEM_MASTER001');
	if @ex < 1
	begin
		CREATE INDEX "STG_ITEM_MASTER001" ON STG_ITEM_MASTER (BUSINESS_UNIT, R_STATUS, TRANS_TYPE);
	end;
	
	set @ex = dbo.indexExists('STG_LOCATION_CODES', 'STG_LOCATION_CODES001');
	if @ex < 1
	begin
		CREATE INDEX "STG_LOCATION_CODES001" ON STG_LOCATION_CODES (BUSINESS_UNIT, R_STATUS, TRANS_TYPE);
	end;
	
	set @ex = dbo.indexExists('STG_LOCATION_CODES', 'STG_LOCATION_CODES002');
	if @ex < 1
	begin
		CREATE INDEX "STG_LOCATION_CODES002" ON STG_LOCATION_CODES (BUSINESS_UNIT, LOCATION_ID);
	end;
	
	set @ex = dbo.indexExists('STG_NC_DETAIL', 'STG_NC_DETAIL001');
	if @ex < 1
	begin
		CREATE INDEX "STG_NC_DETAIL001" ON STG_NC_DETAIL (HEADER_ID);
	end;
	
	set @ex = dbo.indexExists('STG_NC_HEADER', 'STG_NC_HEADER001');
	if @ex < 1
	begin
		CREATE INDEX "STG_NC_HEADER001" ON STG_NC_HEADER (BUSINESS_UNIT, R_STATUS, TRANS_TYPE);
	end;
	
	set @ex = dbo.indexExists('STG_OPERATION', 'STG_OPERATION001');
	if @ex < 1
	begin
		CREATE INDEX "STG_OPERATION001" ON STG_OPERATION (BUSINESS_UNIT, R_STATUS, TRANS_TYPE);
	end;
	
	set @ex = dbo.indexExists('STG_PERSONNEL', 'STG_PERSONNEL001');
	if @ex < 1
	begin
		CREATE INDEX "STG_PERSONNEL001" ON STG_PERSONNEL (DFLT_BUSINESS_UNIT, R_STATUS, TRANS_TYPE);
	end;
	
	set @ex = dbo.indexExists('STG_PERSONNEL_BUM', 'STG_PERSONNEL_BUM001');
	if @ex < 1
	begin
		CREATE INDEX "STG_PERSONNEL_BUM001" ON STG_PERSONNEL_BUM (PERSONNEL_ID, LOGIN_ID, R_STATUS);
	end;
	
	set @ex = dbo.indexExists('STG_PERSONNEL_BUM_JOB', 'STG_PERSONNEL_BUM_JOB001');
	if @ex < 1
	begin
		CREATE INDEX "STG_PERSONNEL_BUM_JOB001" ON STG_PERSONNEL_BUM_JOB (BUSINESS_UNIT, PERSONNEL_ID, R_STATUS);
	end;
	
	
	set @ex = dbo.indexExists('SR_LETTER_DISTRIBUTION', 'SR_LETTER_DISTRIBUTION002');
	if @ex < 1
	begin
		CREATE INDEX "SR_LETTER_DISTRIBUTION002" ON SR_LETTER_DISTRIBUTION (BUSINESS_UNIT, DISTRIBUTION_NAME, R_STATUS);
	end;
	
	set @ex = dbo.indexExists('SR_MEMO_TEXT', 'SR_MEMO_TEXT002');
	if @ex < 1
	begin
		CREATE INDEX "SR_MEMO_TEXT002" ON SR_MEMO_TEXT (BUSINESS_UNIT, MTSN, R_STATUS);
	end;
	
	set @ex = dbo.indexExists('SR_NC_SCALE', 'SR_NC_SCALE002');
	if @ex < 1
	begin
		CREATE INDEX "SR_NC_SCALE002" ON SR_NC_SCALE (BUSINESS_UNIT, NC_DISPOSITION);
	end;
	
	set @ex = dbo.indexExists('SR_P_CODES_HIST', 'SR_P_CODES_HIST002');
	if @ex < 1
	begin
		CREATE INDEX "SR_P_CODES_HIST002" ON SR_P_CODES_HIST (BUSINESS_UNIT, PRODESS_CODE, SUPPLIER_NUMBER, SITE_CODE);
	end;
	
		set @ex = dbo.indexExists('SR_PART_NUMBER_STATUS_AUDIT_HIST', 'SR_PART_NUMBER_STATUS_AUDIT_HIST002');
	if @ex < 1
	begin
		CREATE INDEX "SR_PART_NUMBER_STATUS_AUDIT_HIST002" ON SR_PART_NUMBER_STATUS_AUDIT_HIST (BUSINESS_UNIT, SUPPLIER_NUMBER, SITE_CODE, HOST_ORGANIZATION);
	end;
	
	set @ex = dbo.indexExists('SR_PN_CERT_AUDIT', 'SR_PN_CERT_AUDIT001');
	if @ex < 1
	begin
		CREATE INDEX "SR_PN_CERT_AUDIT001" ON SR_PN_CERT_AUDIT (BUSINESS_UNIT, SUPPLIER_NUMBER, PART_NUMBER, SITE_CODE, HOST_ORGANIZATION);
	end;
	
	
	set @ex = dbo.indexExists('SR_PN_CERT_AUDIT', 'SR_PN_CERT_AUDIT002');
	if @ex < 1
	begin
		CREATE INDEX "SR_PN_CERT_AUDIT002" ON SR_PN_CERT_AUDIT (BUSINESS_UNIT, PART_NUMBER);
	end;
	
	set @ex = dbo.indexExists('SR_QIC_CODES', 'SR_QIC_CODES002');
	if @ex < 1
	begin
		CREATE INDEX "SR_QIC_CODES002" ON SR_QIC_CODES (BUSINESS_UNIT, R_STATUS);
	end;
	
	set @ex = dbo.indexExists('SR_QIC_RANKS', 'SR_QIC_RANKS001');
	if @ex < 1
	begin
		CREATE INDEX "SR_QIC_RANKS001" ON SR_QIC_RANKS (BUSINESS_UNIT, SUPPLIER_NUMBER);
	end;
	
	
	set @ex = dbo.indexExists('SR_QIC_RANKS', 'SR_QIC_RANKS002');
	if @ex < 1
	begin
		CREATE INDEX "SR_QIC_RANKS002" ON SR_QIC_RANKS (BUSINESS_UNIT, QIC_CODE);
	end;
	
	set @ex = dbo.indexExists('SR_RECEIVER', 'SR_RECEIVER004');
	if @ex < 1
	begin
		CREATE INDEX "SR_RECEIVER004" ON SR_RECEIVER (BUSINESS_UNIT, SR_RECEIVER_ID, R_STATUS);
	end;
	
	
	set @ex = dbo.indexExists('SR_RECEIVER', 'SR_RECEIVER005');
	if @ex < 1
	begin
		CREATE INDEX "SR_RECEIVER005" ON SR_RECEIVER (BUSINESS_UNIT, RECEIVER_NUM, R_STATUS);
	end;

	set @ex = dbo.indexExists('SR_SETUP', 'SR_SETUP002');
	if @ex < 1
	begin
		CREATE INDEX "SR_SETUP002" ON SR_SETUP (BUSINESS_UNIT, SR_SETUP_PK, SR_CATEGORY, SR_CATEGORY_REV);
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