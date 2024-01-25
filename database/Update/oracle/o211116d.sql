/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/16/2021
   versions: 10.0.0.16
      issue: TWJ-6265
       desc: Delete IS Blank operaitons and insert 'Does not Contain' opeations in Conditional Operation for NC Status and CA Status
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o211116d';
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

    
    DELETE FROM CONDITIONAL_OPERATION WHERE ID = 'ISBLANK' and OP_GROUP_NAME = 'ncStatus';
    DELETE FROM CONDITIONAL_OPERATION WHERE ID = 'ISBLANK1' and OP_GROUP_NAME = 'caStatus';

    BEGIN
        INSERT INTO CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
        VALUES ('NOTINLIST6', 'ncStatus', 'TEXT_NOT_CONTAIN', 'choicemulti', 'T');
    EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
    END;

    BEGIN
        INSERT INTO CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED)
        VALUES ('NOTINLIST7', 'caStatus', 'TEXT_NOT_CONTAIN', 'choicemulti', 'T');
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
