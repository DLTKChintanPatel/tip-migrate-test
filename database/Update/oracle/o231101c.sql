/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 11/01/2023
   versions: 10.18
      issue: 1878121
       desc: Setting MRP_ROUT_REV size to 20 characters for the tables
*/

DECLARE
	filename varchar(10);
	res NUMBER;
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	table_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(table_not_exists, -942);
	object_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(object_exists, -955);
	object_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
	column_list_indexed EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_list_indexed, -1408);
	duplicate_keys_found EXCEPTION;
	PRAGMA EXCEPTION_INIT(duplicate_keys_found, -1452);

BEGIN
	filename := 'o231101c';
	res := update_begin_step(filename, '10.18');
	IF res = 1 THEN
		BEGIN
			dbms_output.put_line(concat('skipped ', filename));
			RETURN;
		END;
	ELSE
		BEGIN
			dbms_output.put_line(concat('execute ', filename));
			-- ----------------------------------------------------------------------
			--			Put all SQL statements here
			-- ----------------------------------------------------------------------
			-- Conditional logic for renamed columns: ROUTE_REV → AUDIT_TRAIL_REVISION, MRP_ROUTE_REV → ROUTING_REVISION
			DECLARE
				v_use_new_names NUMBER := 0;
				v_route_rev_col VARCHAR2(50);
				v_mrp_route_rev_col VARCHAR2(50);
			BEGIN
				-- Check if new column names exist
				SELECT COUNT(*) INTO v_use_new_names
				FROM user_tab_columns
				WHERE table_name = 'G_ROUTE_CODE' AND column_name = 'ROUTING_REVISION';

				IF v_use_new_names > 0 THEN
					v_route_rev_col := 'AUDIT_TRAIL_REVISION';
					v_mrp_route_rev_col := 'ROUTING_REVISION';
				ELSE
					v_route_rev_col := 'ROUTE_REV';
					v_mrp_route_rev_col := 'MRP_ROUTE_REV';
				END IF;

				-- table: G_MANUFACTURING_PLAN
				BEGIN
					EXECUTE IMMEDIATE 'ALTER TABLE G_MANUFACTURING_PLAN MODIFY ' || v_mrp_route_rev_col || ' VARCHAR2(20)';
				EXCEPTION
					WHEN table_not_exists THEN NULL;
					WHEN column_not_exists THEN NULL;
				END;

				-- table: G_MANUFACTURING_PLAN_AUDIT
				BEGIN
					EXECUTE IMMEDIATE 'ALTER TABLE G_MANUFACTURING_PLAN_AUDIT MODIFY ' || v_mrp_route_rev_col || ' VARCHAR2(20)';
				EXCEPTION
					WHEN table_not_exists THEN NULL;
					WHEN column_not_exists THEN NULL;
				END;

				-- table: G_WORK_ORDERS
				BEGIN
					EXECUTE IMMEDIATE 'ALTER TABLE G_WORK_ORDERS MODIFY ' || v_mrp_route_rev_col || ' VARCHAR2(20)';
				EXCEPTION
					WHEN table_not_exists THEN NULL;
					WHEN column_not_exists THEN NULL;
				END;

				-- table: G_WORK_ORDERS_AUDIT
				BEGIN
					EXECUTE IMMEDIATE 'ALTER TABLE G_WORK_ORDERS_AUDIT MODIFY ' || v_mrp_route_rev_col || ' VARCHAR2(20)';
				EXCEPTION
					WHEN table_not_exists THEN NULL;
					WHEN column_not_exists THEN NULL;
				END;

				-- table: SN_SPEC_INSTRUCTIONS
				BEGIN
					EXECUTE IMMEDIATE 'ALTER TABLE SN_SPEC_INSTRUCTIONS MODIFY ' || v_mrp_route_rev_col || ' VARCHAR2(20)';
				EXCEPTION
					WHEN table_not_exists THEN NULL;
					WHEN column_not_exists THEN NULL;
				END;

				-- table: STG_ROUTE_CODE
				BEGIN
					EXECUTE IMMEDIATE 'ALTER TABLE STG_ROUTE_CODE MODIFY ' || v_mrp_route_rev_col || ' VARCHAR2(20)';
				EXCEPTION
					WHEN table_not_exists THEN NULL;
					WHEN column_not_exists THEN NULL;
				END;

				-- table: STG_WORK_ORDER
				BEGIN
					EXECUTE IMMEDIATE 'ALTER TABLE STG_WORK_ORDER MODIFY ' || v_mrp_route_rev_col || ' VARCHAR2(20)';
				EXCEPTION
					WHEN table_not_exists THEN NULL;
					WHEN column_not_exists THEN NULL;
				END;

				-- table: STG_WORK_ORDER_ROUTE_HEADER
				BEGIN
					EXECUTE IMMEDIATE 'ALTER TABLE STG_WORK_ORDER_ROUTE_HEADER MODIFY ' || v_mrp_route_rev_col || ' VARCHAR2(20)';
				EXCEPTION
					WHEN table_not_exists THEN NULL;
					WHEN column_not_exists THEN NULL;
				END;

				-- MRP_ROUTE_REV column is in an index in G_ROUTE_CODE. Dropping the index and creating it again after changing the column, to avoid unwanted issues.
				BEGIN
					EXECUTE IMMEDIATE 'DROP INDEX G_ROUTE_CODE001';
				EXCEPTION
					WHEN object_not_exists THEN NULL;
				END;
				BEGIN
					EXECUTE IMMEDIATE 'ALTER TABLE G_ROUTE_CODE MODIFY ' || v_mrp_route_rev_col || ' VARCHAR2(20)';
				EXCEPTION
					WHEN table_not_exists THEN NULL;
					WHEN column_not_exists THEN NULL;
				END;
				BEGIN
					EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX G_ROUTE_CODE001 ON G_ROUTE_CODE (ROUTE_CODE, ROUTING_SEQUENCE_ID, ' || v_route_rev_col || ', ROUTE_NUMBER, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, ' || v_mrp_route_rev_col || ', ALTERNATE)';
				EXCEPTION
					WHEN object_exists THEN NULL;
					WHEN column_list_indexed THEN NULL;
					WHEN duplicate_keys_found THEN
						RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. G_ROUTE_CODE table has multiple records. This cannot be corrected by the script and need user intervention to manually correct.');
				END;

				-- MRP_ROUTE_REV column is in an index in G_ROUTE_OPERATION_STEPS. Dropping the index and creating it again after changing the column, to avoid unwanted issues.
				BEGIN
					EXECUTE IMMEDIATE 'DROP INDEX G_ROUTE_OPERATION_STEPS001';
				EXCEPTION
					WHEN object_not_exists THEN NULL;
				END;
				BEGIN
					EXECUTE IMMEDIATE 'ALTER TABLE G_ROUTE_OPERATION_STEPS MODIFY ' || v_mrp_route_rev_col || ' VARCHAR2(20)';
				EXCEPTION
					WHEN table_not_exists THEN NULL;
					WHEN column_not_exists THEN NULL;
				END;
				BEGIN
					EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX G_ROUTE_OPERATION_STEPS001 ON G_ROUTE_OPERATION_STEPS (ROUTE_CODE, ' || v_route_rev_col || ', ROUTE_NUMBER, STEP_ORDER, STEP_ORDER_SUB, ROUTING_SEQUENCE_ID, HOST_ITEMID, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, ' || v_mrp_route_rev_col || ', ALTERNATE)';
				EXCEPTION
					WHEN object_exists THEN NULL;
					WHEN column_list_indexed THEN NULL;
					WHEN duplicate_keys_found THEN
						RAISE_APPLICATION_ERROR(-20001, 'Cannot CREATE UNIQUE INDEX. G_ROUTE_OPERATION_STEPS table has multiple records. This cannot be corrected by the script and need user intervention to manually correct.');
				END;
			END;
			
			-- ----------------------------------------------------------------------
			-- This EXECUTE MUST be here to prevent this batch from running again
			-- ----------------------------------------------------------------------
			update_end_step(filename);
			commit;
		END;
	END If;
END;
/

Exit;