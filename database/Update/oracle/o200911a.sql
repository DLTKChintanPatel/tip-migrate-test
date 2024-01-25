/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/09/2020
   versions: 10.0.0.15
      issue: TWJ-1042
       desc: Add Date Approved in query builder for CA
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200911a';
  res := update_BEGIN_step(filename, '10.0.0.15');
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
            VALUES(907, 'DATE_APPROVED', 'CA_DATE_GROUP', 'date', 'CORRECT.PROCESS_DATE_APPR', 'F');
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                null;
        END;
                                
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER)
            VALUES('CA', 907, 108);
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                null;
        END;    
	  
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