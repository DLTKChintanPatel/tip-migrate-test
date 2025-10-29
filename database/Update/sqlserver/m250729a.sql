/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Abhijit Karmakar
       date: 07/29/2025
   versions: 10.19.5
      issue: 2377804
       desc: Add "Date Completed Date" in TM > Trainig Management Management Query Builder Dropdown and Quick Find Dropdown and Grid
 */
DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
SELECT @filename = 'm250729a'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.5';
IF @res = 1
BEGIN
  PRINT 'skipped ' + @filename 
  RETURN
END
ELSE
BEGIN
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

      SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1438;
	    IF @cnt < 1
      BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
		VALUES (1438, 'DATE_COMPLETED', 'TRAIN_CLASS_GROUP', 'date', 'TM_TRAINING_CLASS.DATE_COMPLETED', 'F');
      END;

      SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE='TM_CLS' and Q_FIELD_ID = 1438;
	    IF @cnt < 1
      BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
		VALUES ('TM_CLS', 1438, 21, NULL, NULL, NULL, NULL);
      END;
    
      SELECT @cnt = COUNT(1) FROM Q_TYPE_QUICKFIELD WHERE Q_TYPE='TM_CLS' and Q_FIELD_ID = 1438;
	    IF @cnt < 1
      BEGIN
		INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
		VALUES ('TM_CLS', 1438, 6, NULL, NULL, NULL);
      END;
  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  EXECUTE update_end_step @p_update_filename = @filename;
END
go