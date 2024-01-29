/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Riley
       date: 09/06/2022
   versions: 10.0.0.17
      issue: TWJ-8446
       desc: Ability to query by Operation Codes in SFE Shop Floor query builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @maxIndex int
select @filename = 'm220906a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'SFE_WO_OP_GROUP' AND DISPLAY_KEY = 'DEPARTMENT';
	IF @cnt < 1
	  BEGIN
		  SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
		  INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
		  VALUES (@maxIndex + 1, 'DEPARTMENT', 'SFE_WO_OP_GROUP', 'text', 'G_WORK_ORDER_OPERATION_STEPS.DEPT_CODE', 'T');
		  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME )
		  VALUES ('SFE_WO', @maxIndex + 1, 330, 'SFE_WO_OP_GROUP', 'text', NULL, NULL);
	  END;
	  
	SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'SFE_WO_OP_GROUP' AND DISPLAY_KEY = 'OPERATION_CODE';
	IF @cnt < 1
	  BEGIN
	    SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
		INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
		VALUES (@maxIndex + 1, 'OPERATION_CODE', 'SFE_WO_OP_GROUP', 'text', 'G_WORK_ORDER_OPERATION_STEPS.OPERATION_CODE', 'T');
		INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME )
		VALUES ('SFE_WO', @maxIndex + 1, 331, 'SFE_WO_OP_GROUP', 'textfindmru', 'operationMRU', 'OperationFind');
	  END;
	  
	SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'SFE_WO_OP_GROUP' AND DISPLAY_KEY = 'OPERATION_METHOD';
	IF @cnt < 1
	  BEGIN
	    SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
        VALUES (@maxIndex + 1, 'OPERATION_METHOD', 'SFE_WO_OP_GROUP', 'sfeOperationMethod', 'G_WORK_ORDER_OPERATION_STEPS.LAUNCH_EXTERNAL_TYPE', 'T');	
	    INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME )
        VALUES ('SFE_WO', @maxIndex + 1, 332, 'SFE_WO_OP_GROUP', 'sfeOperationMethod', NULL, NULL);
	  END;
	   
	if Not exists (select * from Q_CHOICE where OP_ID = 455)   
	  INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY ) VALUES (455, 1, 'N', 'Normal Manufacturing'),(455, 2, 'I', 'In-Process Inspection'),(455, 3, 'S', 'Simple Test/Inspection'),(455, 4, 'P','Parent Operation');

	if Not exists (select * from Q_OP_GROUP where NAME = 'sfeOperationMethod')  
	  INSERT INTO Q_OP_GROUP (NAME, QUERY  ) VALUES ('sfeOperationMethod', null);
	  
	if Not exists (select * from Q_OPERATION where ID = 455)
	  INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED ) VALUES (455, 'TEXT_CONTAINED_IN_LIST', 'sfeOperationMethod', 'col in (snip)', 'choicemulti', 'T');

	SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'SFE_WO_OP_GROUP' AND DISPLAY_KEY = 'OPERATOR_ASSIGNED';
	IF @cnt < 1
	  BEGIN
	    SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
        VALUES (@maxIndex + 1, 'OPERATOR_ASSIGNED', 'SFE_WO_OP_GROUP', 'text', 'G_WORK_ORDER_OPERATION_STEPS.OPERATOR', 'F');	
	    INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME )
        VALUES ('SFE_WO', @maxIndex + 1, 333, 'SFE_WO_OP_GROUP', 'textfind', NULL, 'loginIdFindForm');
	  END;
	  
	SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'SFE_WO_OP_GROUP' AND DISPLAY_KEY = 'STEP_ORDER';
	IF @cnt < 1
	  BEGIN
	    SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
	    INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
        VALUES (@maxIndex + 1, 'STEP_ORDER', 'SFE_WO_OP_GROUP', 'number', 'G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER', 'F');
	    INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME )
        VALUES ('SFE_WO', @maxIndex + 1, 334, 'SFE_WO_OP_GROUP', 'number', NULL, NULL);
	  END;
	  
	SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'SFE_WO_OP_GROUP' AND DISPLAY_KEY = 'STEP_ORDER_SUB';
	IF @cnt < 1
	  BEGIN
	    SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
	    INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
        VALUES (@maxIndex + 1, 'STEP_ORDER_SUB', 'SFE_WO_OP_GROUP', 'number', 'G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB', 'F');
	    INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME )
        VALUES ('SFE_WO', @maxIndex + 1, 335, 'SFE_WO_OP_GROUP', 'number', NULL, NULL);
	  END;
	  
    SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE GROUPING_KEY = 'SFE_WO_OP_GROUP' AND DISPLAY_KEY = 'WORK_CENTER';
	IF @cnt < 1
	  BEGIN
	    SELECT @maxIndex = MAX(ID) FROM Q_FIELD WHERE id < 100000;
	    INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
        VALUES (@maxIndex + 1, 'WORK_CENTER', 'SFE_WO_OP_GROUP', 'text', 'G_WORK_ORDER_OPERATION_STEPS.WORK_CENTER', 'T');
	    INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME )
        VALUES ('SFE_WO', @maxIndex + 1, 336, 'SFE_WO_OP_GROUP', 'textfind', NULL, 'workCenterFindForm');
	  END;
	
    if Not exists (select * from Q_JOIN where JOIN_TABLE = 'G_WORK_ORDER_OPERATION_STEPS' AND Q_TYPE = 'SFE_WO')
	  INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_TEXT, JOIN_LEVEL)
	  VALUES ('G_WORK_ORDER_OPERATION_STEPS', 'SFE_WO', 'JOIN G_WORK_ORDER_OPERATION_STEPS ON G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER = G_WORK_ORDERS.WORK_ORDER AND G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT = G_WORK_ORDERS.BUSINESS_UNIT', 1);
	  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
