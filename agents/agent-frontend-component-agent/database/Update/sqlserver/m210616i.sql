/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 06/16/2021
   versions: 10.0.0.16
      issue: TWJ-1016
       desc: New History Table SR_VENDOR_RATE_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210616i'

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

  set @ex = dbo.tableExists('SR_VENDOR_RATE_HIST');
  if @ex < 1
    begin
    CREATE TABLE dbo.SR_VENDOR_RATE_HIST
    (
      V_NUMBER nvarchar(30) NOT NULL,
      R_YR numeric(10,0) NOT NULL,
      R_MNT numeric(10,0) NOT NULL,
      ACTIVITY nvarchar(1) NULL,
      B_C numeric(12,2) NULL,
      L_T numeric(12,2) NULL,
      Q_R numeric(12,2) NULL,
      D_R numeric(12,2) NULL,
      P_R numeric(12,2) NULL,
      O_R numeric(12,2) NULL,
      QTY_ACC numeric(14,4) NULL,
      QTY_REJ numeric(14,4) NULL,
      QTY_TOTAL numeric(14,4) NULL,
      QTY_PERCENT_ACC numeric(12,2) NULL,
      LOT_ACC numeric(12,2) NULL,
      LOT_REJ numeric(12,2) NULL,
      LOT_PERCENT_ACC numeric(12,2) NULL,
      QTY_EARLY numeric(14,4) NULL,
      QTY_LATE numeric(14,4) NULL,
      PERCENT_EARLY numeric(12,2) NULL,
      PERCENT_LATE numeric(12,2) NULL,
      RI_DELIVERY numeric(12,2) NULL,
      RI_QUALITY numeric(12,2) NULL,
      NC_QTY numeric(12,2) NULL,
      NC_QTY_PCS numeric(14,4) NULL,
      NC_QTY_PROD numeric(12,2) NULL,
      NC_QTY_PCS_PROD numeric(14,4) NULL,
      NC_RECEIVING numeric(12,2) NULL,
      NC_PRODUCTION numeric(12,2) NULL,
      CA_LATE_ACTION numeric(12,2) NULL,
      CA_LATE_RESPONSE numeric(12,2) NULL,
      CA_TOTAL numeric(12,2) NULL,
      CA_RATE numeric(12,2) NULL,
      Q_OVERALL numeric(12,2) NULL,
      Q_3_MONTH numeric(12,2) NULL,
      Q_12_MONTH numeric(12,2) NULL,
      OVERALL numeric(12,2) NULL,
      O_3_MONTH numeric(12,2) NULL,
      O_12_MONTH numeric(12,2) NULL,
      LOT_EARLY numeric(12,2) NULL,
      LOT_LATE numeric(12,2) NULL,
      LOT_TOTAL numeric(12,2) NULL,
      O_6_MONTH numeric(12,2) NULL,
      Q_6_MONTH numeric(12,2) NULL,
      BUSINESS_UNIT nvarchar(3) NOT NULL,
      CA_PENALTY numeric(12,2) NULL,
      SR_CATEGORY nvarchar(30) NOT NULL,
      SR_CATEGORY_REV numeric(10,0) NOT NULL,
      SITE_CODE nvarchar(15) NULL,
      R_STATUS nvarchar(1) DEFAULT 'A' NOT NULL,
      SUPPLIER_REVISION numeric(10,0) NOT NULL,
      SR_VENDOR_RATE_PK numeric(10,0) NOT NULL,
      SR_VENDOR_RATE_HIST_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
      CONSTRAINT SR_VENDOR_RATE_HIST_PK PRIMARY KEY (SR_VENDOR_RATE_HIST_PK)
    );
  end;

  set @ex = dbo.indexExists('SR_VENDOR_RATE_HIST', 'SR_VENDOR_RATE_HIST001');
	if @ex < 1
	begin
    CREATE INDEX SR_VENDOR_RATE_HIST001 ON SR_VENDOR_RATE_HIST (V_NUMBER, SITE_CODE, BUSINESS_UNIT, SR_VENDOR_RATE_PK, SUPPLIER_REVISION);
	end;

  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go