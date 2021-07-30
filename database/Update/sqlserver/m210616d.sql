/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 06/16/2021
   versions: 10.0.0.16
      issue: TWJ-1016
       desc: Create table (if does not exist, as no hbm was there before) and index for existing audti trail table: SR_PART_NUMBER_STATUS_AUDIT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210616d'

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

  set @ex = dbo.tableExists('SR_PART_NUMBER_STATUS_AUDIT');
  if @ex < 1
	begin
    CREATE TABLE dbo.SR_PART_NUMBER_STATUS_AUDIT
    (
      SUPPLIER_NUMBER nvarchar(30) NOT NULL,
      PART_NUMBER nvarchar(50) NOT NULL,
      SUPPLIER_STATUS nvarchar(20) NOT NULL,
      SITE_CODE nvarchar(15) NOT NULL,
      WHO_MODIFIED nvarchar(8) NOT NULL,
      DATE_MODIFIED datetime NOT NULL,
      HOST_MRP_TYPE nvarchar(12) NULL,
      HOST_ORGANIZATION nvarchar(10) NULL,
      HOST_LAST_IMPORT_DATE datetime NULL,
      BUSINESS_UNIT nvarchar(3) NOT NULL,
      UPDATE_TYPE nvarchar(10) NOT NULL,
      EFFECTIVE_FROM datetime NULL,
      EFFECTIVE_TO datetime NULL,
      SR_PART_NUM_STATUS_AUDIT_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
      CONSTRAINT SR_PART_NUM_STATUS_AUDIT_PK PRIMARY KEY (SR_PART_NUM_STATUS_AUDIT_PK)
    )
  end;

	set @ex = dbo.indexExists('SR_PART_NUMBER_STATUS_AUDIT', 'SR_PART_NUMBER_STATUS_AUDIT01');
	if @ex < 1
	begin
		CREATE INDEX SR_PART_NUMBER_STATUS_AUDIT01 ON SR_PART_NUMBER_STATUS_AUDIT (SUPPLIER_NUMBER, SITE_CODE, BUSINESS_UNIT);
	end;
  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go