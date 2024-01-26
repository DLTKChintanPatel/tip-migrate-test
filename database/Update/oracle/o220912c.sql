/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 09/01/2022
   versions: 10.0.0.17
      issue: TWJ-7728
       desc: Add new Q_FIELD and Q_TYPE_FIELDS for project description
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
  productSubGroupOrder NUMBER;
  maxIndex NUMBER;
  projectID NUMBER;
  no_data_found EXCEPTION;
  PRAGMA EXCEPTION_INIT(no_data_found, 100);
BEGIN
  filename := 'o220912c';
  res := update_begin_step(filename, '10.0.0.17');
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
		-- Insert into Q_FIELD --

		SELECT COUNT(1) INTO cnt FROM Q_FIELD WHERE GROUPING_KEY = 'IP_GROUP' AND DISPLAY_KEY = 'PROJECT';
		IF cnt < 1 THEN
			BEGIN
				SELECT MAX(ID) INTO maxIndex FROM Q_FIELD WHERE id < 100000;
				INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
				VALUES (maxIndex + 1, 'PROJECT', 'IP_GROUP', 'text', 'IP_RECORD.PROJECT', 'T');
			End;
		END IF;
	
	
		-- Insert into Q_TYPE_FIELDS --

		SELECT ID INTO projectID FROM Q_FIELD WHERE GROUPING_KEY = 'IP_GROUP' AND DISPLAY_KEY = 'PROJECT';
		SELECT count(1) INTO cnt from Q_TYPE_FIELDS WHERE Q_TYPE = 'IP' AND Q_FIELD_ID = projectID;
		if cnt < 1 THEN
			BEGIN
				SELECT qtf.Q_ORDER INTO productSubGroupOrder
					FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
					ON qtf.Q_FIELD_ID = qf.ID 
					WHERE qf.DISPLAY_KEY = 'PRODUCT_SUB_GROUP' AND qf.GROUPING_KEY = 'IP_GROUP' AND qtf.Q_TYPE = 'IP';
				INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
				VALUES ('IP', projectID, productSubGroupOrder + 1);
			END;
		END IF;
	EXCEPTION
		WHEN no_data_found THEN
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
