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
             Also re-applies o190625a base data as a safety net for systems where its rows
             did not persist (per Monte Irish observation on customer DB).
*/

set serveroutput on;

DECLARE
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o260608a';
  res := update_begin_step(filename, '10.21');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  -- Safety net: o190625a base data (op group + Days Remaining operator)
	  -- ----------------------------------------------------------------------
	  BEGIN
	    insert into CONDITIONAL_OP_GROUP (NAME) values ('tcmDate');
	  EXCEPTION
	    WHEN DUP_VAL_ON_INDEX THEN
	        NULL;
	  END;

	  BEGIN
	    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('DAYREMAIN', 'tcmDate', 'DAYS_REMAINING', 'number', 'T');
	  EXCEPTION
	    WHEN DUP_VAL_ON_INDEX THEN
	        NULL;
	  END;

	  -- ----------------------------------------------------------------------
	  -- Add full date operator set to 'tcmDate' op group
	  -- ----------------------------------------------------------------------
	  BEGIN
	    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('DATEON', 'tcmDate', 'DATE_IS_ON', 'date', 'T');
	  EXCEPTION
	    WHEN DUP_VAL_ON_INDEX THEN
	        NULL;
	  END;

	  BEGIN
	    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('DATEBEFORE', 'tcmDate', 'DATE_IS_BEFORE', 'date', 'T');
	  EXCEPTION
	    WHEN DUP_VAL_ON_INDEX THEN
	        NULL;
	  END;

	  BEGIN
	    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('DATEAFTER', 'tcmDate', 'DATE_IS_AFTER', 'date', 'T');
	  EXCEPTION
	    WHEN DUP_VAL_ON_INDEX THEN
	        NULL;
	  END;

	  BEGIN
	    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('DATEBETWEEN', 'tcmDate', 'DATE_IS_BETWEEN', 'doubledate', 'T');
	  EXCEPTION
	    WHEN DUP_VAL_ON_INDEX THEN
	        NULL;
	  END;

	  BEGIN
	    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('DATEINLAST', 'tcmDate', 'DATE_IN_LAST', 'number', 'T');
	  EXCEPTION
	    WHEN DUP_VAL_ON_INDEX THEN
	        NULL;
	  END;

	  BEGIN
	    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('DATEINNEXT', 'tcmDate', 'DATE_IN_NEXT', 'number', 'T');
	  EXCEPTION
	    WHEN DUP_VAL_ON_INDEX THEN
	        NULL;
	  END;

	  BEGIN
	    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('DATEBEFORERANGE', 'tcmDate', 'DATE_BEFORE_RANGE', 'doublenumber', 'T');
	  EXCEPTION
	    WHEN DUP_VAL_ON_INDEX THEN
	        NULL;
	  END;

	  BEGIN
	    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('DATEAFTERRANGE', 'tcmDate', 'DATE_AFTER_RANGE', 'doublenumber', 'T');
	  EXCEPTION
	    WHEN DUP_VAL_ON_INDEX THEN
	        NULL;
	  END;

	  BEGIN
	    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('DATEAROUNDRANGE', 'tcmDate', 'DATE_AROUND_RANGE', 'doublenumber', 'T');
	  EXCEPTION
	    WHEN DUP_VAL_ON_INDEX THEN
	        NULL;
	  END;

	  BEGIN
	    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('ISBLANK2', 'tcmDate', 'WHICH_IS_BLANK', 'text', 'F');
	  EXCEPTION
	    WHEN DUP_VAL_ON_INDEX THEN
	        NULL;
	  END;

	  BEGIN
	    insert into CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
		values ('ISNOTBLANK', 'tcmDate', 'WHICH_IS_NOT_BLANK', 'text', 'F');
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
