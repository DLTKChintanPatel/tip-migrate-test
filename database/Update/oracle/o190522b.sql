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

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190522b';
  res := update_begin_step(filename, '7.10.9');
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
		Execute Immediate
		'delete from q_choice where op_id < 100000';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''152'', 1, ''A'', ''MRP_A'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''152'', 2, ''D'', ''MRP_D'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''152'', 3, ''U'', ''MRP_U'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''172'', 1, ''NEW'', ''NEW'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''172'', 2, ''WCA'', ''WCA'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''172'', 3, ''WA'', ''WA'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''172'', 4, ''WFL'', ''WFL'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''172'', 5, ''WCL'', ''WCL'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''172'', 6, ''CLS'', ''CLS'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''182'', 1, ''NEW'', ''NEW'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''182'', 2, ''SPR'', ''SPR'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''182'', 3, ''WPD'', ''WPD'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''182'', 4, ''WCA'', ''WCA'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''182'', 5, ''WD'', ''WD'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''182'', 6, ''WA'', ''WA'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''182'', 7, ''WCL'', ''WCL'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''182'', 8, ''CLS'', ''CLS'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''182'', 9, ''VD'', ''VD'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''202'', 1, ''REL'', ''REL'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''202'', 2, ''WIP'', ''WIP'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''202'', 3, ''CLS'', ''CLS'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''232'', 1, ''P'', ''PRIMARY'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''232'', 2, ''S'', ''STANDARD'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''232'', 3, ''R'', ''REWORK'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''232'', 4, ''O'', ''OTHER'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''234'', 1, ''T'', ''TRUE'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''234'', 2, ''F'', ''FALSE'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''238'', 1, ''I'', ''IN'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''238'', 2, ''O'', ''OUT'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''238'', 3, ''R'', ''REL'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''240'', 1, ''P'', ''PRODUCTION'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''240'', 2, ''R'', ''RECEIVING'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''240'', 3, ''C'', ''COMPLAINT'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''241'', 1, ''T'', ''TRUE'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''241'', 2, ''F'', ''FALSE'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''244'', 1, ''W'', ''WAITING'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''244'', 2, ''S'', ''STARTED'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''244'', 3, ''C'', ''COMPLETED'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''248'', 1, ''PASS'', ''PASS'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''248'', 2, ''FAIL'', ''FAIL'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''248'', 3, ''N/A'', ''N_A'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''249'', 1, ''CA'', ''CACA'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''249'', 2, ''PA'', ''PAPA'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''249'', 3, ''CP'', ''CAPA'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''253'', 1, ''P'', ''SUB_TIER_PRIMARY'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''253'', 2, ''B'', ''SUB_TIER_BOTH'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''255'',  1, ''0'', ''NUMERAL_ZERO'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''255'',  2, ''1'', ''NUMERAL_ONE'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''255'',  3, ''2'', ''NUMERAL_TWO'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''255'',  4, ''3'', ''NUMERAL_THREE'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''255'',  5, ''4'', ''NUMERAL_FOUR'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''255'',  6, ''5'', ''NUMERAL_FIVE'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''255'',  7, ''6'', ''NUMERAL_SIX'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''255'',  8, ''7'', ''NUMERAL_SEVEN'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''255'',  9, ''8'', ''NUMERAL_EIGHT'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''255'', 10, ''9'', ''NUMERAL_NINE'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''257'',  1, ''F'', ''IITYPE_F'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''257'',  2, ''L'', ''IITYPE_L'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''257'',  3, ''P'', ''IITYPE_P'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''257'',  4, ''E'', ''IITYPE_E'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''257'',  5, ''S'', ''IITYPE_S'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''257'',  6, ''O'', ''IITYPE_O'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''258'',  1, ''M'', ''MANUFACTURING'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''258'',  2, ''E'', ''ENGINEERING'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''258'',  3, ''P'', ''PHANTOM'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''258'',  4, ''R'', ''REPAIR'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''259'',  1, ''C'', ''COMMON_CRITERIA'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''259'',  2, ''S'', ''SPECIFIC_CRITERIA'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''260'',  1, ''ACC'', ''ACCEPTED'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''260'',  2, ''REJ'', ''REJECTED'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''260'',  3, ''N/A'', ''N_A'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''262'',  1, ''WE'', ''IMPORT_UPDATE_RECS'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''262'',  2, ''WA'', ''WAITING_APPROVAL'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''262'',  3, ''WR'', ''WAITING_RELEASE'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''262'',  4, ''REL'', ''RELEASED'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''262'',  5, ''OBS'', ''OBSOLETE'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''262'',  6, ''VD'', ''VOID'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''263'',  1, ''SYSTEMIC'', ''SYSTEMIC'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''263'',  2, ''PRODUCT'', ''PRODUCT'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''264'',  1, ''NEW'', ''NEW_ADD_DETAIL'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''264'',  2, ''WC'', ''WAIT_COMPLAIN'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''264'',  3, ''WE'', ''WE'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''264'',  4, ''WCA'', ''WCA'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''264'',  5, ''WA'', ''WAITING_APPROVAL'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''264'',  6, ''WCL'', ''WCL'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''264'',  7, ''CLS'', ''CLOSED_CLS'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''264'',  8, ''VD'', ''VOID'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''266'',  1, ''L'', ''STANDARD_LOT'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''266'',  2, ''F'', ''FIRST_ARTICLE'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''266'',  3, ''R'', ''REWORK'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''266'',  4, ''E'', ''ENGINEERING'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''266'',  5, ''S'', ''SKIPLOT'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''266'',  6, ''D'', ''DELTA'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''267'', 1, ''P'', ''PASS'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''267'', 2, ''F'', ''FAIL'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''280'', 1, ''H'', ''HOUR'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''280'', 2, ''D'', ''DAY'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''280'', 3, ''W'', ''WEEK'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''280'', 4, ''M'', ''MONTH'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''280'', 5, ''Y'', ''YEAR'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''287'', 1, ''E'', ''EMP_CHECK_OUT_IN_TRANSACTIONS'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''287'', 2, ''C'', ''CUSTOMER_CHECK_OUT_IN_TRANSACTIONS'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''287'', 3, ''S'', ''SUPPLIER_CHECK_OUT_IN_TRANSACTIONS'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''287'', 4, ''T'', ''TRANSFER_TRANS'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''289'', 1, ''I'', ''IN'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''289'', 2, ''O'', ''OUT'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''291'', 1, ''I'', ''INTERNAL'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''291'', 2, ''E'', ''EXTERNAL'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''298'', 1, ''AM'', ''AM_MODULE'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''298'', 2, ''CA'', ''CA_MODULE'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''298'', 3, ''GT'', ''GT_MODULE'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''298'', 4, ''IP'', ''IP_MODULE'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''298'', 5, ''NC'', ''NC_MODULE'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''298'', 6, ''RI'', ''RI_MODULE'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''298'', 7, ''SN'', ''SN_MODULE'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''298'', 8, ''TM'', ''TM_MODULE'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''298'', 1, ''A'', ''ACTIVE'')';

		Execute Immediate
		'insert into q_choice (op_id, q_order, q_value, display_key) values (''298'', 2, ''I'', ''INACTIVE'')';
		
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