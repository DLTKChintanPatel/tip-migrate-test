/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 09/01/2022
   versions: 10.0.0.17
      issue: TWJ-7728
       desc: Shifting Q_ORDER by one to accomodate project after product sub group in Q_TYPE_FIELDS
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  productSubGroupOrder NUMBER;
  cnt NUMBER;
  no_data_found EXCEPTION;
  PRAGMA EXCEPTION_INIT(no_data_found, 100);
BEGIN
  filename := 'o220912b';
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
	
	BEGIN
		SELECT qtf.Q_ORDER INTO productSubGroupOrder
			FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
			ON qtf.Q_FIELD_ID = qf.ID 
			WHERE qf.DISPLAY_KEY = 'PRODUCT_SUB_GROUP' AND qf.GROUPING_KEY = 'IP_GROUP' AND qtf.Q_TYPE = 'IP';
		
		SELECT COUNT(1) INTO cnt FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'IP' AND Q_ORDER = (productSubGroupOrder + 1);
	
		IF cnt <> 1 THEN
			BEGIN
				UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
				WHERE Q_TYPE = 'IP' AND Q_ORDER > productSubGroupOrder;
			END;
		END IF;
	EXCEPTION
		WHEN no_data_found THEN
			NULL;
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
