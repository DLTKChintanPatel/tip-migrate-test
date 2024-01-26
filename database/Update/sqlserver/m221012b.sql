/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/12/2022
   versions: 10.0.0.17
   issue: TWJ-8108
   desc: Add new elements in Q_FIELD, Q_TYPE_FIELDS, Q_TYPE_QUICKFIELD, Q_CHOICE, Q_OPERATION, Q_OP_GROUP table
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int

select @filename = 'm221012b'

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

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1360;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) 
        values (1360,'COMMON_STOCK_FLAG','TCM_HOST_INV_INFO_GROUP','yesNo','G_LOT_TRANSACTIONS.COMMON_STOCK_FL');
    END;

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1361;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) 
        values (1361,'COM_STOCK_INVENTORY_ABBREVIATIONS','TCM_HOST_INV_INFO_GROUP','text','G_LOT_TRANSACTIONS.COM_STOCK_INV');
    END;


    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1362;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) 
        values (1362,'EXPIRATION_DATE','TCM_HOST_INV_INFO_GROUP','date','G_LOT_TRANSACTIONS.EXPIRATION_DATE');
    END;

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1363;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) 
        values (1363,'HOST_LAST_IMPORT_DATE','TCM_HOST_INV_INFO_GROUP','date','G_LOT_TRANSACTIONS.HOST_LAST_IMPORT_DATE');
    END;

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1364;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) 
        values (1364,'HOST_ORGANIZATION','TCM_HOST_INV_INFO_GROUP','text','G_LOT_TRANSACTIONS.HOST_ORGANIZATION');
    END;

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1365;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) 
        values (1365,'INVENTORY_ABBREVIATIONS','TCM_HOST_INV_INFO_GROUP','text','G_LOT_TRANSACTIONS.INV_ABREV');
    END;

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1366;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) 
        values (1366,'LOCATION_DESCRIPTION','TCM_HOST_INV_INFO_GROUP','text','G_LOT_TRANSACTIONS.LOCATION_DESCRIPTION');
    END;

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1367;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) 
        values (1367,'LOCATOR','TCM_HOST_INV_INFO_GROUP','text','G_LOT_TRANSACTIONS.LOCATOR');
    END;

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1368;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) 
        values (1368,'LOCATOR_ID','TCM_HOST_INV_INFO_GROUP','text','G_LOT_TRANSACTIONS.LOCATOR_ID');
    END;

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1369;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) 
        values (1369,'LOT_NUMBER','TCM_HOST_INV_INFO_GROUP','text','G_LOT_TRANSACTIONS.LOT_NUMBER');
    END;

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1370;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD, FORCE_UPPER) 
        values (1370,'PART_NUMBER','TCM_HOST_INV_INFO_GROUP','text','G_LOT_TRANSACTIONS.PART_NUMBER', 'T');
    END;


    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1371;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) 
        values (1371,'PART_DESCRIPTION','TCM_HOST_INV_INFO_GROUP','text','G_LOT_TRANSACTIONS.PART_DESC');
    END;


    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1372;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD, FORCE_UPPER) 
        values (1372,'PART_REVISION','TCM_HOST_INV_INFO_GROUP','text','G_LOT_TRANSACTIONS.PART_REVISION', 'T');
    END;

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1373;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) 
        values (1373,'PLANNING_GROUP','TCM_HOST_INV_INFO_GROUP','text','G_LOT_TRANSACTIONS.PLANNING_GROUP');
    END;

     SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1374;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) 
        values (1374,'PROJECT_ID','TCM_HOST_INV_INFO_GROUP','number','G_LOT_TRANSACTIONS.PROJECT_ID');
    END;

     SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1375;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) 
        values (1375,'RACK','TCM_HOST_INV_INFO_GROUP','text','G_LOT_TRANSACTIONS.RACK');
    END;


     SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1376;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) 
        values (1376,'RAW_INVENTORY_ABBREVIATIONS','TCM_HOST_INV_INFO_GROUP','text','G_LOT_TRANSACTIONS.RAW_INV');
    END;

     SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1377;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) 
        values (1377,'ROW','TCM_HOST_INV_INFO_GROUP','text','G_LOT_TRANSACTIONS.\"ROW\"');
    END;

     SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1378;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) 
        values (1378,'SUB_INVENTORY_ABBREVIATIONS','TCM_HOST_INV_INFO_GROUP','text','G_LOT_TRANSACTIONS.SUB_INV');
    END;

    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1379;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) 
        values (1379,'QUANTITY','TCM_HOST_INV_INFO_GROUP','number','G_LOT_TRANSACTIONS.TRANSACTION_QUANTITY');
    END;


    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1380;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) 
        values (1380,'UNIT_OF_MEASURE','TCM_HOST_INV_INFO_GROUP','text','G_LOT_TRANSACTIONS.UNIT_OF_MEASURE');
    END;

       SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1381;
    IF @cnt < 1
    BEGIN
        Insert into Q_FIELD (ID,DISPLAY_KEY,GROUPING_KEY,Q_OP_GROUP_NAME,DB_FIELD) 
        values (1381,'WAREHOUSE','TCM_HOST_INV_INFO_GROUP','text','G_LOT_TRANSACTIONS.WAREHOUSE');
    END;
     


        --  Enter  values in Q_TYPE_FIELDS

    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1360;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) 
            values ('TCM_HOST_INV', 1360, 1, 'TCM_HOST_INV_INFO_GROUP');
    End;


    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1361;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) 
            values ('TCM_HOST_INV', 1361, 2, 'TCM_HOST_INV_INFO_GROUP');
    End;

    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1362;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) 
            values ('TCM_HOST_INV', 1362, 3, 'TCM_HOST_INV_INFO_GROUP');
    End;

    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1363;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) 
            values ('TCM_HOST_INV', 1363, 4, 'TCM_HOST_INV_INFO_GROUP');
    End;


    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1364;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) 
            values ('TCM_HOST_INV', 1364, 5, 'TCM_HOST_INV_INFO_GROUP');
    End;

    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1365;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) 
            values ('TCM_HOST_INV', 1365, 6, 'TCM_HOST_INV_INFO_GROUP');
    End;

    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1366;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) 
            values ('TCM_HOST_INV', 1366, 7, 'TCM_HOST_INV_INFO_GROUP');
    End;

    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1367;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) 
            values ('TCM_HOST_INV', 1367, 8, 'TCM_HOST_INV_INFO_GROUP');
    End;

    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1368;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) 
            values ('TCM_HOST_INV', 1368, 9, 'TCM_HOST_INV_INFO_GROUP');
    End;

    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1369;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) 
            values ('TCM_HOST_INV', 1369, 10, 'TCM_HOST_INV_INFO_GROUP');
    End;

    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1370;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) 
            values ('TCM_HOST_INV', 1370, 11, 'TCM_HOST_INV_INFO_GROUP');
    End;


    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1371;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) 
            values ('TCM_HOST_INV', 1371, 12, 'TCM_HOST_INV_INFO_GROUP');
    End;

    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1372;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) 
            values ('TCM_HOST_INV', 1372, 13, 'TCM_HOST_INV_INFO_GROUP');
    End;

    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1373;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) 
            values ('TCM_HOST_INV', 1373, 14, 'TCM_HOST_INV_INFO_GROUP');
    End;

    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1374;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) 
            values ('TCM_HOST_INV', 1374, 15, 'TCM_HOST_INV_INFO_GROUP');
    End;

    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1375;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) 
            values ('TCM_HOST_INV', 1375, 16, 'TCM_HOST_INV_INFO_GROUP');
    End;


    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1376;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) 
            values ('TCM_HOST_INV', 1376, 17, 'TCM_HOST_INV_INFO_GROUP');
    End;

    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1377;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) 
            values ('TCM_HOST_INV', 1377, 18, 'TCM_HOST_INV_INFO_GROUP');
    End;

    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1378;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) 
            values ('TCM_HOST_INV', 1378, 19, 'TCM_HOST_INV_INFO_GROUP');
    End;

    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1379;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) 
            values ('TCM_HOST_INV', 1379, 20, 'TCM_HOST_INV_INFO_GROUP');
    End;

    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1380;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) 
            values ('TCM_HOST_INV', 1380, 21, 'TCM_HOST_INV_INFO_GROUP');
    End;

    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1381;
    IF @cnt < 1
    BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) 
            values ('TCM_HOST_INV', 1381, 22, 'TCM_HOST_INV_INFO_GROUP');
    End;

        -- Enter  values in quickfield

    SELECT @cnt = count(1) FROM Q_TYPE_QUICKFIELD WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1365;
    if @cnt < 1
    BEGIN
        Insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        values('TCM_HOST_INV', 1365, 1, 'text', NULL, NULL);
    END;

    select @cnt = count(1) FROM Q_TYPE_QUICKFIELD WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1367;
    if @cnt < 1
    BEGIN
        Insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        values('TCM_HOST_INV', 1367, 2, 'text', NULL, NULL);
    END;

    select @cnt = count(1) FROM Q_TYPE_QUICKFIELD WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1369;
    if @cnt < 1
    BEGIN
        Insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        values('TCM_HOST_INV', 1369, 3, 'text', NULL, NULL);
    END;

    select @cnt = count(1) FROM Q_TYPE_QUICKFIELD WHERE Q_TYPE = 'TCM_HOST_INV' AND Q_FIELD_ID = 1370;
    if @cnt < 1
    BEGIN
        Insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        values('TCM_HOST_INV', 1370, 4, 'text', NULL, NULL);
    END;
  

--   Enter values in Q_Operation

  select @cnt = count(1) from q_operation where id = '456';
  if @cnt < 1
  begin
        Insert into Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) 
        values  ('456', 'EQUALS', 'yesNo', 'col = ''snip''', 'choice', 'T');   
  end;

  select @cnt = count(1) from Q_CHOICE where OP_ID = '456' AND Q_VALUE = 'Y';
  if @cnt < 1
  begin
        Insert into Q_CHOICE (op_id, q_order, q_value, display_key) 
        values ('456', 1, 'Y', 'YES');
  end;

  select @cnt = count(1) from Q_CHOICE where OP_ID = '456' AND Q_VALUE = 'N';
  if @cnt < 1
  begin
        Insert into Q_CHOICE (op_id, q_order, q_value, display_key) 
        values ('456', 2, 'N', 'NO');
  end;

    select @cnt = count(1) from Q_OP_GROUP where name = 'yesNo';
    if @cnt < 1
    BEGIN
            Insert into Q_OP_GROUP (NAME, QUERY) 
            values ('yesNo', NULL);
    End;
     


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch FROM running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

