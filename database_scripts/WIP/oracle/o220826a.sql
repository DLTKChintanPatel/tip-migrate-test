/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 08/26/2022
   versions: 10.0.0.17
      issue: TWJ-7728
       desc: Shifting Q_ORDER of Q_TYPE fields for new Project Desc field
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  projectOrder NUMBER;
  cnt NUMBER;
  no_data_found EXCEPTION;
  PRAGMA EXCEPTION_INIT(no_data_found, 100);
BEGIN
  filename := 'o220826a';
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
	
	--Start Shifting Q_ORDER of Q_TYPE_FIELDS IF NEEDED(APQ) --
	
	BEGIN
		SELECT qtf.Q_ORDER INTO projectOrder
			FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
			ON qtf.Q_FIELD_ID = qf.ID 
			WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'APQ_INFO_GROUP' AND qtf.Q_TYPE = 'APQ';
		
		SELECT COUNT(1) INTO cnt FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'APQ' AND Q_ORDER = (projectOrder + 1);
	
		IF cnt = 1 THEN
			BEGIN
				UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
				WHERE Q_TYPE = 'APQ' AND Q_ORDER > projectOrder;
			END;
		END IF;
	EXCEPTION
		WHEN no_data_found THEN
			NULL;
	END;
	
	--End Shifting Q_ORDER of Q_TYPE_FIELDS IF NEEDED(APQ) --
	
	
	
	--Start Shifting Q_ORDER of Q_TYPE_FIELDS IF NEEDED(AM) --
	BEGIN
		SELECT qtf.Q_ORDER INTO projectOrder
			FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
			ON qtf.Q_FIELD_ID = qf.ID 
			WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'AUDIT_INFO_GROUP' AND qtf.Q_TYPE = 'AM';
		
		SELECT COUNT(1) INTO cnt FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'AM' AND Q_ORDER = (projectOrder + 1);
	
		IF cnt = 1 THEN
			BEGIN
				UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
				WHERE Q_TYPE = 'AM' AND Q_ORDER > projectOrder;
			END;
		END IF;
	EXCEPTION
		WHEN no_data_found THEN
			NULL;
	END;
	
	--End Shifting Q_ORDER of Q_TYPE_FIELDS IF NEEDED(AM) --
	
	
	
	--Start Shifting Q_ORDER of Q_TYPE_FIELDS IF NEEDED(CM) --
	
	BEGIN
		SELECT qtf.Q_ORDER INTO projectOrder
			FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
			ON qtf.Q_FIELD_ID = qf.ID 
			WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'CM_INFO_GROUP' AND qtf.Q_TYPE = 'CM';
		
		SELECT COUNT(1) INTO cnt FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'CM' AND Q_ORDER = (projectOrder + 1);
	
		IF cnt = 1 THEN
			BEGIN
				UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
				WHERE Q_TYPE = 'CM' AND Q_ORDER > projectOrder;
			END;
		END IF;
	EXCEPTION
		WHEN no_data_found THEN
			NULL;
	END;
	
	--End Shifting Q_ORDER of Q_TYPE_FIELDS IF NEEDED(CM) --
	
	
	--Start Shifting Q_ORDER of Q_TYPE_FIELDS IF NEEDED(CH) --
	
	BEGIN
		SELECT qtf.Q_ORDER INTO projectOrder
			FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
			ON qtf.Q_FIELD_ID = qf.ID 
			WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'PROD_GROUP' AND qtf.Q_TYPE = 'CH';
		
		SELECT COUNT(1) INTO cnt FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'CH' AND Q_ORDER = (projectOrder + 1);
	
		IF cnt = 1 THEN
			BEGIN
				UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
				WHERE Q_TYPE = 'CH' AND Q_ORDER > projectOrder;
			END;
		END IF;
	EXCEPTION
		WHEN no_data_found THEN
			NULL;
	END;
	
	--End Shifting Q_ORDER of Q_TYPE_FIELDS IF NEEDED(CH) --
	
	
	--Start Shifting Q_ORDER of Q_TYPE_FIELDS IF NEEDED(DM) --
	
	BEGIN
		SELECT qtf.Q_ORDER INTO projectOrder
			FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
			ON qtf.Q_FIELD_ID = qf.ID 
			WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'DOC_GROUP' AND qtf.Q_TYPE = 'DM';
		
		SELECT COUNT(1) INTO cnt FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'DM' AND Q_ORDER = (projectOrder + 1);
	
		IF cnt = 1 THEN
			BEGIN
				UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
				WHERE Q_TYPE = 'DM' AND Q_ORDER > projectOrder;
			END;
		END IF;
	EXCEPTION
		WHEN no_data_found THEN
			NULL;
	END;
	
	--End Shifting Q_ORDER of Q_TYPE_FIELDS IF NEEDED(DM) --



	--Start Shifting Q_ORDER of Q_TYPE_FIELDS IF NEEDED(FME) --
	
	BEGIN
		SELECT qtf.Q_ORDER INTO projectOrder
			FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
			ON qtf.Q_FIELD_ID = qf.ID 
			WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'FME_INFO_GROUP' AND qtf.Q_TYPE = 'FME';
		
		SELECT COUNT(1) INTO cnt FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'FME' AND Q_ORDER = (projectOrder + 1);
	
		IF cnt = 1 THEN
			BEGIN
				UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
				WHERE Q_TYPE = 'FME' AND Q_ORDER > projectOrder;
			END;
		END IF;
	EXCEPTION
		WHEN no_data_found THEN
			NULL;
	END;
	
	--End Shifting Q_ORDER of Q_TYPE_FIELDS IF NEEDED(FME) --
	
	
	--Start Shifting Q_ORDER of Q_TYPE_FIELDS IF NEEDED(RSK) --
	
	BEGIN
		SELECT qtf.Q_ORDER INTO projectOrder
			FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
			ON qtf.Q_FIELD_ID = qf.ID 
			WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'RSK_INFO_GROUP' AND qtf.Q_TYPE = 'RSK';
		
		SELECT COUNT(1) INTO cnt FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'RSK' AND Q_ORDER = (projectOrder + 1);
	
		IF cnt = 1 THEN
			BEGIN
				UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
				WHERE Q_TYPE = 'RSK' AND Q_ORDER > projectOrder;
			END;
		END IF;	
	EXCEPTION
		WHEN no_data_found THEN
			NULL;
	END;
	
	--End Shifting Q_ORDER of Q_TYPE_FIELDS IF NEEDED(RSK) --
	
	
	
	--Start Shifting Q_ORDER of Q_TYPE_FIELDS IF NEEDED(RI) --
	
	BEGIN
		SELECT qtf.Q_ORDER INTO projectOrder
			FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
			ON qtf.Q_FIELD_ID = qf.ID 
			WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'SI_INFO_GROUP' AND qtf.Q_TYPE = 'RI';
		
		SELECT COUNT(1) INTO cnt FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'RI' AND Q_ORDER = (projectOrder + 1);
	
		IF cnt = 1 THEN
			BEGIN
				UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
				WHERE Q_TYPE = 'RI' AND Q_ORDER > projectOrder;
			END;
		END IF;
	EXCEPTION
		WHEN no_data_found THEN
			NULL;
	END;
	
	--End Shifting Q_ORDER of Q_TYPE_FIELDS IF NEEDED(RI) --
	
	
	
	--Start Shifting Q_ORDER of Q_TYPE_FIELD IF NEEDED(IP) --
	
	BEGIN
		SELECT COUNT(1) INTO cnt FROM Q_FIELD WHERE GROUPING_KEY = 'IP_GROUP' AND DISPLAY_KEY = 'PROJECT_DESCRIPTION';
		IF cnt < 1 THEN
			BEGIN
				UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
				WHERE Q_TYPE = 'RI' AND Q_ORDER > 28;
			END;
		END IF;
	EXCEPTION
		WHEN no_data_found THEN
        NULL;
	END;
	
	--End Shifting Q_ORDER of Q_TYPE_FIELDS IF NEEDED(IP) --
	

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
