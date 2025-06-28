/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Travis Bemann
       date: 02/17/2020
   versions: 10.0.0.10
      issue: 39128
       desc: Update database for GT Master Query Builder changes to add gtype and stockRoom Query Builder fields.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200217b';
  res := update_begin_step(filename, '10.0.0.10');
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

		execute immediate
		'insert into q_op_group (NAME, QUERY) values (''gtype'', ''select distinct gtype as "VAL" from ac_gt_access where business_unit = :businessUnit and security_group in (:securityGroups)'')';
		
		execute immediate
		'insert into q_op_group (NAME, QUERY) values (''stockRoom'', ''select distinct stock_room as "VAL" from ac_gt_access where business_unit = :businessUnit and security_group in (:securityGroups)'')';
		
		execute immediate
		'insert into q_operation (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) values (308, ''WHICH_IS_NOT_BLANK'', ''gtype'', ''col is not null'', ''text'', ''F'')';
		
		execute immediate
		'insert into q_operation (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) values (309, ''EQUALS'', ''gtype'', ''col = ''''snip'''''', ''choice'', ''T'')';
		
		execute immediate
		'insert into q_operation (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) values (310, ''WHICH_IS_NOT_BLANK'', ''stockRoom'', ''col is not null'', ''text'', ''F'')';
		
		execute immediate
		'insert into q_operation (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) values (311, ''EQUALS'', ''stockRoom'', ''col = ''''snip'''''', ''choice'', ''T'')';
		
		execute immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values (886, ''GTYPE'', ''GT_MASTER_GROUP'', ''gtype'', ''GT_MASTER.GTYPE'', ''T'')';
		
		execute immediate
		'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values (887, ''STOCK_ROOM'', ''GT_MASTER_GROUP'', ''stockRoom'', ''GT_MASTER.STOCK_ROOM'', ''T'')';
		
		execute immediate
		'insert into q_type_fields (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) values (''GT_MS'', 886, 43, ''GT_MASTER_GROUP'', NULL, NULL, NULL)';
		
		execute immediate
		'insert into q_type_fields (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) values (''GT_MS'', 887, 44, ''GT_MASTER_GROUP'', NULL, NULL, NULL)';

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