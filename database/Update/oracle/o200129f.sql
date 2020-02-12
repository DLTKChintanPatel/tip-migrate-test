/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K.
       date: 01/29/2020
      issue: 39276, 39278, 39280
       desc: add find forms to fields for AM, CA, and NC
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200129f';
  res := update_begin_step(filename, '10.0.0.10');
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

	-- Assigned To
	execute immediate 'UPDATE Q_TYPE_FIELDS
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''loginIdFindForm''
	WHERE Q_FIELD_ID IN (33, 49, 119, 144, 342, 393)';

	execute immediate 'UPDATE Q_TYPE_QUICKFIELD
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''loginIdFindForm''
	WHERE Q_FIELD_ID IN (33, 49, 393)';

	-- Audited By
	execute immediate 'UPDATE Q_TYPE_FIELDS
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''loginIdFindForm''
	WHERE Q_FIELD_ID = 31';

	execute immediate 'UPDATE Q_TYPE_QUICKFIELD
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''loginIdFindForm''
	WHERE Q_FIELD_ID = 31';

	-- Author
	execute immediate 'UPDATE Q_TYPE_FIELDS
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''loginIdFindForm''
	WHERE Q_FIELD_ID IN (51, 131, 394, 437)';

	execute immediate 'UPDATE Q_TYPE_QUICKFIELD
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''loginIdFindForm''
	WHERE Q_FIELD_ID = 394';

	-- Contract
	execute immediate 'UPDATE Q_TYPE_FIELDS
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''contractFindForm''
	WHERE Q_FIELD_ID IN (55, 134, 171, 343, 398, 463, 634, 711)';

	execute immediate 'UPDATE Q_TYPE_QUICKFIELD
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''contractFindForm''
	WHERE Q_FIELD_ID = 398';

	execute immediate 'UPDATE Q_FIELD
	SET FORCE_UPPER = ''T''
	WHERE ID IN (55, 134, 171, 343, 398, 463, 634, 711)';

	-- PO Number
	execute immediate 'UPDATE Q_TYPE_FIELDS
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''poNumberFindForm''
	WHERE Q_FIELD_ID IN (71, 92, 122, 415, 553, 750, 770, 791)';

	execute immediate 'UPDATE Q_TYPE_QUICKFIELD
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''poNumberFindForm''
	WHERE Q_FIELD_ID IN (71, 92, 122, 415, 750, 791)';

	execute immediate 'UPDATE Q_FIELD
	SET FORCE_UPPER = ''T''
	WHERE ID IN (71, 92, 122, 415, 553, 750, 770, 791)';

	-- Part Number
	execute immediate 'UPDATE Q_TYPE_FIELDS
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''partNumberFindForm''
	WHERE Q_FIELD_ID IN (46, 67, 98, 116, 166, 192, 433, 475, 524, 758, 777, 822, 845)';

	execute immediate 'UPDATE Q_TYPE_QUICKFIELD
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''partNumberFindForm''
	WHERE Q_FIELD_ID IN (46, 98, 116, 433, 475, 524, 758, 777, 822, 845)';

	execute immediate 'UPDATE Q_FIELD
	SET FORCE_UPPER = ''T''
	WHERE ID = 845';

	-- Product Group
	execute immediate 'UPDATE Q_TYPE_FIELDS
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''productGroupFindForm''
	WHERE Q_FIELD_ID IN (66, 184, 225, 383, 417, 493, 527)';

	execute immediate 'UPDATE Q_FIELD
	SET FORCE_UPPER = ''T''
	WHERE ID IN (66, 184, 225, 383, 417, 493, 527)';

	-- Program Code
	execute immediate 'UPDATE Q_TYPE_FIELDS
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''programFindForm''
	WHERE Q_FIELD_ID IN (38, 75, 138, 418, 495, 629, 851)';

	execute immediate 'UPDATE Q_TYPE_QUICKFIELD
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''programFindForm''
	WHERE Q_FIELD_ID = 418';

	execute immediate 'UPDATE Q_FIELD
	SET FORCE_UPPER = ''T''
	WHERE ID IN (38, 75, 138, 418, 495, 629, 851)';

	-- Project
	execute immediate 'UPDATE Q_TYPE_FIELDS
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''projectFindForm''
	WHERE Q_FIELD_ID IN (28, 76, 135, 170, 351, 419, 477, 639, 710, 818)';

	execute immediate 'UPDATE Q_TYPE_QUICKFIELD
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''projectFindForm''
	WHERE Q_FIELD_ID IN (28, 76, 135, 351, 419)';

	execute immediate 'UPDATE Q_FIELD
	SET FORCE_UPPER = ''T''
	WHERE ID IN (28, 76, 135, 170, 351, 419, 477, 639, 710, 818)';

	-- Responsible for Approval
	execute immediate 'UPDATE Q_TYPE_FIELDS
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''approvalFindForm''
	WHERE Q_FIELD_ID IN (77, 229, 422)';

	execute immediate 'UPDATE Q_TYPE_QUICKFIELD
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''approvalFindForm''
	WHERE Q_FIELD_ID = 422';

	-- Site Code
	execute immediate 'UPDATE Q_TYPE_FIELDS
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''siteCodeFindForm''
	WHERE Q_FIELD_ID IN (18, 40, 80, 106, 128, 434, 585, 755, 773, 794)';

	execute immediate 'UPDATE Q_TYPE_QUICKFIELD
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''siteCodeFindForm''
	WHERE Q_FIELD_ID = 434';

	execute immediate 'UPDATE Q_FIELD
	SET FORCE_UPPER = ''T''
	WHERE ID IN (18, 40, 80, 106, 128, 434, 585, 755, 773, 794)';

	-- Supplier
	execute immediate 'UPDATE Q_TYPE_FIELDS
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''supplierFindForm''
	WHERE Q_FIELD_ID IN (27, 84, 97, 127, 435, 584, 643, 669, 730, 749, 772, 793, 805)';

	execute immediate 'UPDATE Q_TYPE_QUICKFIELD
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''supplierFindForm''
	WHERE Q_FIELD_ID IN (27, 84, 97, 127, 435, 643, 749, 772)';

	execute immediate 'UPDATE Q_FIELD
	SET FORCE_UPPER = ''T''
	WHERE ID IN (27, 84, 97, 127, 435, 584, 643, 669, 730, 749, 772, 793, 805)';

	-- Task Assigned To
	execute immediate 'UPDATE Q_TYPE_FIELDS
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''loginIdFindForm''
	WHERE Q_FIELD_ID IN (840, 841)';

	-- To be Audited
	execute immediate 'UPDATE Q_TYPE_FIELDS
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''loginIdFindForm''
	WHERE Q_FIELD_ID = 34';

	execute immediate 'UPDATE Q_TYPE_QUICKFIELD
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''loginIdFindForm''
	WHERE Q_FIELD_ID = 34';

	-- Work Order
	execute immediate 'UPDATE Q_TYPE_FIELDS
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''workOrderFindForm''
	WHERE Q_FIELD_ID IN (89, 121, 165, 193, 484, 537, 642, 699, 727, 789, 817)';

	execute immediate 'UPDATE Q_TYPE_QUICKFIELD
	SET Q_OP_GROUP_NAME = ''textfind'', MODAL_NAME = ''workOrderFindForm''
	WHERE Q_FIELD_ID IN (89, 121, 537, 789)';

	execute immediate 'UPDATE Q_FIELD
	SET FORCE_UPPER = ''T''
	WHERE ID IN (89, 121, 165, 193, 484, 537, 642, 699, 727, 789, 817)';

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/