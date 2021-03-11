/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 13/08/2020
   versions: 10.0.0.14
      issue: TWJ-847
       desc: Add new opotion to query by Owner for NC and CA module
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200813b';
  res := update_BEGIN_step(filename, '10.0.0.14');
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
            VALUES(902, 'OWNER', 'NC_INFO_GROUP', 'text', 'NONCONFORM.OWNER', 'F');
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                null;
        END;
                                
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER)
            VALUES('NC', 904, 130);
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                null;
        END;

        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER)
            VALUES('NC', 904, 22);
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                null;
        END;


        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(904, 'OWNER', 'CA_INFO_GROUP', 'text', 'CORRECT.OWNER', 'F');
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                null;
        END;
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER)
            VALUES('CA', 905, 107);
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                null;
        END;

        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD
            (Q_TYPE, Q_FIELD_ID, Q_ORDER)
            VALUES('CA', 905, 18);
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