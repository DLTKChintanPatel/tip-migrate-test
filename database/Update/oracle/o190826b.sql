/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/26/2019
   versions: 
      issue: 
       desc: Added a dropdown item 'Shelf Life WIP Expiration Date' in query builder for 'Inventory Master' screen.
 New Fields: 	
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_rocord_exists number := 0;
BEGIN
  filename := 'o190826b';
  res := update_begin_step(filename, '7.10.11');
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
	  Select count(*) into v_rocord_exists from Q_FIELD where ID = 870;
	  if (v_rocord_exists = 0) then
		  Execute Immediate
		  'Insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (870, ''SHELF_LIFE_WIP_EXPIRATION_DATE'', ''TCM_INFO_GROUP'', ''date'', ''TCM_INVENTORY.SHELF_LIFE_WIP_EXPIRATION_DATE'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from Q_TYPE_FIELDS where (Q_TYPE = 'TCM' AND Q_FIELD_ID = 870);
	  if (v_rocord_exists = 0) then
		  Execute Immediate
		  'Insert into Q_TYPE_FIELDS (Q_TYPE, Q_ORDER, Q_FIELD_ID, GROUPING_KEY) values(''TCM'', 24, 870, ''TCM_INFO_GROUP'')';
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