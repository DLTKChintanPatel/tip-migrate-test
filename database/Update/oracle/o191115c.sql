/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 11/15/2019
   versions: 10.0.0.07
      issue: 38366
       desc: Add field for query builder for DM
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o191115c';
  res := update_begin_step(filename, '10.0.0.07');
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
	  'insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (873, ''PRODUCT_SUBGROUP'', ''DOC_GROUP'', ''text'', ''DM_DOCUMENT.PRODUCT_SUBGROUP'')';
	  
	  Execute Immediate
	  'delete from q_type_fields where q_type = ''DM'' and q_field_id = 873';
	  
	  Execute Immediate
	  'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 26, 873)';
	  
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