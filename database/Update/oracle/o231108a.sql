/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 11/08/2023
   versions: 10.18
      issue: 1963590
       desc: Add Date Effectiveness Due and re-group DATA_CONTAINMENT_DUE in query builder for CA
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o231108a';
  res := update_BEGIN_step(filename, '10.18');
  IF res = 1 then
    BEGIN
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    END;
  Else
    BEGIN
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------

    BEGIN
      INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
        VALUES(1415, 'DATE_EFFECTIVENESS_DUE', 'CA_DATE_GROUP', 'date', 'CORRECT.DATE_EFFECTIVENESS_DUE', 'F');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          null;
    END;
                              
    BEGIN
      INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER)
        VALUES('CA', 1415, 232);
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          null;
    END;    

    Execute Immediate
	    'UPDATE Q_FIELD SET GROUPING_KEY = ''CA_DATE_GROUP'' WHERE GROUPING_KEY = ''CA_LINE_GROUP'' AND DISPLAY_KEY = ''DATA_CONTAINMENT_DUE'' AND ID = 303';
	  
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_END_step(filename);
	  commit;
	  
    END;
  END IF;	 
END;
/
Exit;