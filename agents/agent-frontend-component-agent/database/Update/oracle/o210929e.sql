/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: mwi
       date: 09/29/2021
   versions: 10.0.0.16
      issue: TWJ-5613
       desc: Update selection queries to return distinct records and order the results 
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
BEGIN
  filename := 'o210929e';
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
		
		  UPDATE CONDITIONAL_OP_GROUP SET QUERY = 'select distinct operation_code as "VAL" from g_operation where business_unit in ( :buList ) and r_status = ''A'' order by operation_code asc' WHERE NAME = 'opCode';
	
	    UPDATE CONDITIONAL_OP_GROUP SET QUERY = 'select distinct e.label as "VAL" from g_ui_elements e inner join g_ui_records_to_elements x on x.g_ui_elements_pk = e.g_ui_elements_pk inner join g_ui_custom_records r on r.g_ui_custom_records_pk = x.g_ui_custom_records_pk where r.module_name = :moduleType and e.business_unit in ( :buList ) order by e.label asc' WHERE NAME = 'segName';
	
	    UPDATE CONDITIONAL_OP_GROUP SET QUERY = 'select distinct e.element_type as "VAL" from g_ui_elements e inner join g_ui_records_to_elements x on x.g_ui_elements_pk = e.g_ui_elements_pk inner join g_ui_custom_records r on r.g_ui_custom_records_pk = x.g_ui_custom_records_pk where r.module_name = :moduleType and e.business_unit in ( :buList ) order by e.element_type asc' WHERE NAME = 'segType';
		
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	  update_end_step(filename);
      COMMIT;
	  
    END;
  End If;	 
END;
/
Exit;