/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 11/23/2022
   versions: 10.0.0.17
      issue: TWJ-8509
       desc: Increase Q_ORDER by 1 for NC in Q_TYPE_FIELDS to accomodate Responsible User after Reference Designator,
			 Insert Responsible User into Q_FIELD and associated order record in Q_TYPE_FIELDS.
*/

DECLARE 
	filename varchar(10);
	cnt NUMBER;
	res NUMBER;
	maxIndex NUMBER;
	responsibleUserID NUMBER;
	no_data_found EXCEPTION;
	PRAGMA EXCEPTION_INIT(no_data_found, 100);
	
BEGIN
	filename := 'o221123b';
	res := update_begin_step(filename, '10.0.0.17');
	
	IF res = 1 THEN
	BEGIN
		dbms_output.put_line(CONCAT('skipped ', filename));
		RETURN;
	END;
	
	ELSE
	BEGIN
		dbms_output.put_line(CONCAT('execute ', filename));
		-- ----------------------------------------------------------------------
		--			Put all SQL statements here
		-- ----------------------------------------------------------------------
		
		
		BEGIN
			-- Increment Q_ORDER by 1 for NC Query Builder Options --
		
			BEGIN
				UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1
				WHERE Q_TYPE = 'NC' AND Q_ORDER > 72;
			END;
			
		
			-- Insert into Q_FIELD --

			SELECT COUNT(1) INTO cnt FROM Q_FIELD WHERE GROUPING_KEY = 'NC_LINE_GROUP' AND DISPLAY_KEY = 'RESPONSIBLE_USER';
			IF cnt < 1 THEN
				BEGIN
					SELECT MAX(ID) INTO maxIndex FROM Q_FIELD WHERE id < 100000;
					INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
					VALUES (maxIndex + 1, 'RESPONSIBLE_USER', 'NC_LINE_GROUP', 'text', 'NCLINE.RESPONSIBLE_USER', 'F');
				End;
			END IF;
	
	
			-- Insert into Q_TYPE_FIELDS --

			SELECT ID INTO responsibleUserID FROM Q_FIELD WHERE GROUPING_KEY = 'NC_LINE_GROUP' AND DISPLAY_KEY = 'RESPONSIBLE_USER';
			SELECT count(1) INTO cnt from Q_TYPE_FIELDS WHERE Q_TYPE = 'NC' AND Q_FIELD_ID = responsibleUserID;
			if cnt < 1 THEN
				BEGIN
					INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
					VALUES ('NC', responsibleUserID, 73);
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
		COMMIT;
	END;
	
	END IF;
END;

/
EXIT;
