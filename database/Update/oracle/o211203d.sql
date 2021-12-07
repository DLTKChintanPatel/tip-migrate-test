/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/03/2021
   versions: 10.0.0.16
      issue: TWJ-2291
	  desc:  Adding QB support for CM: Date Extented, Data Segment, Planner.
	  		 Update DB_Field for CHANGE EFFECTIVITY and Q_OP_GROUP_NAME for DM Number to fix getting expection.
			 Update Category Code GROUPING_KEY
 New Fields: 
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o211203d';
  res := update_begin_step(filename, '10.0.0.16');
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
	  
    -- Planner
    select count(1) INTO cnt from q_type_fields where Q_TYPE = 'CM' AND Q_FIELD_ID = 1278;
	if cnt < 1 then
	BEGIN
		insert into q_type_fields (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) 
            values('CM', 1278, 18, 'CM_INFO_GROUP', 'text', null, null);
	End;
    END IF;


    --Category Code
	select count(1) INTO cnt from q_field where id = 1267;
	if cnt > 0 then
    BEGIN
        update q_field set GROUPING_KEY = 'CM_PROCESSING_GROUP' where id = 1267;
    END;
    END IF;

    select count(1) INTO cnt from q_type_fields where Q_TYPE = 'CM' AND Q_FIELD_ID = 1267;
	if cnt > 0 then
	BEGIN
        update q_type_fields SET Q_ORDER = 47, GROUPING_KEY = 'CM_PROCESSING_GROUP' where Q_TYPE = 'CM' and Q_FIELD_ID = 1267;
	End;
    END IF;



	-- Change Effectivity
	select count(1) INTO cnt from q_field where id = 1308;
	if cnt > 0 then
	BEGIN
        UPDATE q_field SET DB_FIELD = 'CM_ENG_CHNG_REQ_REL.CHANGE_EFFECTIVITY', FORCE_UPPER = 'F' WHERE id = 1308;
	End;
    END IF;

	select count(1) INTO cnt from q_join where join_table = 'CM_ENG_CHNG_REQ_REL' and q_type = 'CM' and join_level = 1;
	if cnt < 1 then
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) 
            values('CM_ENG_CHNG_REQ_REL', 'CM', 'JOIN CM_ENG_CHNG_REQ_REL ON CM_ENG_CHNG_REQ_REL.CMSN = CM_RECORD.CMSN AND CM_ENG_CHNG_REQ_REL.BUSINESS_UNIT = CM_RECORD.BUSINESS_UNIT', 1);
	End;
    END IF;


    -- Date Extended
    select count(1) INTO cnt from q_field where id = 1326;
    if cnt < 1 then
    BEGIN
        INSERT INTO q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        	VALUES(1326, 'DATE_EXTENDED', 'CM_PROCESSING_GROUP', 'date', 'CM_RECORD.CM_EXTENSION', 'F');
    END;
    END IF;

    select count(1) INTO cnt from q_type_fields where q_type = 'CM' and q_field_id = 1326;
    if cnt < 1 then
    BEGIN
        INSERT INTO q_type_fields (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        	VALUES('CM', 1326, 51, 'CM_PROCESSING_GROUP', 'date', NULL, NULL);
    END;
    END IF;


	-- DM Number
	select count(1) INTO cnt from q_field where id = 1311;
	if cnt > 0 then
	BEGIN
        UPDATE q_field SET Q_OP_GROUP_NAME = 'number', FORCE_UPPER = 'F' WHERE id = 1311;
	End;
    END IF;

    select count(1) INTO cnt from q_type_fields where Q_TYPE = 'CM' AND Q_FIELD_ID = 1311;
	if cnt > 0 then
	BEGIN
        UPDATE q_type_fields SET Q_OP_GROUP_NAME = 'number' WHERE Q_TYPE = 'CM' AND Q_FIELD_ID = 1311;
	End;
    END IF;


	-- Data Segment
	select count(1) INTO cnt from q_join where join_table = 'CM_CUSTOM_DATA' and q_type = 'CM' and join_level = 1;
	if cnt < 1 then
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values
			('CM_CUSTOM_DATA', 'CM', 'JOIN CM_CUSTOM_DATA %1% ON CM_RECORD.CMSN = %1%.CMSN AND CM_RECORD.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%'' AND %1%.REVISION = %4%', 1);
	End;
    END IF;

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