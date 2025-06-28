/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 06/16/2021
   versions: 10.0.0.16
      issue: TWJ-1016
       desc: New History Table G_VENDOR_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210616a'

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

  set @ex = dbo.tableExists('G_VENDOR_HIST');
  if @ex < 1
	begin
    CREATE TABLE dbo.G_VENDOR_HIST
    (
      V_NUMBER nvarchar(30) NOT NULL,
      V_NAME nvarchar(80) NULL,
      V_STATUS nvarchar(3) NOT NULL,
      V_LAST_REC datetime NULL,
      V_BUSS_CODE nvarchar(3) NULL,
      V_LABOR_TYPE nvarchar(3) NULL,
      V_QUALITY_RATE nvarchar(3) NULL,
      V_DELIVER_RATE nvarchar(3) NULL,
      V_PRICE_RATE nvarchar(3) NULL,
      V_OTHER_RATE nvarchar(3) NULL,
      V_OVERALL numeric(12,2) NULL,
      V_OVERALL3 numeric(12,2) NULL,
      V_OVERALL12 numeric(12,2) NULL,
      V_QUALITY numeric(12,2) NULL,
      V_QUALITY3 numeric(12,2) NULL,
      V_QUALITY12 numeric(12,2) NULL,
      V_PERCENT_GOAL numeric(12,2) NULL,
      V_NUMBER_GOAL numeric(12,2) NULL,
      V_TYPE nvarchar(25) NULL,
      SUPPLIER_MTSN numeric(10,0) NULL,
      DOCK_DATE datetime NULL,
      R_STATUS nvarchar(1) DEFAULT 'A' NOT NULL,
      RATEMONTH numeric(10,0) NULL,
      RATEYEAR numeric(10,0) NULL,
      V_BUSS_TYPE nvarchar(4) NULL,
      ACTIVITY nvarchar(1) NULL,
      V_OVERALL6 numeric(12,2) NULL,
      V_QUALITY6 numeric(12,2) NULL,
      BUSINESS_UNIT nvarchar(3) NOT NULL,
      ATTACHMENT_GRP numeric(10,0) NOT NULL,
      SR_CATEGORY nvarchar(30) NOT NULL,
      PO_YR_TO_DATE_AMT numeric(15,4) NULL,
      PYMNT_YR_TO_DATE_AMT numeric(15,4) NULL,
      PREVS_YR_PO_TOTAL_AMT numeric(15,4) NULL,
      SUPPLIER_STATUS nvarchar(20) NOT NULL,
      APPLIES_TO_FRACAS nvarchar(1) NOT NULL,
      PARENT_V_NUMBER nvarchar(30) NULL,
      ISSUING_AGENCY_CODE nvarchar(3) NULL,
      ENTERPRISE_IDENTIFIER nvarchar(10) NULL,
      FROM_HOST nvarchar(1) NOT NULL,
      HOST_MRP_TYPE nvarchar(12) NULL,
      HOST_ORGANIZATION nvarchar(10) NULL,
      HOST_LAST_IMPORT_DATE datetime NULL,
      DATE_LAST_LOGIN datetime NULL,
      TOOL_MFG_ONLY nvarchar(1) NOT NULL,
      G_VENDOR_PK numeric(10,0) NOT NULL,
      SUBTIER_TYPE nvarchar(1) DEFAULT 'P' NOT NULL,
      RI_ACTIVITY nvarchar(1) NULL,
      PO_ACTIVITY nvarchar(1) NULL,
      NC_ACTIVITY nvarchar(1) NULL,
      G_VENDOR_HIST_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
      SUPPLIER_REVISION numeric(10,0) NOT NULL,
      DATE_MODIFIED datetime NULL,
      WHO_MODIFIED nvarchar(8) NULL,
      CONSTRAINT G_VENDOR_HIST_PK PRIMARY KEY (G_VENDOR_HIST_PK)
    );
    CREATE UNIQUE INDEX G_VENDOR_HIST001 ON G_VENDOR_HIST (V_NUMBER ASC, BUSINESS_UNIT ASC, SUPPLIER_REVISION DESC);
  end;

  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go