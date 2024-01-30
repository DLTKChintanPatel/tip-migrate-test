/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 01/04/2024
   versions: 10.18
      issue: 2060890
       desc: Create new fields for conditional formatting and update existing display names
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o240104i';
  res := update_BEGIN_step(filename, '10.18');
  IF res = 1 then
    BEGIN
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    END;
  Else
    BEGIN
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------


      -- Conditional Formatting --

      BEGIN
        insert into conditional_field (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) values ('remainingHandlingLifeMinutes', 'TCM_VIEW_TRANSACTION', 'REMAINING_HANDLING_LIFE_MINUTES', 9, 'numeric' );
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
    
      BEGIN
        insert into conditional_field (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) values ('handlingLifeExpirationDate', 'TCM_VIEW_TRANSACTION', 'HANDLING_LIFE_EXPIRATION_DATE', 10, 'tcmDate' );
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;

	  BEGIN
        SELECT COUNT(1) INTO cnt FROM conditional_field  where id = 'roomTemperatureExpirationDate' and module_type = 'TCM_VIEW_TRANSACTION';
          IF cnt = 1 THEN
              BEGIN
                update conditional_field set display_key = 'MECHANICAL_LIFE_EXPIRATION_DATE' where id = 'roomTemperatureExpirationDate' and module_type = 'TCM_VIEW_TRANSACTION';
              END;
          END IF;
	  END;
	  
	  BEGIN
        SELECT COUNT(1) INTO cnt FROM conditional_field  where id = 'remainingRoomMinutes' and module_type = 'TCM_VIEW_TRANSACTION';
          IF cnt = 1 THEN
              BEGIN
                update conditional_field set display_key = 'REMAINING_MECHANICAL_LIFE_MINUTES' where id ='remainingRoomMinutes' and module_type = 'TCM_VIEW_TRANSACTION';
              END;
          END IF;
	  END;


	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_END_step(filename);
	  commit;
	  
    END;
  END IF;	 
END;
/

Exit;  