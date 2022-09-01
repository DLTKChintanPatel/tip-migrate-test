/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 08/26/2022
   versions: 10.0.0.17
      issue: TWJ-7728
       desc: Add new Q_FIELD and Q_TYPE_FIELDS for project description
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
  projectOrder NUMBER;
  maxIndex NUMBER;
  projectDescID NUMBER;
  no_data_found EXCEPTION;
  PRAGMA EXCEPTION_INIT(no_data_found, 100);
BEGIN
  filename := 'o220826b';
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
		
	-- Start Updating for APQ --
	BEGIN
		-- Insert into Q_FIELD --

		SELECT COUNT(1) INTO cnt FROM Q_FIELD WHERE GROUPING_KEY = 'APQ_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
		IF cnt < 1 THEN
			BEGIN
				SELECT MAX(ID) INTO maxIndex FROM Q_FIELD WHERE id < 100000;
				INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
				VALUES (maxIndex + 1, 'PROJECT_DESCRIPTION', 'APQ_INFO_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
			End;
		END IF;
	
	
		-- Insert into Q_TYPE_FIELDS --

		SELECT ID INTO projectDescID FROM Q_FIELD WHERE GROUPING_KEY = 'APQ_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
		SELECT count(1) INTO cnt from Q_TYPE_FIELDS WHERE Q_TYPE = 'APQ' AND Q_FIELD_ID = projectDescID;
		if cnt < 1 THEN
			BEGIN
				SELECT qtf.Q_ORDER INTO projectOrder
					FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
					ON qtf.Q_FIELD_ID = qf.ID 
					WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'APQ_INFO_GROUP' AND qtf.Q_TYPE = 'APQ';
				INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
				VALUES ('APQ', projectDescID, projectOrder + 1);
			END;
		END IF;
	EXCEPTION
		WHEN no_data_found THEN
			NULL;
	END;
	
	-- End Updating for APQ --
	
	
	
	-- Start Updating for AM --
	
	BEGIN
		-- Insert into Q_FIELD --
	
		SELECT COUNT(1) INTO cnt FROM Q_FIELD WHERE GROUPING_KEY = 'AUDIT_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
		IF cnt < 1 THEN
			BEGIN
				SELECT MAX(ID) INTO maxIndex FROM Q_FIELD WHERE id < 100000;
				INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
				VALUES (maxIndex + 1, 'PROJECT_DESCRIPTION', 'AUDIT_INFO_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
			End;
		END IF;
	
	
		-- Insert into Q_TYPE_FIELDS --

		SELECT ID INTO projectDescID FROM Q_FIELD WHERE GROUPING_KEY = 'AUDIT_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
		SELECT count(1) INTO cnt from Q_TYPE_FIELDS WHERE Q_TYPE = 'AM' AND Q_FIELD_ID = projectDescID;
		if cnt < 1 THEN
			BEGIN
				SELECT qtf.Q_ORDER INTO projectOrder
					FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
					ON qtf.Q_FIELD_ID = qf.ID 
					WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'AUDIT_INFO_GROUP' AND qtf.Q_TYPE = 'AM';
				INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
				VALUES ('AM', projectDescID, projectOrder + 1);
			END;
		END IF;
	EXCEPTION
		WHEN no_data_found THEN
			NULL;
	END;
	
	-- End Updating for AM --
	
	
	
	-- Start Updating for CM --
	
	BEGIN
		-- Insert into Q_FIELD --
	
		SELECT COUNT(1) INTO cnt FROM Q_FIELD WHERE GROUPING_KEY = 'CM_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
		IF cnt < 1 THEN
			BEGIN
				SELECT MAX(ID) INTO maxIndex FROM Q_FIELD WHERE id < 100000;
				INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
				VALUES (maxIndex + 1, 'PROJECT_DESCRIPTION', 'CM_INFO_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
			End;
		END IF;
	
	
		-- Insert into Q_TYPE_FIELDS --

		SELECT ID INTO projectDescID FROM Q_FIELD WHERE GROUPING_KEY = 'CM_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
		SELECT count(1) INTO cnt from Q_TYPE_FIELDS WHERE Q_TYPE = 'CM' AND Q_FIELD_ID = projectDescID;
		if cnt < 1 THEN
			BEGIN
				SELECT qtf.Q_ORDER INTO projectOrder
					FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
					ON qtf.Q_FIELD_ID = qf.ID 
					WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'CM_INFO_GROUP' AND qtf.Q_TYPE = 'CM';
				INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
				VALUES ('CM', projectDescID, projectOrder + 1);
			END;
		END IF;
	EXCEPTION
		WHEN no_data_found THEN
			NULL;
	END;
	
	-- End Updating for CM --
	
	
	-- Start Updating for CH --
	
	BEGIN
		-- Insert into Q_FIELD --
	
		SELECT COUNT(1) INTO cnt FROM Q_FIELD WHERE GROUPING_KEY = 'PROD_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
		IF cnt < 1 THEN
			BEGIN
				SELECT MAX(ID) INTO maxIndex FROM Q_FIELD WHERE id < 100000;
				INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
				VALUES (maxIndex + 1, 'PROJECT_DESCRIPTION', 'PROD_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
			End;
		END IF;
	
	
		-- Insert into Q_TYPE_FIELDS --

		SELECT ID INTO projectDescID FROM Q_FIELD WHERE GROUPING_KEY = 'PROD_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
		SELECT count(1) INTO cnt from Q_TYPE_FIELDS WHERE Q_TYPE = 'CH' AND Q_FIELD_ID = projectDescID;
		if cnt < 1 THEN
			BEGIN
				SELECT qtf.Q_ORDER INTO projectOrder
					FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
					ON qtf.Q_FIELD_ID = qf.ID 
					WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'PROD_GROUP' AND qtf.Q_TYPE = 'CH';
				INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
				VALUES ('CH', projectDescID, projectOrder + 1);
			END;
		END IF;
	EXCEPTION
		WHEN no_data_found THEN
			NULL;
	END;
	
	-- End Updating for CH --
	
	
	-- Start Updating for DM --
	
	BEGIN
		-- Insert into Q_FIELD --

	
		SELECT COUNT(1) INTO cnt FROM Q_FIELD WHERE GROUPING_KEY = 'DOC_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
		IF cnt < 1 THEN
			BEGIN
				SELECT MAX(ID) INTO maxIndex FROM Q_FIELD WHERE id < 100000;
				INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
				VALUES (maxIndex + 1, 'PROJECT_DESCRIPTION', 'DOC_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
			End;
		END IF;
	
	
		-- Insert into Q_TYPE_FIELDS --

		SELECT ID INTO projectDescID FROM Q_FIELD WHERE GROUPING_KEY = 'DOC_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
		SELECT count(1) INTO cnt from Q_TYPE_FIELDS WHERE Q_TYPE = 'DM' AND Q_FIELD_ID = projectDescID;
		if cnt < 1 THEN
			BEGIN
				SELECT qtf.Q_ORDER INTO projectOrder
					FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
					ON qtf.Q_FIELD_ID = qf.ID 
					WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'DOC_GROUP' AND qtf.Q_TYPE = 'DM';
				INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
				VALUES ('DM', projectDescID, projectOrder + 1);
			END;
		END IF;
	EXCEPTION
		WHEN no_data_found THEN
			NULL;
	END;
	
	-- End Updating for DM --
   
   
	-- Start Updating for FME --
	
	BEGIN
		-- Insert into Q_FIELD --

	
		SELECT COUNT(1) INTO cnt FROM Q_FIELD WHERE GROUPING_KEY = 'FME_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
		IF cnt < 1 THEN
			BEGIN
				SELECT MAX(ID) INTO maxIndex FROM Q_FIELD WHERE id < 100000;
				INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
				VALUES (maxIndex + 1, 'PROJECT_DESCRIPTION', 'FME_INFO_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
			End;
		END IF;
	
	
		-- Insert into Q_TYPE_FIELDS --

		SELECT ID INTO projectDescID FROM Q_FIELD WHERE GROUPING_KEY = 'FME_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
		SELECT count(1) INTO cnt from Q_TYPE_FIELDS WHERE Q_TYPE = 'FME' AND Q_FIELD_ID = projectDescID;
		if cnt < 1 THEN
			BEGIN
				SELECT qtf.Q_ORDER INTO projectOrder
					FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
					ON qtf.Q_FIELD_ID = qf.ID 
					WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'FME_INFO_GROUP' AND qtf.Q_TYPE = 'FME';
				INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
				VALUES ('FME', projectDescID, projectOrder + 1);
			END;
		END IF;
	EXCEPTION
		WHEN no_data_found THEN
			NULL;
	END;
	
	-- End Updating for FME --
	
	
	-- Start Updating for RSK --
	
	BEGIN
		-- Insert into Q_FIELD --

	
		SELECT COUNT(1) INTO cnt FROM Q_FIELD WHERE GROUPING_KEY = 'RSK_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
		IF cnt < 1 THEN
			BEGIN
				SELECT MAX(ID) INTO maxIndex FROM Q_FIELD WHERE id < 100000;
				INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
				VALUES (maxIndex + 1, 'PROJECT_DESCRIPTION', 'RSK_INFO_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
			End;
		END IF;
	
	
		-- Insert into Q_TYPE_FIELDS --

		SELECT ID INTO projectDescID FROM Q_FIELD WHERE GROUPING_KEY = 'RSK_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
		SELECT count(1) INTO cnt from Q_TYPE_FIELDS WHERE Q_TYPE = 'RSK' AND Q_FIELD_ID = projectDescID;
		if cnt < 1 THEN
			BEGIN
				SELECT qtf.Q_ORDER INTO projectOrder
					FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
					ON qtf.Q_FIELD_ID = qf.ID 
					WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'RSK_INFO_GROUP' AND qtf.Q_TYPE = 'RSK';
				INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
				VALUES ('RSK', projectDescID, projectOrder + 1);
			END;
		END IF;
	EXCEPTION
		WHEN no_data_found THEN
			NULL;
	END;
	
	-- End Updating for RSK --
	
	
	-- Start Updating for RI --
	
	BEGIN
		-- Insert into Q_FIELD --

	
		SELECT COUNT(1) INTO cnt FROM Q_FIELD WHERE GROUPING_KEY = 'SI_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
		IF cnt < 1 THEN
			BEGIN
				SELECT MAX(ID) INTO maxIndex FROM Q_FIELD WHERE id < 100000;
				INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
				VALUES (maxIndex + 1, 'PROJECT_DESCRIPTION', 'SI_INFO_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
			End;
		END IF;
	
	
		-- Insert into Q_TYPE_FIELDS --

		SELECT ID INTO projectDescID FROM Q_FIELD WHERE GROUPING_KEY = 'SI_INFO_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
		SELECT count(1) INTO cnt from Q_TYPE_FIELDS WHERE Q_TYPE = 'RI' AND Q_FIELD_ID = projectDescID;
		if cnt < 1 THEN
			BEGIN
				SELECT qtf.Q_ORDER INTO projectOrder
					FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
					ON qtf.Q_FIELD_ID = qf.ID 
					WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'SI_INFO_GROUP' AND qtf.Q_TYPE = 'RI';
				INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
				VALUES ('RI', projectDescID, projectOrder + 1);
			END;
		END IF;
	EXCEPTION
		WHEN no_data_found THEN
			NULL;
	END;
	
	-- End Updating for RI --
	
	
	
	-- Start Updating for IP --
	
	BEGIN
		-- Insert into Q_FIELD --

	
		SELECT COUNT(1) INTO cnt FROM Q_FIELD WHERE GROUPING_KEY = 'IP_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
		IF cnt < 1 THEN
			BEGIN
				SELECT MAX(ID) INTO maxIndex FROM Q_FIELD WHERE id < 100000;
				INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
				VALUES (maxIndex + 1, 'PROJECT_DESCRIPTION', 'IP_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
			End;
		END IF;
	
	
		-- Insert into Q_TYPE_FIELDS --

		SELECT ID INTO projectDescID FROM Q_FIELD WHERE GROUPING_KEY = 'IP_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
		SELECT count(1) INTO cnt from Q_TYPE_FIELDS WHERE Q_TYPE = 'IP' AND Q_FIELD_ID = projectDescID;
		if cnt < 1 THEN
			BEGIN
				INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
				VALUES ('IP', projectDescID, 29);
			END;
		END IF;
	EXCEPTION
		WHEN no_data_found THEN
			NULL;
	END;
	
	-- End Updating for IP --

	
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
