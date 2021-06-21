/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 06/16/2021
   versions: 10.0.0.16
      issue: TWJ-1016
       desc: Create new history extension table SR_PART_NUM_STATUS_AUDIT_EXT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210616e'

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

  set @ex = dbo.tableExists('SR_PART_NUM_STATUS_AUDIT_EXT');
  if @ex < 1
	begin
    CREATE TABLE dbo.SR_PART_NUM_STATUS_AUDIT_EXT (
			SR_PART_NUMBER_STATUS_PK NUMERIC(10,0) NOT NULL,
			SR_PART_NUM_STATUS_AUDIT_PK NUMERIC(10,0) NOT NULL,
      SUPPLIER_REVISION NUMERIC(10,0) NOT NULL,
      USES_SUB_TIER_SUPPLIERS NVARCHAR(1),
			CONSTRAINT SR_PART_NUM_STAT_AUDIT_EXT_PK PRIMARY KEY (SR_PART_NUM_STATUS_AUDIT_PK)
		);
    CREATE INDEX SR_PART_NUM_STATUS_AUDIT_EXT01 ON SR_PART_NUM_STATUS_AUDIT_EXT (SR_PART_NUMBER_STATUS_PK, SUPPLIER_REVISION);
  end;

  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go