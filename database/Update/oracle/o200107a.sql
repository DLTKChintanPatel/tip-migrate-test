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
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_rocord_exists number := 0;
BEGIN
  filename := 'o200107a';
  res := update_begin_step(filename, '10.0.0.09');
  res := 0;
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
	  	  Select count(*) into v_rocord_exists from Q_FIELD where ID = 884;
		  if (v_rocord_exists = 0) then
			  Execute Immediate
		      'INSERT INTO Q_FIELD VALUES(884, ''SUPPRESS_MAT_ALLOC_TO_HOST'', ''IM_VIEW_ALLOC_INFO_GROUP'', ''trueFalse'', ''IM_MATERIAL_ALLOCATION.SUPPRESS_MAT_ALLOC_TO_HOST'',''F'')';
		  end if;
		
	      Select count(*) into v_rocord_exists from Q_TYPE_FIELDS where (Q_TYPE = 'IM_VIEW_ALLOC' AND Q_FIELD_ID = 884);
		  if (v_rocord_exists = 0) then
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