/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 08/01/2025
   versions: 10.19.5
      issue: 2072954
       desc: Add "Part Number (ECR Types Only)" under the Processing section of CM > Query Builder
 */

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o250801a';
  res := update_begin_step(filename, '10.19.5');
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
	
	  SELECT count(1) INTO cnt FROM q_field WHERE id = 1439;
      if cnt < 1 then
      BEGIN
        INSERT INTO q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        	VALUES(1439, 'PART_NUMBER_ECR_TYPES', 'CM_PROCESSING_GROUP', 'text', 'CM_ENG_CHNG_REQ_REL.PART_NUMBER', 'T');
      END;
      END IF;
	  
	  SELECT count(1) INTO cnt FROM q_type_fields WHERE q_type = 'CM' and q_field_id = 1439;
      if cnt < 1 then
      BEGIN
        INSERT INTO q_type_fields (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        	VALUES('CM', 1439, 57, 'CM_PROCESSING_GROUP', 'textfind', NULL, 'partNumberFindForm');
      END;
      END IF;
	  
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  
    END;
  END IF;	 
END;
/

Exit;  