set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_rocord_exists number := 0;
BEGIN
  filename := 'o191021a';
  res := update_begin_step(filename, '10.0.0.06');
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
	  'delete from q_operation where id in (252,253)';
	  
	  
	  Select count(*) into v_rocord_exists from q_operation where id = '252';
	  if (v_rocord_exists = 0) then
      Execute Immediate
      'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''252'', ''WHICH_IS_BLANK'', ''subTierType'', ''(col is null or col = '''''''')'', ''text'', ''F'')';
	  END IF;

	  Select count(*) into v_rocord_exists from q_operation where id = '253';
	  if (v_rocord_exists = 0) then
      Execute Immediate
      'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values (''253'', ''TEXT_CONTAINED_IN_LIST'', ''subTierType'', ''col in (snip)'', ''choicemulti'', ''T'')';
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