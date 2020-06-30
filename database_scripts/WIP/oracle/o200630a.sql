/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/30/2020
   versions: 10.0.0.13
      issue: TWJ-455
       desc: add CH_TYPE values in Query Builder
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o200630a';
  res := update_begin_step(filename, '10.0.0.13');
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
		Execute Immediate 
	    'update q_field set q_op_group_name = ''chType'' where id = 441';
	  	EXCEPTION 
		  WHEN column_not_exists THEN
		  NULL;
	  END;
	
	BEGIN
		Execute Immediate 
	    'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed)
			values (''318'', ''WHICH_IS_BLANK'', ''chType'', ''(col is null or col = '''')'', ''text'', ''F'')';
	  EXCEPTION
	    WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;

    BEGIN
		Execute Immediate 
	    'insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed)
			values (''319'', ''TEXT_CONTAINED_IN_LIST'', ''chType'', ''col in (snip)'', ''choicemulti'', ''T'')';
	  EXCEPTION
	    WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;

	BEGIN
		Execute Immediate 
	    'insert into q_op_group (name, query) 
			values ( ''chType'', ''select ch_type as "VAL" from ch_type where business_unit in ( :buList ) and r_status = ''''A'''' order by ch_type'')';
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
