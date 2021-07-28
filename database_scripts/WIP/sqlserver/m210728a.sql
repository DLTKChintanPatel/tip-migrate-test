/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/28/2021
   versions: 10.0.0.16
      issue: TWJ-2849
       desc: Migrate SR_QIC_RANKS records to SR_QIC_RANKS_AUDIT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210728a'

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

  set @ex = dbo.tableExists('SR_QIC_RANKS_AUDIT');
  if @ex > 0
	begin
    INSERT INTO dbo.SR_QIC_RANKS_AUDIT
      (SUPPLIER_NUMBER, QIC_CODE, QIC_WEIGHT, QIC_RANK, BUSINESS_UNIT, SR_CATEGORY, SITE_CODE, COMMENTS_MTSN, ATTACHMENT_GRP, REVISED_BY, DATE_REVISED, REVISION)
    SELECT mainTable.SUPPLIER_NUMBER, mainTable.QIC_CODE, mainTable.QIC_WEIGHT, mainTable.QIC_RANK, mainTable.BUSINESS_UNIT, mainTable.SR_CATEGORY, mainTable.SITE_CODE, mainTable.COMMENTS_MTSN, mainTable.ATTACHMENT_GRP, 'system', GETDATE(), mainTable.REVISION
    FROM SR_QIC_RANKS mainTable
    LEFT JOIN SR_QIC_RANKS_AUDIT auditTable ON mainTable.SUPPLIER_NUMBER = auditTable.SUPPLIER_NUMBER 
      AND mainTable.QIC_CODE = auditTable.QIC_CODE
      AND mainTable.SR_CATEGORY = auditTable.SR_CATEGORY 
      AND mainTable.SITE_CODE = auditTable.SITE_CODE
      AND mainTable.BUSINESS_UNIT = auditTable.BUSINESS_UNIT
      AND mainTable.REVISION = auditTable.REVISION
    WHERE auditTable.REVISION IS NULL;
  end;

  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
