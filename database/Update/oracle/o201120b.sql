/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/20/2020
   versions: 10.0.0.15
      issue: TWJ-2018
       desc: Add Inventory Item Number in Query Builder for traceable configuration upper level
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o201120b';
  res := update_begin_step(filename, '10.0.0.15');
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
            INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
            VALUES (962, 'UPPER_LEVEL_INVENTORY_ITEM_NUMBER', 'UPPER_LEVEL_GROUP', 'text', 'SN_UPPER_LEVEL.INVENTORY_ITEM_NUMBER', 'T');
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        END;
      
        BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
            VALUES ('SN_TC', 962, 53);
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        END;
      
        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE , Q_FIELD_ID , Q_ORDER)
            VALUES ('SN_TC', 962, 7);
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