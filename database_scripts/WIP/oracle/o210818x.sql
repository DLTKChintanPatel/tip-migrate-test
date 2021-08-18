/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 08/16/2021
   versions: 10.0.0.16
      issue: TWJ-4547
       desc: Add New Coditional Format Fields for Inventory Master, View Allocaiton and View Transaction (Not tested yet)
*/

DECLARE
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210816a';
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

		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('partNumber', 'TCM_INVENTORY_MASTER', 'PART_NUMBER', 1, 'text' );
    EXCEPTION
      WHEN DUP_VAL_ON_INDEX THEN
        NULL;
		End;

		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('shelfLifeExpirationDate', 'TCM_INVENTORY_MASTER', 'SHELF_LIFE_EXPIRATION_DATE', 2, 'tcmDate' );
    EXCEPTION
      WHEN DUP_VAL_ON_INDEX THEN
        NULL;
		End;

		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('partNumber', 'TCM_VIEW_TRANSACTION', 'PART_NUMBER', 1, 'text' );
    EXCEPTION
      WHEN DUP_VAL_ON_INDEX THEN
        NULL;
		End;

		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('shelfLifeExpirationDate', 'TCM_VIEW_TRANSACTION', 'SHELF_LIFE_EXPIRATION_DATE', 2, 'tcmDate' );
    EXCEPTION
      WHEN DUP_VAL_ON_INDEX THEN
        NULL;
		End;

		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('roomTemperatureExpirationDate', 'TCM_VIEW_TRANSACTION', 'ROOM_TEMP_EXPIRATION', 3, 'tcmDate' );
    EXCEPTION
      WHEN DUP_VAL_ON_INDEX THEN
        NULL;
		End;

		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('partNumber', 'TCM_VIEW_ALLOCATION', 'PART_NUMBER', 1, 'text' );
    EXCEPTION
      WHEN DUP_VAL_ON_INDEX THEN
        NULL;
		End;

		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('shelfLifeExpirationDate', 'TCM_VIEW_ALLOCATION', 'SHELF_LIFE_EXPIRATION_DATE', 2, 'tcmDate' );
    EXCEPTION
      WHEN DUP_VAL_ON_INDEX THEN
        NULL;
		End;

		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('roomTemperatureExpirationDate', 'TCM_VIEW_ALLOCATION', 'ROOM_TEMP_EXPIRATION', 3, 'tcmDate' );
    EXCEPTION
      WHEN DUP_VAL_ON_INDEX THEN
        NULL;
		End;

		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('coolerExpirationDate', 'TCM_VIEW_ALLOCATION', 'COOLER_EXPIRATION_DATE', 4, 'datetime' );
    EXCEPTION
      WHEN DUP_VAL_ON_INDEX THEN
        NULL;
		End;

		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('remainingCoolerMinutes', 'TCM_VIEW_ALLOCATION', 'REMAINING_COOLER_MINUTES', 5, 'number' );
    EXCEPTION
      WHEN DUP_VAL_ON_INDEX THEN
        NULL;
		End;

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
