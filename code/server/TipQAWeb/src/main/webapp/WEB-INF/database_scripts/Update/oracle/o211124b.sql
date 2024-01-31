/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/24/2021
   versions: 10.0.0.16
      issue: TWJ-6084
       desc: Add Conditional Formatting fields for TCM view allocation and view transaction
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o211124b';
  res := update_begin_step(filename, '10.0.0.16');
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

    -- CONDITIONAL_OPERATION fileds for query builder standard date
  BEGIN
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('DATEON', 'date', 'DATE_IS_ON', 'date', 'T');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;

  BEGIN
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('DATEBEFORE', 'date', 'DATE_IS_BEFORE', 'date', 'T');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;

  BEGIN
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('DATEAFTER', 'date', 'DATE_IS_AFTER', 'date', 'T');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;

  BEGIN
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('DATEBETWEEN', 'date', 'DATE_IS_BETWEEN', 'doubledate', 'T');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;

  BEGIN
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('DATEINLAST', 'date', 'DATE_IN_LAST', 'number', 'T');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;

  BEGIN
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('DATEINNEXT', 'date', 'DATE_IN_NEXT', 'number', 'T');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;

  BEGIN
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('DATEBEFORERANGE', 'date', 'DATE_BEFORE_RANGE', 'doublenumber', 'T');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;

  BEGIN
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('DATEAFTERRANGE', 'date', 'DATE_AFTER_RANGE', 'doublenumber', 'T');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;

  BEGIN
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('DATEAROUNDRANGE', 'date', 'DATE_AROUND_RANGE', 'doublenumber', 'T');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;

  BEGIN
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('ISBLANK2', 'date', 'WHICH_IS_BLANK', 'text', 'F');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;

  BEGIN
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('ISNOTBLANK', 'date', 'WHICH_IS_NOT_BLANK', 'text', 'F');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;

   BEGIN
    insert into CONDITIONAL_OP_GROUP (NAME) values ('date');
   EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;


   -- Q_OPERATION and Q_CHOICE for Transaction type --

  BEGIN
    insert into Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES 
    ('454', 'EQUALS', 'transactionType', 'col = ''snip''', 'choice', 'T');   
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;

  BEGIN
    insert into Q_CHOICE (op_id, q_order, q_value, display_key) values ('454', 1, 'IN', 'IN');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;

  BEGIN
    insert into Q_CHOICE (op_id, q_order, q_value, display_key) values ('454', 2, 'OUT', 'OUT');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;

   BEGIN
    insert into Q_CHOICE (op_id, q_order, q_value, display_key) values ('454', 3, 'BOTH', 'BOTH');
   EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;


  -- CONDITIONAL_OPERATION and CONDITIONAL_OP_GROUP for Transaction type --

  BEGIN
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('EQUALS2', 'transactionType', 'EQUALS', 'choice', 'T');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;

  BEGIN
	insert into CONDITIONAL_OP_GROUP (NAME, QUERY) values ('transactionType', 'select q_value as "VAL" from q_choice where OP_ID = 454');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;


  -- additional CONDITIONAL_OPERATION for text --

  BEGIN
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('INLIST11', 'text', 'TEXT_CONTAINED_IN_LIST', 'listtext', 'T');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;


  -- CONDITIONAL_FIELDS for TCM_VIEW_ALLOCATION --

  BEGIN
    insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
	values ('matHandlingExpLifeDate', 'TCM_VIEW_ALLOCATION', 'MATERIAL_HANDLING_LIFE_EXPIRATION_DATE', 6, 'tcmDate');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
  END;

  BEGIN
    insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
	values ('shelfLifeWipExpirationDate', 'TCM_VIEW_ALLOCATION', 'SHELF_LIFE_WIP_EXPIRATION_DATE', 7, 'tcmDate');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
  END;

  BEGIN
    insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
	values ('dateCured', 'TCM_VIEW_ALLOCATION', 'DATE_CURED', 8, 'tcmDate');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
  END;

  

  -- CONDITIONAL_FIELDS for TCM_VIEW_TRANSACTION --

  BEGIN
    insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
	values ('shelfLifeWipExpirationDate', 'TCM_VIEW_TRANSACTION', 'SHELF_LIFE_WIP_EXPIRATION_DATE', 4, 'tcmDate');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;

  BEGIN
    insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
	values ('coolerExpirationDate', 'TCM_VIEW_TRANSACTION', 'COOLER_EXPIRATION_DATE', 5, 'tcmDate');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;
  

  BEGIN
    insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
	values ('remainingRoomMinutes', 'TCM_VIEW_TRANSACTION', 'REMAINING_ROOM_MINUTES', 6, 'numeric');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;

  BEGIN
    insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
	values ('inventoryStatus', 'TCM_VIEW_TRANSACTION', 'INVENTORY_STATUS', 7, 'text');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;

  BEGIN
    insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
	values ('transactionType', 'TCM_VIEW_TRANSACTION', 'TRANSACTION_TYPE', 8, 'transactionType');
  EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        NULL;
   END;
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
    end;
  End If;	 
END;
/

Exit;
