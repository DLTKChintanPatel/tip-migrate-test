/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 07/14/2020
   versions: 10.0.0.14
   issue: TWJ-622
   desc: show options for Contains In List for MRP Status, Supplier Status, Part Number Status, Capability code and Survey Approval Class in query builder of SM
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200714b';
  res := update_begin_step(filename, '10.0.0.14');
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
		INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES('320', 'TEXT_CONTAINED_IN_LIST', 'mrp', 'col in (snip)', 'choicemulti', 'T');
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES('320', 1, 'A', 'MRP_A');
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES('320', 2, 'U', 'MRP_U');
		INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES('320', 3, 'D', 'MRP_D');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	
	  SELECT COUNT(1) INTO RES FROM  Q_FIELD where id = 7 and Q_OP_GROUP_NAME = 'smSupplierStatus';
		IF RES = 0 THEN
			UPDATE Q_FIELD SET  Q_OP_GROUP_NAME='smSupplierStatus' WHERE ID=7;
			BEGIN
				INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES('321', 'TEXT_CONTAINED_IN_LIST', 'smSupplierStatus', 'col in (snip)', 'choicemulti', 'T');
				INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES('322', 'WHICH_IS_BLANK', 'smSupplierStatus', '(col is null or col = '''')', 'text', 'F');
				INSERT INTO Q_OP_GROUP(NAME, QUERY)VALUES('smSupplierStatus', 'select supplier_status as "VAL" from SR_VALID_STATUS where business_unit in ( :buList ) and R_STATUS = ''A'' and APPLIES_TO_SUPPLIER = ''T'' order by supplier_status');
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN
					NULL;
			END;
		END IF;
		
	  SELECT COUNT(1) INTO RES FROM  Q_FIELD where id = 14 and Q_OP_GROUP_NAME = 'pnSupplierStatus';
		IF RES = 0 THEN
			UPDATE Q_FIELD SET  Q_OP_GROUP_NAME='pnSupplierStatus' WHERE ID=14;
			BEGIN
				INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES('323', 'TEXT_CONTAINED_IN_LIST', 'pnSupplierStatus', 'col in (snip)', 'choicemulti', 'T');
				INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES('324', 'WHICH_IS_BLANK', 'pnSupplierStatus', '(col is null or col = '''')', 'text', 'F');
				INSERT INTO Q_OP_GROUP(NAME, QUERY)VALUES('pnSupplierStatus', 'select supplier_status as "VAL" from SR_VALID_STATUS where business_unit in ( :buList ) and R_STATUS = ''A'' and APPLIES_TO_PART = ''T'' order by supplier_status');
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN
					NULL;
			END;
		END IF;
		
	  SELECT COUNT(1) INTO RES FROM  Q_FIELD where id = 20 and Q_OP_GROUP_NAME = 'capabilityCode';
		IF RES = 0 THEN
			UPDATE Q_FIELD SET  Q_OP_GROUP_NAME='capabilityCode' WHERE ID=20;
			BEGIN
				INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES('325', 'TEXT_CONTAINED_IN_LIST', 'capabilityCode', 'col in (snip)', 'choicemulti', 'T');
				INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES('326', 'WHICH_IS_BLANK', 'capabilityCode', '(col is null or col = '''')', 'text', 'F');
				INSERT INTO Q_OP_GROUP(NAME, QUERY)VALUES('capabilityCode', 'select STATUS_CODE as "VAL" from SR_P_CODE_STATUS where business_unit in ( :buList ) and R_STATUS = ''A'' order by STATUS_CODE');
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN
					NULL;
			END;
		END IF;
	  
	  SELECT COUNT(1) INTO RES FROM Q_FIELD where id = 321 and Q_OP_GROUP_NAME = 'supApvlCls';
		IF RES = 0 THEN
			UPDATE Q_FIELD SET  Q_OP_GROUP_NAME='supApvlCls' WHERE ID=321;
			BEGIN
				INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES('327', 'TEXT_CONTAINED_IN_LIST', 'supApvlCls', 'col in (snip)', 'choicemulti', 'T');
				INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES('328', 'WHICH_IS_BLANK', 'supApvlCls', '(col is null or col = '''')', 'text', 'F');
				INSERT INTO Q_OP_GROUP(NAME, QUERY)VALUES('supApvlCls', 'select APP_CLASS as "VAL" from G_APP_CLASS where business_unit in ( :buList ) and R_STATUS = ''A'' order by APP_CLASS');
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN
					NULL;
			END;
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
