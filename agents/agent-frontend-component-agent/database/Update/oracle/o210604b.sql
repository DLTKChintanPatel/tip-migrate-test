/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 06/04/2021
   versions: 10.0.0.16
      issue: TWJ-5267 & TWJ-5258
       desc: NC: Add NCSN to Quick Find on Query Builder & CA: Add CASN to Quick Find on Query Builder
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  
BEGIN
  filename := 'o210604b';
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

        BEGIN 
            INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(1172, 'NCSN', 'NC_INFO_GROUP', 'number', 'NONCONFORM.NCSN');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		    NULL;
        END;

        BEGIN 
            INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('NC', 1172, 4);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		    NULL;
        END;
		
		BEGIN 
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('NC', 1172, 131, NULL, NULL, NULL, NULL);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		    NULL;
        END;
		
		BEGIN 
            INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(1173, 'CASN', 'CA_INFO_GROUP', 'number', 'CORRECT.CASN');
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		    NULL;
        END;
		
		BEGIN 
            INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('CA', 1173, 3);
        EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		    NULL;
        END;
		
		BEGIN 
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('CA', 1173, 108, NULL, NULL, NULL, NULL);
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