/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 10/12/2022
   versions: 10.0.0.17
      issue: TWJ-8214
       desc: Add new row LOCATION_CODE, STORAGE_LOCATION_ASSET_NUMBER, and STOCK_ROOM_LOCATION in Q_FIELD, Q_TYPE_FIELDS, and Q_TYPE_QUICKFIELD table for 
		     TCM_TRANSACTION and TCM_INVENTORY.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @maxIndex int
DECLARE @qfieldID int
select @filename = 'm221012d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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

	
	SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'TCM_VIEW_TRANS_INFO_GROUP' AND DISPLAY_KEY = 'LOCATION_CODE';
	IF @cnt < 1
    BEGIN
	  SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (@maxIndex + 1, 'LOCATION_CODE', 'TCM_VIEW_TRANS_INFO_GROUP', 'text', 'TCM_TRANSACTION.LOCATION_CODE', 'T');
    End;
	

	SELECT @qfieldID = ID FROM Q_FIELD WHERE GROUPING_KEY = 'TCM_VIEW_TRANS_INFO_GROUP' AND DISPLAY_KEY = 'LOCATION_CODE';
    SELECT @cnt = count(1) from Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_VIEW_TRANS' AND Q_FIELD_ID = @qfieldID;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
      VALUES ('TCM_VIEW_TRANS', @qfieldID, 22, 'text', NULL, NULL);
    End;
	
	SELECT @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'TCM_VIEW_TRANS' and q_field_id = @qfieldID;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('TCM_VIEW_TRANS', @qfieldID, 7, 'text', NULL, NULL);
    END;
	
	SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'TCM_VIEW_TRANS_INFO_GROUP' AND DISPLAY_KEY = 'STORAGE_LOCATION_ASSET_NUMBER';
	IF @cnt < 1
    BEGIN
	  SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (@maxIndex + 1, 'STORAGE_LOCATION_ASSET_NUMBER', 'TCM_VIEW_TRANS_INFO_GROUP', 'text', 'TCM_TRANSACTION.TOOL_NUM', 'T');
    End;
	
	
	SELECT @qfieldID = ID FROM Q_FIELD WHERE GROUPING_KEY = 'TCM_VIEW_TRANS_INFO_GROUP' AND DISPLAY_KEY = 'STORAGE_LOCATION_ASSET_NUMBER';
    SELECT @cnt = count(1) from Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_VIEW_TRANS' AND Q_FIELD_ID = @qfieldID;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
      VALUES ('TCM_VIEW_TRANS', @qfieldID, 23, 'text', 'storageLocMRU', NULL);
    End;
	
	SELECT @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'TCM_VIEW_TRANS' and q_field_id = @qfieldID;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('TCM_VIEW_TRANS', @qfieldID, 8, 'text', 'storageLocMRU', NULL);
    END;
	
	SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'TCM_VIEW_TRANS_INFO_GROUP' AND DISPLAY_KEY = 'STOCK_ROOM_LOCATION';
	IF @cnt < 1
    BEGIN
	  SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (@maxIndex + 1, 'STOCK_ROOM_LOCATION', 'TCM_VIEW_TRANS_INFO_GROUP', 'text', 'TCM_TRANSACTION.STOCK_ROOM_LOCATION', 'T');
    End;
	
	
	SELECT @qfieldID = ID FROM Q_FIELD WHERE GROUPING_KEY = 'TCM_VIEW_TRANS_INFO_GROUP' AND DISPLAY_KEY = 'STOCK_ROOM_LOCATION';
    SELECT @cnt = count(1) from Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_VIEW_TRANS' AND Q_FIELD_ID = @qfieldID;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
      VALUES ('TCM_VIEW_TRANS', @qfieldID, 24, 'text', NULL, NULL);
    End;
	
	SELECT @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'TCM_VIEW_TRANS' and q_field_id = @qfieldID;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('TCM_VIEW_TRANS', @qfieldID, 9, 'text', NULL, NULL);
    END;
		
	
	
	
	SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'TCM_INFO_GROUP' AND DISPLAY_KEY = 'LOCATION_CODE';
	IF @cnt < 1
    BEGIN
	  SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (@maxIndex + 1, 'LOCATION_CODE', 'TCM_INFO_GROUP', 'text', 'TCM_INVENTORY.LOCATION_CODE', 'T');
    End;
	
	SELECT @qfieldID = ID FROM Q_FIELD WHERE GROUPING_KEY = 'TCM_INFO_GROUP' AND DISPLAY_KEY = 'LOCATION_CODE';
    SELECT @cnt = count(1) from Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM' AND Q_FIELD_ID = @qfieldID;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
      VALUES ('TCM', @qfieldID, 24, 'text', NULL, NULL);
    End;
	
	SELECT @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'TCM' and q_field_id = @qfieldID;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('TCM', @qfieldID, 6, 'text', NULL, NULL);
    END;
	
	
	SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'TCM_INFO_GROUP' AND DISPLAY_KEY = 'STORAGE_LOCATION_ASSET_NUMBER';
	IF @cnt < 1
    BEGIN
	  SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (@maxIndex + 1, 'STORAGE_LOCATION_ASSET_NUMBER', 'TCM_INFO_GROUP', 'text', 'TCM_INVENTORY.TOOL_NUM', 'T');
    End;
	
	SELECT @qfieldID = ID FROM Q_FIELD WHERE GROUPING_KEY = 'TCM_INFO_GROUP' AND DISPLAY_KEY = 'STORAGE_LOCATION_ASSET_NUMBER';
    SELECT @cnt = count(1) from Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM' AND Q_FIELD_ID = @qfieldID;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
      VALUES ('TCM', @qfieldID, 25, 'text', 'storageLocMRU', NULL);
    End;
	
	SELECT @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'TCM' and q_field_id = @qfieldID;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('TCM', @qfieldID, 7, 'text', 'storageLocMRU', NULL);
    END;
	
	
	SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'TCM_INFO_GROUP' AND DISPLAY_KEY = 'STOCK_ROOM_LOCATION';
	IF @cnt < 1
    BEGIN
	  SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (@maxIndex + 1, 'STOCK_ROOM_LOCATION', 'TCM_INFO_GROUP', 'text', 'TCM_INVENTORY.STOCK_ROOM_LOCATION', 'T');
    End;
	
	SELECT @qfieldID = ID FROM Q_FIELD WHERE GROUPING_KEY = 'TCM_INFO_GROUP' AND DISPLAY_KEY = 'STOCK_ROOM_LOCATION';
    SELECT @cnt = count(1) from Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM' AND Q_FIELD_ID = @qfieldID;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
      VALUES ('TCM', @qfieldID, 26, 'text', NULL, NULL);
    End;
	
	SELECT @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'TCM' and q_field_id = @qfieldID;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('TCM', @qfieldID, 8, 'text', NULL, NULL);
    END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
