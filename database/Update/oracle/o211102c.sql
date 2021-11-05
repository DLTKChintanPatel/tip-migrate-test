/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 11/02/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Add Conditional Formatting fields for Fleet Management
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o211102c';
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

    BEGIN
        insert into q_choice (op_id, q_order, q_value, display_key) values ('453', 1, 'HOURS', 'HOURS');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;
    
    BEGIN
        insert into q_choice (op_id, q_order, q_value, display_key) values ('453', 2, 'USE', 'USE');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;
    
    BEGIN
        insert into CONDITIONAL_OP_GROUP ("NAME", "QUERY") values ('controlType', 'select q_value as "VAL" from q_choice where OP_ID = 453');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;
	
    BEGIN
        insert into CONDITIONAL_OP_GROUP ("NAME", "QUERY") values ('fmSegmentType', 'select distinct e.element_type as "VAL" from g_ui_elements e inner join sn_event_segment_rel r on e.element_id = r.element_id and e.business_unit = r.orig_business_unit and r.applies_to_event = ''T'' where e.applies_to_fleet_management = ''T'' and e.business_unit in ( :buList ) order by e.element_type asc');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;
	
    BEGIN
        insert into CONDITIONAL_OP_GROUP ("NAME", "QUERY") values ('eventType', 'select distinct e.event_type as "VAL" from sn_event e inner join sn_log_event l on e.business_unit = l.business_unit where e.business_unit in ( :buList ) order by e.event_type asc');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;
	
    BEGIN
        insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
        values ('controlType', 'FM', 'CONTROL_TYPE', 1, 'controlType');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;
	
    BEGIN
        insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
        values ('eventType', 'FM', 'EVENT_TYPE', 2, 'eventType');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;
	
    BEGIN
        insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
        values ('intervalHours', 'FM', 'INTERVAL_HOURS', 3, 'numeric');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;
	
    BEGIN
        insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
        values ('intervalHoursWarn', 'FM', 'INTERVAL_HOURS_WARN', 4, 'numeric');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;
	
    BEGIN
        insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
        values ('intervalHoursLifeLimit', 'FM', 'INTERVAL_HOURS_LIFE_LIMIT', 5, 'numeric');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;
	
    BEGIN
        insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
        values ('intervalHoursLifeLimitWarn', 'FM', 'INTERVAL_HOURS_LIFE_LIMIT_WARN', 6, 'numeric');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;
	
    BEGIN
        insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
        values ('intervalUse', 'FM', 'INTERVAL_USE', 7, 'numeric');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;
	
    BEGIN
        insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
        values ('intervalUseWarn', 'FM', 'INTERVAL_HOURS_WARN', 8, 'numeric');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;
	
    BEGIN
        insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
        values ('intervalUseLifeLimit', 'FM', 'INTERVAL_HOURS_LIFE_LIMIT', 9, 'numeric');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;
	
    BEGIN
        insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
        values ('intervalUseLifeLimitWarn', 'FM', 'INTERVAL_HOURS_LIFE_LIMIT_WARN', 10, 'numeric');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;
	
    BEGIN
        insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
        values ('segmentType', 'FM', 'SEGMENT_TYPE', 11, 'fmSegmentType');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;
	
    BEGIN
        insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
        values ('segmentName', 'FM', 'SEGMENT_NAME', 12, 'text');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;
	
    BEGIN
        insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
        values ('INLIST8', 'fmSegmentType', 'TEXT_CONTAINED_IN_LIST', 'choicemulti', 'T');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;
	
    BEGIN
        insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
        values ('NOTINLIST8', 'fmSegmentType', 'TEXT_NOT_CONTAIN', 'choicemulti', 'T');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;
	
    BEGIN
        insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
        values ('INLIST9', 'eventType', 'TEXT_CONTAINED_IN_LIST', 'choicemulti', 'T');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;
	
    BEGIN
        insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
        values ('NOTINLIST9', 'eventType', 'TEXT_NOT_CONTAIN', 'choicemulti', 'T');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;
	
    BEGIN
        insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
        values ('INLIST10', 'controlType', 'TEXT_CONTAINED_IN_LIST', 'choicemulti', 'T');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;
	
    BEGIN
        insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
        values ('NOTINLIST10', 'controlType', 'TEXT_NOT_CONTAIN', 'choicemulti', 'T');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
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
