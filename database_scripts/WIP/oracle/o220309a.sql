/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: mwi
       date: 03/07/2022
   versions: 10.0.0.17
      issue: TWJ-7595
       desc: Remove and Re-add Query Options to correct prior SQL issues
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o220309a';
  res := update_BEGIN_step(filename, '10.0.0.17');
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
      Delete From Q_FIELD Where ID In (902, 903, 904, 905);
      Delete From Q_TYPE_QUICKFIELD Where Q_FIELD_ID In (902, 903, 904, 905);
      Delete From Q_TYPE_FIELDS Where Q_FIELD_ID In (902, 903, 904, 905);
      BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES (902, 'CA_MEMO', 'CA_INFO_GROUP', 'text', 'SHAND_CA_MEMO', 'F');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('CA', 902, 86, NULL, 'text', NULL, NULL);
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('CA', 902, 17, NULL, NULL, NULL);
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES (903, 'NC_MEMO', 'NC_INFO_GROUP', 'text', 'SHAND_NC_MEMO', 'F');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('NC', 903, 124, NULL, 'text', NULL, NULL);
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('NC', 903, 21, NULL, NULL, NULL);
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
      
	  BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(904, 'OWNER', 'NC_INFO_GROUP', 'text', 'NONCONFORM.OWNER', 'F');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          null;
      END;
                                
      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('NC', 904, 130);
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          null;
      END;

      BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('NC', 904, 22);
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          null;
      END;

      BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(905, 'OWNER', 'CA_INFO_GROUP', 'text', 'CORRECT.OWNER', 'F');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          null;
      END;
        
      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('CA', 905, 107);
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          null;
      END;

      BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('CA', 905, 18);
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          null;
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