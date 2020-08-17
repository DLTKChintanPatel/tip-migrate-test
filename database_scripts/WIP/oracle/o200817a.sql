/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 17/08/2020
   versions: 10.0.0.14
      issue: TWJ-847
       desc: Correcting the ID value for Owner field of NC and CA module
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200817a';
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
			UPDATE Q_FIELD
			SET ID=905
			WHERE DISPLAY_KEY='OWNER'AND GROUPING_KEY='CA_INFO_GROUP'AND Q_OP_GROUP_NAME='text'
			AND DB_FIELD='CORRECT.OWNER'AND FORCE_UPPER='F';

        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                null;
        END;


        BEGIN
			UPDATE Q_FIELD
			SET ID=904
			WHERE DISPLAY_KEY='OWNER'AND GROUPING_KEY='NC_INFO_GROUP'AND Q_OP_GROUP_NAME='text'
			AND DB_FIELD='NONCONFORM.OWNER'AND FORCE_UPPER='F';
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