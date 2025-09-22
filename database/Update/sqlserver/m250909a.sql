/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: TIP Technologies
       date: 09/09/2025
   versions: 10.19.6
      issue: 2420272
       desc: Add “Date Completed” field into Q_Field and Q_TYPE_FIELDS table for In-Process Inspection Module
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm250909a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.6';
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

  BEGIN TRANSACTION;
  
      -- Insert into Q_FIELD table
  SELECT  @ex = count(1) from Q_FIELD where GROUPING_KEY = 'IP_GROUP' And DISPLAY_KEY = 'DATE_INSPECTION_COMPLETED';
		if @ex < 1
	BEGIN

  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
  SELECT
      ISNULL(MAX(ID), 0) + 1 as ID,
      'DATE_INSPECTION_COMPLETED' as DISPLAY_KEY,
      'IP_GROUP' as GROUPING_KEY,
      'date' as Q_OP_GROUP_NAME,
      'IP_RECORD.DATE_COMPLETED' as DB_FIELD,
      'F' as FORCE_UPPER
  FROM Q_FIELD
  WHERE ID < 100000;
  END;
  -- Insert into Q_TYPE_FIELDS table
 BEGIN
  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
  SELECT
      'IP' as Q_TYPE,
      qf.ID as Q_FIELD_ID,
      ISNULL(MAX(qtf.Q_ORDER), 0) + 1 as Q_ORDER,
      'IP_GROUP' as GROUPING_KEY,
      'date' as Q_OP_GROUP_NAME,
      NULL as MRU_NAME,
      NULL as MODAL_NAME
  FROM Q_FIELD qf
  CROSS JOIN Q_TYPE_FIELDS qtf
  WHERE qf.DISPLAY_KEY = 'DATE_INSPECTION_COMPLETED'
    AND qtf.Q_TYPE = 'IP'
    AND NOT EXISTS (
        SELECT 1
        FROM Q_TYPE_FIELDS qtf2
        WHERE qtf2.Q_TYPE = 'IP'
        AND qtf2.Q_FIELD_ID = qf.ID
    )
  GROUP BY qf.ID;
 END;
  COMMIT TRANSACTION;
    
    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go