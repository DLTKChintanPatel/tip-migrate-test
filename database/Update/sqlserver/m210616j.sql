/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 06/16/2021
   versions: 10.0.0.16
      issue: TWJ-1016
       desc: New History Table G_VENDOR_SURVEY_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210616j'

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

  set @ex = dbo.tableExists('G_VENDOR_SURVEY_HIST');
  if @ex < 1
    begin
    CREATE TABLE dbo.G_VENDOR_SURVEY_HIST
    (
      SUPPLIER nvarchar(30) NOT NULL,
      SITE_CODE nvarchar(15) NOT NULL,
      BUSINESS_UNIT nvarchar(3) NOT NULL,
      SURVEY_LAST datetime NULL,
      SURVEY_NEXT datetime NULL,
      SURVEY_TYPE nvarchar(10) NULL,
      SURVEY_REQ nvarchar(1) NULL,
      SURVEY_BY nvarchar(80) NULL,
      S_FOLLOW_DUE datetime NULL,
      S_FOLLOW_DONE datetime NULL,
      APP_CLASS nvarchar(10) NULL,
      CERTIFICATION_FLAG nvarchar(1) NOT NULL,
      AMSN numeric(10,0) NULL,
      PCNT_MAX_WEIGHTED numeric(7,1) NULL,
      PCNT_PASSED numeric(7,1) NULL,
      SURVEY_MTSN numeric(10,0) NULL,
      ATTACHMENT_GRP numeric(10,0) NOT NULL,
      SKIP_LOT_USE_SUPPLIER nvarchar(1) NOT NULL,
      R_STATUS nvarchar(1) DEFAULT 'A' NOT NULL,
      SUPPLIER_REVISION numeric(10,0) NOT NULL,
      G_VENDOR_SURVEY_PK numeric(10,0) NOT NULL,
      G_VENDOR_SURVEY_HIST_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
      CONSTRAINT G_VENDOR_SURVEY_HIST_PK PRIMARY KEY (G_VENDOR_SURVEY_HIST_PK)
    );
  end;

  set @ex = dbo.indexExists('G_VENDOR_SURVEY_HIST', 'G_VENDOR_SURVEY_HIST001');
	if @ex < 1
	begin
    CREATE INDEX G_VENDOR_SURVEY_HIST001 ON G_VENDOR_SURVEY_HIST (SUPPLIER, SITE_CODE, BUSINESS_UNIT, G_VENDOR_SURVEY_PK, SUPPLIER_REVISION);
	end;

  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go