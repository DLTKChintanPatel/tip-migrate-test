/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/19/2021
   versions: 10.0.0.16
      issue: TWJ-5850
       desc: Add CM_NUMBER and CM_STATUS in Document Management and Mfg Plan query builder
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  currQFieldId NUMBER;
  currQbOrderId NUMBER;
  qOpId NUMBER;
BEGIN
  filename := 'o211019d';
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
	  currQFieldId := 1321;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'CM_NUMBER', 'DOC_GROUP', 'text', 'CM_RECORD.CMNUMBER', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('DM', currQFieldId, 45, 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 

        currQFieldId := currQFieldId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'CM_STATUS', 'DOC_GROUP', 'cmStatus', 'CM_RECORD.CM_STATUS', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('DM', currQFieldId, 46, 'CM_INFO_GROUP', 'cmStatus', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;      

        currQFieldId := currQFieldId + 1;
		
		BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'CM_NUMBER', 'MANUFACTURING_PLAN_INFO_FIELDS', 'text', 'CM_RECORD.CMNUMBER', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('MANUFAC_PLAN', currQFieldId, 16, 'MANUFACTURING_PLAN_INFO_FIELDS', 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 

        currQFieldId := currQFieldId + 1;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'CM_STATUS', 'MANUFACTURING_PLAN_INFO_FIELDS', 'cmStatus', 'CM_RECORD.CM_STATUS', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('MANUFAC_PLAN', currQFieldId, 17, 'MANUFACTURING_PLAN_INFO_FIELDS', 'cmStatus', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 


		BEGIN
            Insert into Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_TEXT, JOIN_LEVEL)
            values ('CM_RECORD', 'DM', 'LEFT JOIN CM_RECORD ON CM_RECORD.CM_RECORD_PK = DM_DOCUMENT.CM_RECORD_PK', 1);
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
Exit;
