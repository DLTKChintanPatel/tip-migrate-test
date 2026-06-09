/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
    mods by: rks
       date: 06/08/2026
   versions: 10.21
      issue: 2303907
       desc: TCM (Inventory Master / View Transaction / View Allocation) and SFE Shop Floor
             Conditional Formatting date fields previously only offered "Days Remaining" as an
             operator. Add the full standard date operator set (Is On, Is Before, Is After,
             Is Between, In Past Days, In Next Days, Before x to y days, After x to y days,
             Before x to after y days, Which Is Blank, Which Is Not Blank) to the 'tcmDate' op
             group so date fields get the same selection as the query builder. Days Remaining
             is preserved. CONDITIONAL_OPERATION has composite PK (ID, OP_GROUP_NAME), so the
             same operator IDs can coexist in 'tcmDate' and the existing 'date' op group.
             Also re-applies m190625a base data as a safety net for systems where its rows
             did not persist (per Monte Irish observation on customer DB).
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm260608a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.21';
if @res = 1
Begin
  PRINT 'skipped ' + @filename
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	-- Safety net: m190625a base data (op group + Days Remaining operator)
	-- ----------------------------------------------------------------------
	if Not exists (select 1 from CONDITIONAL_OP_GROUP where NAME = 'tcmDate')
		INSERT INTO CONDITIONAL_OP_GROUP (NAME) VALUES ('tcmDate');

	if Not exists (select 1 from CONDITIONAL_OPERATION where ID = 'DAYREMAIN' AND OP_GROUP_NAME = 'tcmDate')
		INSERT INTO CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		VALUES ('DAYREMAIN', 'tcmDate', 'DAYS_REMAINING', 'number', 'T');

	-- ----------------------------------------------------------------------
	-- Add full date operator set to 'tcmDate' op group
	-- ----------------------------------------------------------------------
	if Not exists (select 1 from CONDITIONAL_OPERATION where ID = 'DATEON' and OP_GROUP_NAME = 'tcmDate')
		insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('DATEON', 'tcmDate', 'DATE_IS_ON', 'date', 'T');

	if Not exists (select 1 from CONDITIONAL_OPERATION where ID = 'DATEBEFORE' and OP_GROUP_NAME = 'tcmDate')
		insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('DATEBEFORE', 'tcmDate', 'DATE_IS_BEFORE', 'date', 'T');

	if Not exists (select 1 from CONDITIONAL_OPERATION where ID = 'DATEAFTER' and OP_GROUP_NAME = 'tcmDate')
		insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('DATEAFTER', 'tcmDate', 'DATE_IS_AFTER', 'date', 'T');

	if Not exists (select 1 from CONDITIONAL_OPERATION where ID = 'DATEBETWEEN' and OP_GROUP_NAME = 'tcmDate')
		insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('DATEBETWEEN', 'tcmDate', 'DATE_IS_BETWEEN', 'doubledate', 'T');

	if Not exists (select 1 from CONDITIONAL_OPERATION where ID = 'DATEINLAST' and OP_GROUP_NAME = 'tcmDate')
		insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('DATEINLAST', 'tcmDate', 'DATE_IN_LAST', 'number', 'T');

	if Not exists (select 1 from CONDITIONAL_OPERATION where ID = 'DATEINNEXT' and OP_GROUP_NAME = 'tcmDate')
		insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('DATEINNEXT', 'tcmDate', 'DATE_IN_NEXT', 'number', 'T');

	if Not exists (select 1 from CONDITIONAL_OPERATION where ID = 'DATEBEFORERANGE' and OP_GROUP_NAME = 'tcmDate')
		insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('DATEBEFORERANGE', 'tcmDate', 'DATE_BEFORE_RANGE', 'doublenumber', 'T');

	if Not exists (select 1 from CONDITIONAL_OPERATION where ID = 'DATEAFTERRANGE' and OP_GROUP_NAME = 'tcmDate')
		insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('DATEAFTERRANGE', 'tcmDate', 'DATE_AFTER_RANGE', 'doublenumber', 'T');

	if Not exists (select 1 from CONDITIONAL_OPERATION where ID = 'DATEAROUNDRANGE' and OP_GROUP_NAME = 'tcmDate')
		insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('DATEAROUNDRANGE', 'tcmDate', 'DATE_AROUND_RANGE', 'doublenumber', 'T');

	if Not exists (select 1 from CONDITIONAL_OPERATION where ID = 'ISBLANK2' and OP_GROUP_NAME = 'tcmDate')
		insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('ISBLANK2', 'tcmDate', 'WHICH_IS_BLANK', 'text', 'F');

	if Not exists (select 1 from CONDITIONAL_OPERATION where ID = 'ISNOTBLANK' and OP_GROUP_NAME = 'tcmDate')
		insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('ISNOTBLANK', 'tcmDate', 'WHICH_IS_NOT_BLANK', 'text', 'F');

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	execute update_end_step @p_update_filename = @filename;
end
go
