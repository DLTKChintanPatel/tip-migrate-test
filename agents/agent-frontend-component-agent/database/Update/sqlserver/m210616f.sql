/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 06/16/2021
   versions: 10.0.0.16
      issue: TWJ-1016
       desc: New History Table G_VENDOR_SITES_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210616f'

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

  set @ex = dbo.tableExists('G_VENDOR_SITES_HIST');
  if @ex < 1
    begin
    CREATE TABLE dbo.G_VENDOR_SITES_HIST
    (
      V_NUMBER nvarchar(30) NOT NULL,
      SITE_CODE nvarchar(15) NOT NULL,
      BUSINESS_UNIT nvarchar(3) NOT NULL,
      ADD1 nvarchar(80) NULL,
      ADD2 nvarchar(80) NULL,
      ADD3 nvarchar(80) NULL,
      CITY nvarchar(30) NULL,
      STATE nvarchar(2) NULL,
      ZIP nvarchar(20) NULL,
      PROVINCE nvarchar(25) NULL,
      COUNTY nvarchar(25) NULL,
      COUNTRY nvarchar(30) NULL,
      PHONE nvarchar(32) NULL,
      FAX nvarchar(32) NULL,
      WWW nvarchar(80) NULL,
      CONTACT1 nvarchar(80) NULL,
      CONTACT1_PHONE nvarchar(32) NULL,
      CONTACT1_EMAIL nvarchar(100) NULL,
      CONTACT2 nvarchar(80) NULL,
      CONTACT2_PHONE nvarchar(32) NULL,
      CONTACT2_EMAIL nvarchar(100) NULL,
      USE_FOR_REPORTS nvarchar(1) DEFAULT 'F' NOT NULL,
      R_STATUS nvarchar(1) DEFAULT 'A' NOT NULL,
      ADD4 nvarchar(35) NULL,
      ADD5 nvarchar(35) NULL,
      ADD6 nvarchar(35) NULL,
      V_NAME_2 nvarchar(80) NULL,
      HOST_SITE_ID nvarchar(40) NULL,
      IAC_D_CAGE_CODE nvarchar(1) NOT NULL,
      IAC_LB_ANSI_TI_220 nvarchar(1) NOT NULL,
      IAC_LD_DO_DAAC nvarchar(1) NOT NULL,
      IAC_LH_EHIBCC nvarchar(1) NOT NULL,
      IAC_UN_DUNS nvarchar(1) NOT NULL,
      IAC_EAN_UCC_0 nvarchar(1) NOT NULL,
      IAC_EAN_UCC_1 nvarchar(1) NOT NULL,
      IAC_EAN_UCC_2 nvarchar(1) NOT NULL,
      IAC_EAN_UCC_3 nvarchar(1) NOT NULL,
      IAC_EAN_UCC_4 nvarchar(1) NOT NULL,
      IAC_EAN_UCC_5 nvarchar(1) NOT NULL,
      IAC_EAN_UCC_6 nvarchar(1) NOT NULL,
      IAC_EAN_UCC_7 nvarchar(1) NOT NULL,
      IAC_EAN_UCC_8 nvarchar(1) NOT NULL,
      IAC_EAN_UCC_9 nvarchar(1) NOT NULL,
      ENTID_D_CAGE_CODE nvarchar(10) NULL,
      ENTID_LB_ANSI_TI_220 nvarchar(10) NULL,
      ENTID_LD_DO_DAAC nvarchar(10) NULL,
      ENTID_LH_EHIBCC nvarchar(10) NULL,
      ENTID_UN_DUNS nvarchar(10) NULL,
      ENTID_EAN_UCC_0 nvarchar(10) NULL,
      ENTID_EAN_UCC_1 nvarchar(10) NULL,
      ENTID_EAN_UCC_2 nvarchar(10) NULL,
      ENTID_EAN_UCC_3 nvarchar(10) NULL,
      ENTID_EAN_UCC_4 nvarchar(10) NULL,
      ENTID_EAN_UCC_5 nvarchar(10) NULL,
      ENTID_EAN_UCC_6 nvarchar(10) NULL,
      ENTID_EAN_UCC_7 nvarchar(10) NULL,
      ENTID_EAN_UCC_8 nvarchar(10) NULL,
      ENTID_EAN_UCC_9 nvarchar(10) NULL,
      CODE_USED_FOR_UID nvarchar(1) NOT NULL,
      G_VENDOR_SITES_PK numeric(10,0) NOT NULL,
      G_VENDOR_SITES_HIST_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
      DEFAULT_INTERNAL_CONTACT1 nvarchar(8) NULL,
      DEFAULT_INTERNAL_CONTACT2 nvarchar(8) NULL,
      BYPASS_FAI_ENGINEERING nvarchar(1) DEFAULT 'F' NOT NULL,
      BYPASS_FAI_MANUFACTURING nvarchar(1) DEFAULT 'F' NOT NULL,
      BYPASS_FAI_REPAIR nvarchar(1) DEFAULT 'F' NOT NULL,
      SUPPLIER_REVISION numeric(10,0) NOT NULL,
      CONSTRAINT G_VENDOR_SITES_HIST_PK PRIMARY KEY (G_VENDOR_SITES_HIST_PK)
    );
  end;

  set @ex = dbo.indexExists('G_VENDOR_SITES_HIST', 'G_VENDOR_SITES_HIST001');
	if @ex < 1
	begin
        CREATE INDEX G_VENDOR_SITES_HIST001 ON G_VENDOR_SITES_HIST (V_NUMBER, SITE_CODE, BUSINESS_UNIT, G_VENDOR_SITES_PK, SUPPLIER_REVISION);
	end;

  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go