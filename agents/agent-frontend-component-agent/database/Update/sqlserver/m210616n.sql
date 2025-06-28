/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 06/16/2021
   versions: 10.0.0.16
      issue: TWJ-1016
       desc: New History Table G_DM_VENDOR_REL_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210616n'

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

  set @ex = dbo.tableExists('G_DM_VENDOR_REL_HIST');
  if @ex < 1
	begin
    CREATE TABLE dbo.G_DM_VENDOR_REL_HIST
    (
      DMSN numeric(10,0) NOT NULL,
      SUPPLIER nvarchar(30) NOT NULL,
      SITE_CODE nvarchar(15) NOT NULL,
      BUSINESS_UNIT nvarchar(3) NOT NULL,
      WHO_MODIFIED nvarchar(8) NULL,
      DATE_MODIFIED datetime NULL,
      DMSN_BUSINESS_UNIT nvarchar(3) NULL,
      G_DM_VENDOR_REL_PK numeric(10,0) NOT NULL,
      G_DM_VENDOR_REL_HIST_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
      SUPPLIER_REVISION numeric(10,0) NOT NULL,
      R_STATUS nvarchar(1) NOT NULL,
      CONSTRAINT G_DM_VENDOR_REL_HIST_PK PRIMARY KEY (G_DM_VENDOR_REL_HIST_PK)
    );
    CREATE INDEX G_DM_VENDOR_REL_HIST001 ON G_DM_VENDOR_REL_HIST (SUPPLIER, SITE_CODE, BUSINESS_UNIT, G_DM_VENDOR_REL_PK, SUPPLIER_REVISION);
  end;

  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go