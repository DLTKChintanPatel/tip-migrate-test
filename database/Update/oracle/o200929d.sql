/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 29/09/2020
   versions: 10.0.0.15
   issue: TWJ-944
   desc: ADD Contract, Project Priority Rating, Priority Sequence and Host Work Order Priority to SFE query builder
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200929d';
  res := update_begin_step(filename, '10.0.0.15');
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
		
        select count(1) into res from Q_FIELD where id = 952;
		if res = 0 then
			INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values (952, 'HOST_WORK_ORDER_PRIORITY', 'SFE_WO_GROUP', 'number', 'G_WORK_ORDERS.HOST_WORK_ORDER_PRIORITY', 'F');
		end if;

        select count(1) into res from Q_FIELD where id = 953;
		if res = 0 then
			INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values (953, 'PRIORITY_SEQUENCE', 'SFE_WO_GROUP', 'number', 'SFE_WORK_ORDER_PRIORITY.PRIORITY_SEQUENCE', 'F');
		end if;

        select count(1) into res from Q_FIELD where id = 954;
		if res = 0 then
			INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values (954, 'PRIORITY_RATING', 'SFE_WO_GROUP', 'text', 'G_PROJECT.PRIORITY_RATING', 'F');
		end if;
		
		select count(1) into res from Q_TYPE_FIELDS where Q_TYPE = 'SFE_WO' and Q_FIELD_ID = 952;
		if res = 0 then
			INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES ('SFE_WO', 952, 280, 'SFE_WO_GROUP', 'number');
		end if;
		
		select count(1) into res from Q_TYPE_FIELDS where Q_TYPE = 'SFE_WO' and Q_FIELD_ID = 953;
		if res = 0 then
			INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES ('SFE_WO', 953, 290, 'SFE_WO_GROUP', 'number');
		end if;

        select count(1) into res from Q_TYPE_FIELDS where Q_TYPE = 'SFE_WO' and Q_FIELD_ID = 954;
		if res = 0 then
			INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES ('SFE_WO', 954, 300, 'SFE_WO_GROUP', 'text');
		end if;

        select count(1) into res from Q_TYPE_FIELDS where Q_TYPE = 'SFE_TI' and Q_FIELD_ID = 171;
		if res = 0 then
			INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES ('SFE_TI', 171, 230, 'SFE_WO_GROUP', 'text');
		end if;

        select count(1) into res from Q_TYPE_FIELDS where Q_TYPE = 'SFE_TI' and Q_FIELD_ID = 952;
		if res = 0 then
			INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES ('SFE_TI', 952, 240, 'SFE_WO_GROUP', 'number');
		end if;

        select count(1) into res from Q_TYPE_FIELDS where Q_TYPE = 'SFE_TI' and Q_FIELD_ID = 953;
		if res = 0 then
			INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES ('SFE_TI', 953, 250, 'SFE_WO_GROUP', 'number');
		end if;

        select count(1) into res from Q_TYPE_FIELDS where Q_TYPE = 'SFE_TI' and Q_FIELD_ID = 954;
		if res = 0 then
			INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES ('SFE_TI', 954, 260, 'SFE_WO_GROUP', 'number');
		end if;

		select count(1) into res from Q_JOIN where JOIN_TABLE = 'G_PROJECT' and Q_TYPE = 'SFE_TI' and JOIN_LEVEL = 1;
        if res = 0 then
        	INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) VALUES ('G_PROJECT', 'SFE_TI', 1, 'JOIN G_PROJECT ON G_PROJECT.PROJECT = G_WORK_ORDERS.PROJECT AND G_PROJECT.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT');
        end if;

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
