/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Chintan
   date: 06/05/2020
   versions: 10.0.0.13
   issue: 40628 OR TQ-126
   desc: Add condition fields(nextEscDate, ncPriority, ncStatus) for NC and (nextEscDate, caPriority, caStatus) for CA module. 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200605a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.13';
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


		select @cnt = count(1) from CONDITIONAL_FIELD where id = 'ncNextEscDate' and MODULE_TYPE = 'NC';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('ncNextEscDate', 'NC', 'DATE_ESC_DUE', 1, 'nextEscDate' );
		End;
		
		select @cnt = count(1) from CONDITIONAL_FIELD where id = 'ncPriority' and MODULE_TYPE = 'NC';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('ncPriority', 'NC', 'PRIORITY', 2, 'numeric' );
		End;

		select @cnt = count(1) from CONDITIONAL_FIELD where id = 'ncStatus' and MODULE_TYPE = 'NC';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('ncStatus', 'NC', 'NC_STATUS', 3, 'ncStatus' );
		End;



		select @cnt = count(1) from CONDITIONAL_FIELD where id = 'caNextEscDate' and MODULE_TYPE = 'CA';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('caNextEscDate', 'CA', 'DATE_ESC_DUE', 1, 'nextEscDate' );
		End;

		select @cnt = count(1) from CONDITIONAL_FIELD where id = 'caNextEscDate' and MODULE_TYPE = 'CA';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('caPriority', 'CA', 'PRIORITY', 2, 'numeric' );
		End;

		select @cnt = count(1) from CONDITIONAL_FIELD where id = 'caNextEscDate' and MODULE_TYPE = 'CA';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES('caStatus', 'CA', 'CA_STATUS', 3, 'caStatus' );
		End;
		
		
		select @cnt = count(1) from CONDITIONAL_OP_GROUP where id = 'nextEscDate';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_OP_GROUP (NAME) VALUES ('nextEscDate');
		End;

		select @cnt = count(1) from CONDITIONAL_OP_GROUP where id = 'ncStatus';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_OP_GROUP (NAME,QUERY) VALUES ('ncStatus','select q_value as "VAL" from q_choice where OP_ID = 182');
		End;
		
		select @cnt = count(1) from CONDITIONAL_OP_GROUP where id = 'caStatus';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_OP_GROUP (NAME,QUERY) VALUES ('caStatus','select q_value as "VAL" from q_choice where OP_ID = 172');
		End;



		select @cnt = count(1) from CONDITIONAL_OPERATION where id = 'EQUALS2' and OP_GROUP_NAME = 'nextEscDate';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED) VALUES('EQUALS2', 'nextEscDate', 'EQUALS', 'date', 'T');
		End;
		select @cnt = count(1) from CONDITIONAL_OPERATION where id = 'NOTEQ2' and OP_GROUP_NAME = 'nextEscDate';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED) VALUES('NOTEQ2', 'nextEscDate', 'NUMERIC_NOT_EQUAL', 'date', 'T');
		End;
		select @cnt = count(1) from CONDITIONAL_OPERATION where id = 'GTEQ2' and OP_GROUP_NAME = 'nextEscDate';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED) VALUES('GTEQ2', 'nextEscDate', 'NUMERIC_GREATER_OR_EQUAL', 'date', 'T');
		End;
		select @cnt = count(1) from CONDITIONAL_OPERATION where id = 'LTEQ2' and OP_GROUP_NAME = 'nextEscDate';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED) VALUES('LTEQ2', 'nextEscDate', 'NUMERIC_LESS_OR_EQUAL', 'date', 'T');
		End;
		
		
		select @cnt = count(1) from CONDITIONAL_OPERATION where id = 'INLIST6' and OP_GROUP_NAME = 'ncStatus';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED) VALUES('INLIST6', 'ncStatus', 'TEXT_CONTAINED_IN_LIST', 'choicemulti', 'T');
		End;
		select @cnt = count(1) from CONDITIONAL_OPERATION where id = 'LTEQ2' and OP_GROUP_NAME = 'nextEscDate';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED) VALUES('LTEQ2', 'nextEscDate', 'NUMERIC_LESS_OR_EQUAL', 'date', 'T');
		End;
		select @cnt = count(1) from CONDITIONAL_OPERATION where id = 'ISBLANK' and OP_GROUP_NAME = 'ncStatus';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED) VALUES('ISBLANK', 'ncStatus', 'WHICH_IS_BLANK', 'text', 'T');
		End;
		
		select @cnt = count(1) from CONDITIONAL_OPERATION where id = 'INLIST7' and OP_GROUP_NAME = 'caStatus';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED) VALUES('INLIST7', 'caStatus', 'TEXT_CONTAINED_IN_LIST', 'choicemulti', 'T');
		End;
		select @cnt = count(1) from CONDITIONAL_OPERATION where id = 'ISBLANK1' and OP_GROUP_NAME = 'caStatus';
		if @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED) VALUES('ISBLANK1', 'caStatus', 'WHICH_IS_BLANK', 'text', 'T');
		End;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
