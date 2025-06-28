/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 01/01/2019
    versions: 10.0.0.09
      issue: TQ-1640
       desc: Adding Query Builder fields for IM_MATERIAL_ALLOCATION.SUPPRESS_MAT_ALLOC_TO_HOST
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'm200107a';
  res := update_begin_step(filename, '10.0.0.09');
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

    select count(1) into res from q_field where ID = 884;
		if res = 0 then
      Execute Immediate
      'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(884, ''SUPPRESS_MAT_ALLOC_TO_HOST'', ''IM_VIEW_ALLOC_INFO_GROUP'', ''trueFalse'', ''IM_MATERIAL_ALLOCATION.SUPPRESS_MAT_ALLOC_TO_HOST'',''F'')';
		end if;

    select count(1) into res from Q_TYPE_FIELDS where Q_TYPE = 'IM_VIEW_ALLOC' and Q_FIELD_ID = 884;
		if res = 0 then
      Execute Immediate
      'INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) VALUES(''IM_VIEW_ALLOC'', 884, 29, ''IM_VIEW_ALLOC_INFO_GROUP'', ''trueFalse'')';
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