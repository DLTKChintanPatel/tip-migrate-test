/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 12/08/2020
   versions: 10.0.0.14
      issue: TWJ-847
       desc: Add new opotion to query by Owner for NC and CA module
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  ex NUMBER;
  maxId NUMBER;
  maxOrder NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200812b';
  res := update_BEGIN_step(filename, '10.0.0.14');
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

	  	SELECT MAX(ID) into maxId FROM Q_FIELD WHERE ID < 100000;
	
		Select Count(*) INTO ex
		FROM Q_FIELD
		Where DISPLAY_KEY='OWNER'
		AND GROUPING_KEY='NC_INFO_GROUP'
		AND Q_OP_GROUP_NAME='text'
		AND DB_FIELD='NONCONFORM.OWNER'
		AND FORCE_UPPER='F';
	
		IF ex < 1 THEN
		BEGIN
			maxId := maxId + 1;
			SELECT MAX(Q_ORDER) INTO maxOrder FROM Q_TYPE_QUICKFIELD WHERE Q_OP_GROUP_NAME = 'NC';
		
			INSERT INTO Q_FIELD
			(ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
			VALUES(maxId, 'OWNER', 'NC_INFO_GROUP', 'text', 'NONCONFORM.OWNER', 'F');
		
			INSERT INTO Q_TYPE_QUICKFIELD
			(Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
			VALUES('NC', maxId, maxOrder, NULL, NULL, NULL);
		END;
		END IF;
	
		Select Count(*) INTO ex
		FROM Q_FIELD
		Where DISPLAY_KEY='OWNER'
		AND GROUPING_KEY='CA_INFO_GROUP'
		AND Q_OP_GROUP_NAME='text'
		AND DB_FIELD='CORRECT.OWNER'
		AND FORCE_UPPER='F';
	
		IF ex < 1 THEN
		BEGIN
			maxId := maxId + 1;
			SELECT MAX(Q_ORDER) INTO maxOrder FROM Q_TYPE_QUICKFIELD WHERE Q_OP_GROUP_NAME = 'CA';
		
			INSERT INTO Q_FIELD
			(ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
			VALUES(maxId, 'OWNER', 'CA_INFO_GROUP', 'text', 'CORRECT.OWNER', 'F');
		
			INSERT INTO Q_TYPE_QUICKFIELD
			(Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
			VALUES('CA', maxId, maxOrder, NULL, NULL, NULL);
	
		END;
		END IF;
	  
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_END_step(filename);
	  commit;
	  
    END;
  END IF;	 
END;
/