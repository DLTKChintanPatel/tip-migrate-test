/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 09/13/2019
    versions: WEB
      issue: 
       desc: Adding a dropdown caType list for ca type, adding to ca quickfind and changing for ca type
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_rocord_exists number := 0;
BEGIN
  filename := 'o190913c';
  res := update_begin_step(filename, '10.0.0.05');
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
		-- new op group for caType
		Select count(*) into v_rocord_exists from q_op_group where name = 'caType';
	  	if (v_rocord_exists = 0) then
		  Execute Immediate
		'insert into q_op_group (name, query)
		  values ( ''caType'', ''select type as "VAL" from ca_type where business_unit in ( :buList ) order by type_order, type'')';
		end if;

		-- new operation for caType
		Select count(*) into v_rocord_exists from q_operation where id = 305;
	  	if (v_rocord_exists = 0) then
		  Execute Immediate
		'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed)
		  values (''305'', ''TEXT_CONTAINED_IN_LIST'', ''caType'', ''col in (snip)'', ''choicemulti'', ''T'')';
		end if;

		-- new entry for quickfind
		Select count(*) into v_rocord_exists from q_type_quickfield where q_type = 'CA' and q_field_id = 86;
	  	if (v_rocord_exists = 0) then
		  Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order, q_op_group_name) values(''CA'', 86, 3, ''caType'')';
		end if;

		-- type field change
		Execute Immediate
		'update q_type_fields
		set q_op_group_name = ''caType''
		where q_field_id = 86
		and q_type = ''CA''';

		-- redo order for quickfind
		Execute Immediate
		'update q_type_quickfield
		set q_order = 4
		where q_type = ''CA''
		and q_field_id = 84';
		 
		Execute Immediate 
		'update q_type_quickfield
		set q_order = 5
		where q_type = ''CA''
		and q_field_id = 49';

		Execute Immediate
		'update q_type_quickfield
		set q_order = 6
		where q_type = ''CA''
		and q_field_id = 71';

		Execute Immediate
		'update q_type_quickfield
		set q_order = 7
		where q_type = ''CA''
		and q_field_id = 89';

		Execute Immediate
		'update q_type_quickfield
		set q_order = 8
		where q_type = ''CA''
		and q_field_id = 76';

		Execute Immediate
		'update q_type_quickfield
		set q_order = 9
		where q_type = ''CA''
		and q_field_id = 158';

		Execute Immediate
		'update q_type_quickfield
		set q_order = 10
		where q_type = ''CA''
		and q_field_id = 156';

		Execute Immediate
		'update q_type_quickfield
		set q_order = 11
		where q_type = ''CA''
		and q_field_id = 155';

		Execute Immediate
		'update q_type_quickfield
		set q_order = 12
		where q_type = ''CA''
		and q_field_id = 293';

		Execute Immediate
		'update q_type_quickfield
		set q_order = 13
		where q_type = ''CA''
		and q_field_id = 302';

		Execute Immediate
		'update q_type_quickfield
		set q_order = 14
		where q_type = ''CA''
		and q_field_id = 299';
		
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