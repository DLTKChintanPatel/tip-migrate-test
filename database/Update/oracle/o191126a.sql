/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/25/2019
   versions: 10.0.0.08
      issue: 
       desc: Add additional Q_TYPE_FIELD for Manufacturing plan
 New Fields: 	
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o191126a';
  res := update_begin_step(filename, '10.0.0.08');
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
		Execute Immediate
		'INSERT INTO Q_FIELD VALUES(874, ''ALTERNATE'', ''MANUFACTURING_PLAN_INFO_FIELDS'', ''text'', ''G_MANUFACTURING_PLAN.ALTERNATE'',''T'')';
		Execute Immediate
		'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)  VALUES(''MANUFAC_PLAN'', 874, 7, ''MANUFACTURING_PLAN_INFO_FIELDS'', ''text'')';

		Execute Immediate
		'INSERT INTO Q_FIELD VALUES(875, ''REVISED_BY'', ''MANUFACTURING_PLAN_INFO_FIELDS'', ''text'', ''G_MANUFACTURING_PLAN.WHO_MODIFIED'',''F'')';
		Execute Immediate
		'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)  VALUES(''MANUFAC_PLAN'', 875, 8, ''MANUFACTURING_PLAN_INFO_FIELDS'', ''text'')';

		Execute Immediate
		'INSERT INTO Q_FIELD VALUES(876, ''DATE_REVISED'', ''MANUFACTURING_PLAN_INFO_FIELDS'', ''date'', ''G_MANUFACTURING_PLAN.DATE_MODIFIED'', ''F'')';
		Execute Immediate
		'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)  VALUES(''MANUFAC_PLAN'', 876, 9, ''MANUFACTURING_PLAN_INFO_FIELDS'', ''date'')';

		Execute Immediate
		'INSERT INTO Q_FIELD VALUES(877, ''ROUTE_CODE'', ''MANUFACTURING_PLAN_ROUTING_FIELDS'', ''text'', ''G_ROUTE_CODE.ROUTE_CODE'',''T'')';
		Execute Immediate
		'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)  VALUES(''MANUFAC_PLAN'', 877, 10, ''MANUFACTURING_PLAN_ROUTING_FIELDS'', ''text'')';

		Execute Immediate
		'INSERT INTO Q_FIELD VALUES(878, ''ROUTING_NUMBER'', ''MANUFACTURING_PLAN_ROUTING_FIELDS'', ''number'', ''G_ROUTE_CODE.ROUTE_NUMBER'',''T'')';
		Execute Immediate
		'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)  VALUES(''MANUFAC_PLAN'', 878, 11, ''MANUFACTURING_PLAN_ROUTING_FIELDS'', ''number'')';

		Execute Immediate
		'INSERT INTO Q_FIELD VALUES(879, ''ALTERNATE'', ''MANUFACTURING_PLAN_ROUTING_FIELDS'', ''text'', ''G_ROUTE_CODE.ALTERNATE'',''T'')';
		Execute Immediate
		'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)  VALUES(''MANUFAC_PLAN'', 879, 12, ''MANUFACTURING_PLAN_ROUTING_FIELDS'', ''text'')';

		Execute Immediate
		'INSERT INTO Q_FIELD VALUES(880, ''OPERATION_CODE'', ''MANUFACTURING_PLAN_ROUTING_OP_FIELDS'', ''text'', ''RO.OPERATION_CODE'',''T'')';
		Execute Immediate
		'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)  VALUES(''MANUFAC_PLAN'', 880, 13, ''MANUFACTURING_PLAN_ROUTING_OP_FIELDS'', ''text'')';

		Execute Immediate
		'INSERT INTO Q_FIELD VALUES(881, ''DEPARTMENT_CODE'', ''MANUFACTURING_PLAN_ROUTING_OP_FIELDS'', ''text'', ''RO.DEPT_CODE'',''T'')';
		Execute Immediate
		'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)  VALUES(''MANUFAC_PLAN'', 881, 14, ''MANUFACTURING_PLAN_ROUTING_OP_FIELDS'', ''text'')';

		Execute Immediate
		'INSERT INTO Q_FIELD VALUES(882, ''WORK_CENTER'', ''MANUFACTURING_PLAN_ROUTING_OP_FIELDS'', ''text'', ''RO.WORK_CENTER'',''T'')';
		Execute Immediate
		'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)  VALUES(''MANUFAC_PLAN'', 882, 15, ''MANUFACTURING_PLAN_ROUTING_OP_FIELDS'', ''text'')';

		Execute Immediate
		'INSERT INTO Q_JOIN VALUES(''RO'', ''MANUFAC_PLAN'', ''JOIN G_ROUTE_OPERATION_STEPS RO ON RO.PLAN_NUMBER=G_ROUTE_CODE.PLAN_NUMBER AND RO.PLAN_REVISION=G_ROUTE_CODE.PLAN_REVISION AND RO.ROUTE_CODE=G_ROUTE_CODE.ROUTE_CODE AND RO.ROUTE_REV=G_ROUTE_CODE.ROUTE_REV AND RO.ROUTE_NUMBER=G_ROUTE_CODE.ROUTE_NUMBER AND RO.BUSINESS_UNIT IN (:businessUnitList)'', 1)';
	  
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



