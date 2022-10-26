/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/21/2022
   versions: 10.0.0.17
   issue: TWJ-8108
   desc: Add new elements in Q_FIELD, Q_TYPE_FIELDS, Q_TYPE_QUICKFIELD, Q_CHOICE, Q_OPERATION, Q_OP_GROUP table
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
    nextId NUMBER;
BEGIN
  filename := 'o221021c';
  res := update_begin_step(filename, '10.0.0.17');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
		-- ----------------------------------------------------------------------
		--			Put all SQL statements here
		-- ----------------------------------------------------------------------

        nextId := 1388;

        --  Enter  values in Q_FIELD

		BEGIN
            Insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) 
            values (nextId, 'PARENT_INVENTORY_ITEM_NUMBER', 'TCM_INFO_GROUP', 'text', 'TCM_INVENTORY.PARENT_INVENTORY_ITEM_NUMBER');
        EXCEPTION
		  WHEN DUP_VAL_ON_INDEX THEN
			NULL;
		END;

		BEGIN
            Insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) 
            values (nextId + 1, 'PARENT_INVENTORY_ITEM_NUMBER', 'TCM_VIEW_TRANS_INFO_GROUP', 'text', 'TCM_INVENTORY.PARENT_INVENTORY_ITEM_NUMBER');
        EXCEPTION
		  WHEN DUP_VAL_ON_INDEX THEN
			NULL;
		END;

		BEGIN
            Insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) 
            values (nextId + 2, 'PARENT_INVENTORY_ITEM_NUMBER', 'IM_VIEW_ALLOC_INFO_GROUP', 'text', 'TCM_INVENTORY.PARENT_INVENTORY_ITEM_NUMBER');
        EXCEPTION
		  WHEN DUP_VAL_ON_INDEX THEN
			NULL;
		END;
   
--    Enter values in Q_TYPE_FIELDS
    
        BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) 
            values ('TCM', nextId, 27, 'TCM_INFO_GROUP', 'text');
        EXCEPTION
		    WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
		 END;
    
        BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) 
            values ('TCM_VIEW_TRANS', nextId + 1, 25, 'TCM_VIEW_TRANS_INFO_GROUP', 'text');
        EXCEPTION
		    WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
		 END;
    
        BEGIN
            Insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) 
            values ('IM_VIEW_ALLOC', nextId + 2, 30, 'IM_VIEW_ALLOC_INFO_GROUP', 'text');
        EXCEPTION
		    WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
		 END;


    --    Enter values in Q_TYPE_QUICKFIELD
		
		BEGIN
		  Insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            values('TCM', nextId, 9, 'text', NULL, NULL);
		EXCEPTION
		  WHEN DUP_VAL_ON_INDEX THEN
			NULL;
		END;
		
		BEGIN
		  Insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            values('TCM_VIEW_TRANS', nextId + 1, 10, 'text', NULL, NULL);
		EXCEPTION
		  WHEN DUP_VAL_ON_INDEX THEN
			NULL;
		END;
		
		BEGIN
		  Insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            values('IM_VIEW_ALLOC', nextId + 2, 6, 'text', NULL, NULL);
		EXCEPTION
		  WHEN DUP_VAL_ON_INDEX THEN
			NULL;
		END;


		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	  update_end_step(filename);
      COMMIT;
	  
    END;
  End If;	 
END;
/
Exit;