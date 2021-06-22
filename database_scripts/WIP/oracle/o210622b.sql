/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 06/22/2021
    versions: 10.0.0.16
      issue: TWJ-2268
       desc: Adding new query builder field for GT Asset Transaction and update q_order of the query fields
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210622b';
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

	  BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(1175, 'PO_LINE_NUMBER', 'SUPPLIER_CHECK_GROUP', 'number', 'SHAND_GTAT_PO_LINE_NUMBER', 'F');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	
	  BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('GT_AT', 1175, 31);
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(1176, 'PO_NUMBER', 'SUPPLIER_CHECK_GROUP', 'text', 'SHAND_GTAT_PO_NUMBER', 'T');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	
	  BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, MODAL_NAME) VALUES('GT_AT', 1176, 32, 'poNumberFindForm');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(1177, 'PO_RELEASE_NUMBER', 'SUPPLIER_CHECK_GROUP', 'number', 'SHAND_GTAT_PO_RELEASE_NUM', 'F');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	
	  BEGIN
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('GT_AT', 1177, 33);
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  UPDATE Q_TYPE_FIELDS SET Q_ORDER = 34 WHERE Q_FIELD_ID = 643 AND Q_TYPE = 'GT_AT';
	  UPDATE Q_TYPE_FIELDS SET Q_ORDER = 35 WHERE Q_FIELD_ID = 644 AND Q_TYPE = 'GT_AT';
	  UPDATE Q_TYPE_FIELDS SET Q_ORDER = 36 WHERE Q_FIELD_ID = 645 AND Q_TYPE = 'GT_AT';
	  UPDATE Q_TYPE_FIELDS SET Q_ORDER = 37 WHERE Q_FIELD_ID = 646 AND Q_TYPE = 'GT_AT';
	  UPDATE Q_TYPE_FIELDS SET Q_ORDER = 38 WHERE Q_FIELD_ID = 647 AND Q_TYPE = 'GT_AT';
	  UPDATE Q_TYPE_FIELDS SET Q_ORDER = 39 WHERE Q_FIELD_ID = 648 AND Q_TYPE = 'GT_AT';
	  UPDATE Q_TYPE_FIELDS SET Q_ORDER = 40 WHERE Q_FIELD_ID = 649 AND Q_TYPE = 'GT_AT';
	  UPDATE Q_TYPE_FIELDS SET Q_ORDER = 41 WHERE Q_FIELD_ID = 100226 AND Q_TYPE = 'GT_AT';
	  UPDATE Q_TYPE_FIELDS SET Q_ORDER = 42 WHERE Q_FIELD_ID = 100118 AND Q_TYPE = 'GT_AT';
	  UPDATE Q_TYPE_FIELDS SET Q_ORDER = 43 WHERE Q_FIELD_ID = 100209 AND Q_TYPE = 'GT_AT';
	  
      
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