/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 01/18/2024
   versions: 10.18
   issue: 2059249
   desc:  change column length.
*/

DECLARE 
  filename varchar(15);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
  filename := 'o240118a';
  res := update_begin_step(filename, '10.18');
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

		-- Conditional logic for renamed column: MRP_ROUTE_REV → ROUTING_REVISION
		DECLARE
		  v_use_new_names NUMBER := 0;
		  v_alter_sql VARCHAR2(200);
		BEGIN
		  SELECT COUNT(*) INTO v_use_new_names
		  FROM user_tab_columns
		  WHERE table_name = 'G_WORK_ORDERS_AUDIT' AND column_name = 'ROUTING_REVISION';

		  IF v_use_new_names > 0 THEN
		    v_alter_sql := 'ALTER TABLE G_WORK_ORDERS_AUDIT MODIFY ROUTING_REVISION VARCHAR2(20 char)';
		  ELSE
		    v_alter_sql := 'ALTER TABLE G_WORK_ORDERS_AUDIT MODIFY MRP_ROUTE_REV VARCHAR2(20 char)';
		  END IF;

			--G_WORK_ORDERS_AUDIT
			BEGIN
				Execute IMMEDIATE v_alter_sql;
			EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_not_exists THEN NULL;
			END;
		END;


			--G_DEPARTMENTS
			BEGIN
				Execute IMMEDIATE 'ALTER TABLE G_DEPARTMENTS MODIFY HOST_MRP_TYPE VARCHAR2(20 char)';
			EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_not_exists THEN NULL;
			END;


			--TCM_WO_RELATION
			BEGIN
				Execute IMMEDIATE 'ALTER TABLE TCM_WO_RELATION MODIFY QTY NUMBER(22, 0)';
			EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_not_exists THEN NULL;
			END;


			--SN_LOWER_LEVEL_EXT
			BEGIN
				Execute IMMEDIATE 'ALTER TABLE SN_LOWER_LEVEL_EXT MODIFY INVENTORY_ITEM_NUMBER VARCHAR2(60 char)';
			EXCEPTION
				WHEN table_not_exists THEN NULL;
				WHEN column_not_exists THEN NULL;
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

Exit;