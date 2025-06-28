/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/24/2021
   versions: 10.0.0.16
      issue: TWJ-6084
       desc: Add Conditional Formatting fields for TCM view allocation and view transaction
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm211124b'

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

  -- CONDITIONAL_OPERATION fileds for query builder standard date
  select @cnt = count(1) from CONDITIONAL_OPERATION where ID = 'DATEON' and OP_GROUP_NAME = 'date';
  if @cnt < 1
  begin
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('DATEON', 'date', 'DATE_IS_ON', 'date', 'T');
  end;

  select @cnt = count(1) from CONDITIONAL_OPERATION where ID = 'DATEBEFORE' and OP_GROUP_NAME = 'date';
  if @cnt < 1
  begin
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('DATEBEFORE', 'date', 'DATE_IS_BEFORE', 'date', 'T');
  end;

  select @cnt = count(1) from CONDITIONAL_OPERATION where ID = 'DATEAFTER' and OP_GROUP_NAME = 'date';
  if @cnt < 1
  begin
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('DATEAFTER', 'date', 'DATE_IS_AFTER', 'date', 'T');
  end;

  select @cnt = count(1) from CONDITIONAL_OPERATION where ID = 'DATEBETWEEN' and OP_GROUP_NAME = 'date';
  if @cnt < 1
  begin
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('DATEBETWEEN', 'date', 'DATE_IS_BETWEEN', 'doubledate', 'T');
  end;

  select @cnt = count(1) from CONDITIONAL_OPERATION where ID = 'DATEINLAST' and OP_GROUP_NAME = 'date';
  if @cnt < 1
  begin
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('DATEINLAST', 'date', 'DATE_IN_LAST', 'number', 'T');
  end;

  select @cnt = count(1) from CONDITIONAL_OPERATION where ID = 'DATEINNEXT' and OP_GROUP_NAME = 'date';
  if @cnt < 1
  begin
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('DATEINNEXT', 'date', 'DATE_IN_NEXT', 'number', 'T');
  end;

  select @cnt = count(1) from CONDITIONAL_OPERATION where ID = 'DATEBEFORERANGE' and OP_GROUP_NAME = 'date';
  if @cnt < 1
  begin
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('DATEBEFORERANGE', 'date', 'DATE_BEFORE_RANGE', 'doublenumber', 'T');
  end;

  select @cnt = count(1) from CONDITIONAL_OPERATION where ID = 'DATEAFTERRANGE' and OP_GROUP_NAME = 'date';
  if @cnt < 1
  begin
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('DATEAFTERRANGE', 'date', 'DATE_AFTER_RANGE', 'doublenumber', 'T');
  end;

  select @cnt = count(1) from CONDITIONAL_OPERATION where ID = 'DATEAROUNDRANGE' and OP_GROUP_NAME = 'date';
  if @cnt < 1
  begin
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('DATEAROUNDRANGE', 'date', 'DATE_AROUND_RANGE', 'doublenumber', 'T');
  end;

  select @cnt = count(1) from CONDITIONAL_OPERATION where ID = 'ISBLANK2' and OP_GROUP_NAME = 'date';
  if @cnt < 1
  begin
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('ISBLANK2', 'date', 'WHICH_IS_BLANK', 'text', 'F');
  end;

  select @cnt = count(1) from CONDITIONAL_OPERATION where ID = 'ISNOTBLANK' and OP_GROUP_NAME = 'date';
  if @cnt < 1
  begin
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('ISNOTBLANK', 'date', 'WHICH_IS_NOT_BLANK', 'text', 'F');
  end;
  
  select @cnt = count(1) from CONDITIONAL_OP_GROUP where [NAME] = 'date';
  if @cnt < 1
  begin
	insert into CONDITIONAL_OP_GROUP ([NAME]) values ('date');
  end;

 -- Q_OPERATION and Q_CHOICE for Transaction type --

  select @cnt = count(1) from q_operation where id = '454';
  if @cnt < 1
  begin
    insert into Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES 
    ('454', 'EQUALS', 'transactionType', 'col = ''snip''', 'choice', 'T');   
  end;

  select @cnt = count(1) from Q_CHOICE where OP_ID = '454' AND Q_VALUE = 'IN';
  if @cnt < 1
  begin
    insert into Q_CHOICE (op_id, q_order, q_value, display_key) values ('454', 1, 'IN', 'IN');
  end;

  select @cnt = count(1) from Q_CHOICE where OP_ID = '454' AND Q_VALUE = 'OUT';
  if @cnt < 1
  begin
    insert into Q_CHOICE (op_id, q_order, q_value, display_key) values ('454', 2, 'OUT', 'OUT');
  end;
  
  select @cnt = count(1) from Q_CHOICE where OP_ID = '454' AND Q_VALUE = 'BOTH';
  if @cnt < 1
  begin
    insert into Q_CHOICE (op_id, q_order, q_value, display_key) values ('454', 3, 'BOTH', 'BOTH');
  end;

  -- CONDITIONAL_OPERATION and CONDITIONAL_OP_GROUP for Transaction type --

  select @cnt = count(1) from CONDITIONAL_OPERATION where ID = 'EQUALS2' and OP_GROUP_NAME = 'transactionType';
  if @cnt < 1
  begin
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('EQUALS2', 'transactionType', 'EQUALS', 'choice', 'T');
  end;

  select @cnt = count(1) from CONDITIONAL_OP_GROUP where [NAME] = 'transactionType' and QUERY = 'select q_value as "VAL" from q_choice where OP_ID = 454';
  if @cnt < 1
  begin
	insert into CONDITIONAL_OP_GROUP ([NAME], QUERY) values ('transactionType', 'select q_value as "VAL" from q_choice where OP_ID = 454');
  end;


  -- additional CONDITIONAL_OPERATION for text --

  select @cnt = count(1) from CONDITIONAL_OPERATION where ID = 'INLIST11' and OP_GROUP_NAME = 'text';
  if @cnt < 1
  begin
    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
	values ('INLIST11', 'text', 'TEXT_CONTAINED_IN_LIST', 'listtext', 'T');
  end;


  -- CONDITIONAL_FIELDS for TCM_VIEW_ALLOCATION --

  select @cnt = count(1) from CONDITIONAL_FIELD where ID = 'matHandlingExpLifeDate' and MODULE_TYPE = 'TCM_VIEW_ALLOCATION';
  if @cnt < 1
  begin
    insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
	values ('matHandlingExpLifeDate', 'TCM_VIEW_ALLOCATION', 'MATERIAL_HANDLING_LIFE_EXPIRATION_DATE', 6, 'tcmDate');
  end;

  select @cnt = count(1) from CONDITIONAL_FIELD where ID = 'shelfLifeWipExpirationDate' and MODULE_TYPE = 'TCM_VIEW_ALLOCATION';
  if @cnt < 1
  begin
    insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
	values ('shelfLifeWipExpirationDate', 'TCM_VIEW_ALLOCATION', 'SHELF_LIFE_WIP_EXPIRATION_DATE', 7, 'tcmDate');
  end;

  select @cnt = count(1) from CONDITIONAL_FIELD where ID = 'dateCured' and MODULE_TYPE = 'TCM_VIEW_ALLOCATION';
  if @cnt < 1
  begin
    insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
	values ('dateCured', 'TCM_VIEW_ALLOCATION', 'DATE_CURED', 8, 'date');
  end;


  -- CONDITIONAL_FIELDS for TCM_VIEW_TRANSACTION --

  select @cnt = count(1) from CONDITIONAL_FIELD where ID = 'shelfLifeWipExpirationDate' and MODULE_TYPE = 'TCM_VIEW_TRANSACTION';
  if @cnt < 1
  begin
    insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
	values ('shelfLifeWipExpirationDate', 'TCM_VIEW_TRANSACTION', 'SHELF_LIFE_WIP_EXPIRATION_DATE', 4, 'tcmDate');
  end;

  select @cnt = count(1) from CONDITIONAL_FIELD where ID = 'coolerExpirationDate' and MODULE_TYPE = 'TCM_VIEW_TRANSACTION';
  if @cnt < 1
  begin
    insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
	values ('coolerExpirationDate', 'TCM_VIEW_TRANSACTION', 'COOLER_EXPIRATION_DATE', 5, 'tcmDate');
  end;
  

  select @cnt = count(1) from CONDITIONAL_FIELD where ID = 'remainingRoomMinutes' and MODULE_TYPE = 'TCM_VIEW_TRANSACTION';
  if @cnt < 1
  begin
    insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
	values ('remainingRoomMinutes', 'TCM_VIEW_TRANSACTION', 'REMAINING_ROOM_MINUTES', 6, 'numeric');
  end;

  select @cnt = count(1) from CONDITIONAL_FIELD where ID = 'inventoryStatus' and MODULE_TYPE = 'TCM_VIEW_TRANSACTION';
  if @cnt < 1
  begin
    insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
	values ('inventoryStatus', 'TCM_VIEW_TRANSACTION', 'INVENTORY_STATUS', 7, 'text');
  end;

  select @cnt = count(1) from CONDITIONAL_FIELD where ID = 'transactionType' and MODULE_TYPE = 'TCM_VIEW_TRANSACTION';
  if @cnt < 1
  begin
    insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
	values ('transactionType', 'TCM_VIEW_TRANSACTION', 'TRANSACTION_TYPE', 8, 'transactionType');
  end;
  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
