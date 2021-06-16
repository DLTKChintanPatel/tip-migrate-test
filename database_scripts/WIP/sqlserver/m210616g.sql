/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 06/16/2021
   versions: 10.0.0.16
      issue: TWJ-1016
       desc: New History Table G_VENDOR_REPORT_SETUP_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210616g'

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
  --            Put all SQL statements here
  -- ----------------------------------------------------------------------

  set @ex = dbo.tableExists('G_VENDOR_REPORT_SETUP_HIST');
  if @ex < 1
    begin
    CREATE TABLE dbo.G_VENDOR_REPORT_SETUP_HIST
    (
      SUPPLIER nvarchar(30) NOT NULL,
      SITE_CODE nvarchar(15) NOT NULL,
      BUSINESS_UNIT nvarchar(3) NOT NULL,
      R_STATUS nvarchar(1) NOT NULL,
      V_QUAL_FIRST nvarchar(20) NULL,
      V_QUAL_LAST nvarchar(30) NULL,
      V_QUAL_EMAIL nvarchar(100) NULL,
      DLVR_PRFM_TRGT numeric(12,2) NULL,
      QLTY_PRFM_TRGT numeric(12,2) NULL,
      LETTER_GROUP nvarchar(3) NULL,
      DEST_BY_PRINTER nvarchar(1) NOT NULL,
      DEST_BY_EMAIL nvarchar(1) NOT NULL,
      DEST_BY_FAX nvarchar(1) NOT NULL,
      USE_ALERT_RATING nvarchar(1) NOT NULL,
      RATING_ALERT_USER nvarchar(8) NULL,
      ALERT_RATING_PERCNT numeric(12,2) NULL,
      ALERT_USE_RATE nvarchar(3) NOT NULL,
      SUPPLIER_REVISION numeric(10,0) NOT NULL,
      G_VENDOR_REPORT_SETUP_PK numeric(10,0) NOT NULL,
      G_VENDOR_REPORT_SETUP_HIST_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
      CONSTRAINT G_VENDOR_REPORT_SETUP_HIST_PK PRIMARY KEY (G_VENDOR_REPORT_SETUP_HIST_PK)
    );
  end;

  set @ex = dbo.indexExists('G_VENDOR_REPORT_SETUP_HIST', 'G_VENDOR_REPORT_SETUP_HIST001');
	if @ex < 1
	begin
        CREATE INDEX G_VENDOR_REPORT_SETUP_HIST001 ON G_VENDOR_REPORT_SETUP_HIST (SUPPLIER, SITE_CODE, BUSINESS_UNIT, G_VENDOR_REPORT_SETUP_PK, SUPPLIER_REVISION);
	end;

  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go