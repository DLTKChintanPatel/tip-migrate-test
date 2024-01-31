/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 01/20/2022
   versions: 10.0.0.16
      issue: TWJ-7386
       desc: Add Date Revised and Revised By for all screens separately in NC query builder
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  currQFieldId NUMBER;
  currQbOrderId NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o220120c';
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
	  currQFieldId := 1327;
      currQbOrderId := 169;


        -- inserting Date Revised - New
        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'DATE_REVISED_NEW', 'NC_LINE_GROUP', 'date', 'NONCONFORM_HIST.DATE_MODIFIED', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('NC', currQFieldId, currQbOrderId, 'date', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        -- inserting Date Revised - WPD
        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'DATE_REVISED_WPD', 'NC_LINE_GROUP', 'date', 'NCLINE_HIST.NDATE', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('NC', currQFieldId, currQbOrderId, 'date', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        -- inserting Date Revised - WD
        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'DATE_REVISED_WD', 'NC_LINE_GROUP', 'date', 'NCLINE_D_HIST.NDATE', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('NC', currQFieldId, currQbOrderId, 'date', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        -- inserting Date Revised - WCA
        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'DATE_REVISED_WCA', 'NC_LINE_GROUP', 'date', 'NCLINE_C_HIST.NDATE', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('NC', currQFieldId, currQbOrderId, 'date', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        -- inserting Date Revised - WCL
        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'DATE_REVISED_WCL', 'NC_LINE_GROUP', 'date', 'NCLINE_CLS_HIST.NDATE', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('NC', currQFieldId, currQbOrderId, 'date', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        -- inserting Date Revised - Task Plan
        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'DATE_REVISED_TASK_PLAN', 'NC_LINE_GROUP', 'date', 'NC_TASK_PLAN_HIST.DATE_MODIFIED', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('NC', currQFieldId, currQbOrderId, 'date', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        -- inserting Revised By - New
        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'REVISED_BY_NEW', 'NC_LINE_GROUP', 'text', 'NONCONFORM_HIST.WHO_MODIFIED', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('NC', currQFieldId, currQbOrderId, 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        -- inserting Revised By - WPD
        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'REVISED_BY_WPD', 'NC_LINE_GROUP', 'text', 'NCLINE_HIST.LOGINID', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('NC', currQFieldId, currQbOrderId, 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        -- inserting Revised By - WD
        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'REVISED_BY_WD', 'NC_LINE_GROUP', 'text', 'NCLINE_D_HIST.LOGINID', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('NC', currQFieldId, currQbOrderId, 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        -- inserting Revised By - WCA
        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'REVISED_BY_WCA', 'NC_LINE_GROUP', 'text', 'NCLINE_C_HIST.LOGINID', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('NC', currQFieldId, currQbOrderId, 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        -- inserting Revised By - WCL
        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'REVISED_BY_WCL', 'NC_LINE_GROUP', 'text', 'NCLINE_CLS_HIST.LOGINID', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('NC', currQFieldId, currQbOrderId, 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        -- inserting Revised By - Task Plan
        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(currQFieldId, 'REVISED_BY_TASK_PLAN', 'NC_LINE_GROUP', 'text', 'NC_TASK_PLAN_HIST.WHO_MODIFIED', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('NC', currQFieldId, currQbOrderId, 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 

        currQFieldId := currQFieldId + 1;
        currQbOrderId := currQbOrderId + 1;


        -- insert q_join for nonconform_hist
        BEGIN
            INSERT INTO Q_JOIN
            (JOIN_TABLE, Q_TYPE, JOIN_TEXT, JOIN_LEVEL)
            VALUES('NONCONFORM_HIST', 'NC', 'LEFT JOIN NONCONFORM_HIST ON NONCONFORM_HIST.NCSN = NONCONFORM.NCSN AND NONCONFORM_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT', 1);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 


        -- insert q_join for NCLINE_HIST
        BEGIN
            INSERT INTO Q_JOIN
            (JOIN_TABLE, Q_TYPE, JOIN_TEXT, JOIN_LEVEL)
            VALUES('NCLINE_HIST', 'NC', 'LEFT JOIN NCLINE_HIST ON NCLINE_HIST.NCSN = NONCONFORM.NCSN AND NCLINE_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT', 1);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 


        -- insert q_join for NCLINE_D_HIST
        BEGIN
            INSERT INTO Q_JOIN
            (JOIN_TABLE, Q_TYPE, JOIN_TEXT, JOIN_LEVEL)
            VALUES('NCLINE_D_HIST', 'NC', 'LEFT JOIN NCLINE_D_HIST ON NCLINE_D_HIST.NCSN = NONCONFORM.NCSN AND NCLINE_D_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT', 1);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 


        -- insert q_join for NCLINE_C_HIST
        BEGIN
            INSERT INTO Q_JOIN
            (JOIN_TABLE, Q_TYPE, JOIN_TEXT, JOIN_LEVEL)
            VALUES('NCLINE_C_HIST', 'NC', 'LEFT JOIN NCLINE_C_HIST ON NCLINE_C_HIST.NCSN = NONCONFORM.NCSN AND NCLINE_C_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT', 1);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 


        -- insert q_join for NCLINE_CLS_HIST
        BEGIN
            INSERT INTO Q_JOIN
            (JOIN_TABLE, Q_TYPE, JOIN_TEXT, JOIN_LEVEL)
            VALUES('NCLINE_CLS_HIST', 'NC', 'LEFT JOIN NCLINE_CLS_HIST ON NCLINE_CLS_HIST.NCSN = NONCONFORM.NCSN AND NCLINE_CLS_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT', 1);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 


        -- insert q_join for NC_TASK_PLAN_HIST
        BEGIN
            INSERT INTO Q_JOIN
            (JOIN_TABLE, Q_TYPE, JOIN_TEXT, JOIN_LEVEL)
            VALUES('NC_TASK_PLAN_HIST', 'NC', 'LEFT JOIN NC_TASK_PLAN_HIST ON NC_TASK_PLAN_HIST.NCSN = NONCONFORM.NCSN AND NC_TASK_PLAN_HIST.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT', 1);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END; 

         -- delete previous entries
        delete from Q_TYPE_FIELDS where Q_TYPE = 'NC' AND Q_FIELD_ID in (243, 249);
        delete from Q_FIELD where ID in (243, 249);
		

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
