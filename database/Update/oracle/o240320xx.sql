/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
    date: 03/20/2024
    versions: 10.18.1
    issue: 2087190
    desc: Add RI Custom fields as new query builder fields for RI Process screens.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o240320xx';
  res := update_BEGIN_step(filename, '10.18.1');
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

        BEGIN
            INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
                        VALUES (1430, 'RI_SETUP_CUST1_LABEL', 'RI_INFO_GROUP', 'text', 'RI_TRANSACT.CUSTOM1', 'F');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) 
                        VALUES ('RI', 1430, 499, 'RI_INFO_GROUP', 'text', NULL, NULL);
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;            
        END;


        BEGIN
            INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
                        VALUES (1431, 'RI_SETUP_CUST2_LABEL', 'RI_INFO_GROUP', 'text', 'RI_TRANSACT.CUSTOM2', 'F');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;            
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) 
                        VALUES ('RI', 1431, 500, 'RI_INFO_GROUP', 'text', NULL, NULL);
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;            
        END;


        BEGIN
            INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
                        VALUES (1432, 'RI_SETUP_CUST3_LABEL', 'RI_INFO_GROUP', 'text', 'RI_TRANSACT.CUSTOM3', 'F');
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;            
        END;

        BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) 
                        VALUES ('RI', 1432, 501, 'RI_INFO_GROUP', 'text', NULL, NULL);
            EXCEPTION
                WHEN DUP_VAL_ON_INDEX THEN
                    NULL;            
        END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    
        update_END_step(filename);
        COMMIT;
	  
    END;
  END IF;	 
END;
/

Exit;