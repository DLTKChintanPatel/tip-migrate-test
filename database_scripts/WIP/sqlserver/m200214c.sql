/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Chintan
       date: 02/14/2020
   versions: WEB
      issue: 39658
       desc: Change findform in Assigned To and Task Assigned To
*/


	-- Assigned To
	UPDATE Q_TYPE_FIELDS
	SET Q_OP_GROUP_NAME = 'textfind', MODAL_NAME = 'approvalFindForm'
	WHERE Q_FIELD_ID IN (33, 49, 119, 144, 342, 393);

	UPDATE Q_TYPE_QUICKFIELD
	SET Q_OP_GROUP_NAME = 'textfind', MODAL_NAME = 'approvalFindForm'
	WHERE Q_FIELD_ID IN (33, 49, 393);
	
	-- Task Assigned To
	UPDATE Q_TYPE_FIELDS
	SET Q_OP_GROUP_NAME = 'textfind', MODAL_NAME = 'approvalFindForm'
	WHERE Q_FIELD_ID IN (840, 841);


	
