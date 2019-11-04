/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 05/22/2019
   versions: 7.10.9
      issue: 
       desc: Update Query Builder values
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190522b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
	delete from q_choice where op_id < 100000;

	insert into q_choice (op_id, q_order, q_value, display_key) values ('152', 1, 'A', 'MRP_A');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('152', 2, 'D', 'MRP_D');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('152', 3, 'U', 'MRP_U');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('172', 1, 'NEW', 'NEW');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('172', 2, 'WCA', 'WCA');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('172', 3, 'WA', 'WA');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('172', 4, 'WFL', 'WFL');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('172', 5, 'WCL', 'WCL');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('172', 6, 'CLS', 'CLS');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('182', 1, 'NEW', 'NEW');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('182', 2, 'SPR', 'SPR');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('182', 3, 'WPD', 'WPD');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('182', 4, 'WCA', 'WCA');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('182', 5, 'WD', 'WD');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('182', 6, 'WA', 'WA');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('182', 7, 'WCL', 'WCL');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('182', 8, 'CLS', 'CLS');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('182', 9, 'VD', 'VD');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('202', 1, 'REL', 'REL');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('202', 2, 'WIP', 'WIP');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('202', 3, 'CLS', 'CLS');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('232', 1, 'P', 'PRIMARY');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('232', 2, 'S', 'STANDARD');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('232', 3, 'R', 'REWORK');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('232', 4, 'O', 'OTHER');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('234', 1, 'T', 'TRUE');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('234', 2, 'F', 'FALSE');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('238', 1, 'I', 'IN');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('238', 2, 'O', 'OUT');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('238', 3, 'R', 'REL');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('240', 1, 'P', 'PRODUCTION');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('240', 2, 'R', 'RECEIVING');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('240', 3, 'C', 'COMPLAINT');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('241', 1, 'T', 'TRUE');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('241', 2, 'F', 'FALSE');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('244', 1, 'W', 'WAITING');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('244', 2, 'S', 'STARTED');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('244', 3, 'C', 'COMPLETED');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('248', 1, 'PASS', 'PASS');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('248', 2, 'FAIL', 'FAIL');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('248', 3, 'N/A', 'N_A');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('249', 1, 'CA', 'CACA');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('249', 2, 'PA', 'PAPA');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('249', 3, 'CP', 'CAPA');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('253', 1, 'P', 'SUB_TIER_PRIMARY');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('253', 2, 'B', 'SUB_TIER_BOTH');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('255',  1, '0', 'NUMERAL_ZERO');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('255',  2, '1', 'NUMERAL_ONE');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('255',  3, '2', 'NUMERAL_TWO');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('255',  4, '3', 'NUMERAL_THREE');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('255',  5, '4', 'NUMERAL_FOUR');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('255',  6, '5', 'NUMERAL_FIVE');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('255',  7, '6', 'NUMERAL_SIX');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('255',  8, '7', 'NUMERAL_SEVEN');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('255',  9, '8', 'NUMERAL_EIGHT');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('255', 10, '9', 'NUMERAL_NINE');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('257',  1, 'F', 'IITYPE_F');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('257',  2, 'L', 'IITYPE_L');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('257',  3, 'P', 'IITYPE_P');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('257',  4, 'E', 'IITYPE_E');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('257',  5, 'S', 'IITYPE_S');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('257',  6, 'O', 'IITYPE_O');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('258',  1, 'M', 'MANUFACTURING');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('258',  2, 'E', 'ENGINEERING');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('258',  3, 'P', 'PHANTOM');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('258',  4, 'R', 'REPAIR');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('259',  1, 'C', 'COMMON_CRITERIA');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('259',  2, 'S', 'SPECIFIC_CRITERIA');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('260',  1, 'ACC', 'ACCEPTED');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('260',  2, 'REJ', 'REJECTED');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('260',  3, 'N/A', 'N_A');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('262',  1, 'WE', 'IMPORT_UPDATE_RECS');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('262',  2, 'WA', 'WAITING_APPROVAL');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('262',  3, 'WR', 'WAITING_RELEASE');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('262',  4, 'REL', 'RELEASED');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('262',  5, 'OBS', 'OBSOLETE');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('262',  6, 'VD', 'VOID');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('263',  1, 'SYSTEMIC', 'SYSTEMIC');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('263',  2, 'PRODUCT', 'PRODUCT');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('264',  1, 'NEW', 'NEW_ADD_DETAIL');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('264',  2, 'WC', 'WAIT_COMPLAIN');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('264',  3, 'WE', 'WE');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('264',  4, 'WCA', 'WCA');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('264',  5, 'WA', 'WAITING_APPROVAL');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('264',  6, 'WCL', 'WCL');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('264',  7, 'CLS', 'CLOSED_CLS');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('264',  8, 'VD', 'VOID');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('266',  1, 'L', 'STANDARD_LOT');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('266',  2, 'F', 'FIRST_ARTICLE');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('266',  3, 'R', 'REWORK');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('266',  4, 'E', 'ENGINEERING');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('266',  5, 'S', 'SKIPLOT');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('266',  6, 'D', 'DELTA');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('267', 1, 'P', 'PASS');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('267', 2, 'F', 'FAIL');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('280', 1, 'H', 'HOUR');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('280', 2, 'D', 'DAY');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('280', 3, 'W', 'WEEK');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('280', 4, 'M', 'MONTH');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('280', 5, 'Y', 'YEAR');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('287', 1, 'E', 'EMP_CHECK_OUT_IN_TRANSACTIONS');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('287', 2, 'C', 'CUSTOMER_CHECK_OUT_IN_TRANSACTIONS');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('287', 3, 'S', 'SUPPLIER_CHECK_OUT_IN_TRANSACTIONS');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('287', 4, 'T', 'TRANSFER_TRANS');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('289', 1, 'I', 'IN');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('289', 2, 'O', 'OUT');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('291', 1, 'I', 'INTERNAL');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('291', 2, 'E', 'EXTERNAL');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('298', 1, 'AM', 'AM_MODULE');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('298', 2, 'CA', 'CA_MODULE');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('298', 3, 'GT', 'GT_MODULE');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('298', 4, 'IP', 'IP_MODULE');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('298', 5, 'NC', 'NC_MODULE');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('298', 6, 'RI', 'RI_MODULE');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('298', 7, 'SN', 'SN_MODULE');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('298', 8, 'TM', 'TM_MODULE');

	insert into q_choice (op_id, q_order, q_value, display_key) values ('298', 1, 'A', 'ACTIVE');
	insert into q_choice (op_id, q_order, q_value, display_key) values ('298', 2, 'I', 'INACTIVE');
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
