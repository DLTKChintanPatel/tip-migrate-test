/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 01/13/2022
   versions: 10.0.0.16
      issue: TWJ-6580
	  desc: Updating DISPLAY_KEY field value for RMA_NUMBER in Q_FIELD table
            Adding RMA Number Evaluation in quick find query builder of CH module
 New Fields: 
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o220113b';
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
	  
	select count(1) INTO cnt from q_field where id = 479 AND DB_FIELD = 'CH_PRODUCT_STD.RETURN_AUTH_NUMBER';
	if cnt > 0 then
    BEGIN
        update q_field set DISPLAY_KEY = 'RMA_NUMBER_PRODUCT' where id = 479;
    END;
    END IF;

    select count(1) INTO cnt from q_field where id = 504 AND DB_FIELD = 'CH_EVALUATION.RETURN_AUTH_NUMBER';
	if cnt > 0 then
    BEGIN
        update q_field set DISPLAY_KEY = 'RMA_NUMBER_EVALUATION' where id = 504;
    END;
    END IF;


    UPDATE Q_TYPE_QUICKFIELD SET Q_ORDER = Q_ORDER + 3 WHERE Q_TYPE = 'CH' AND Q_ORDER > 6;

    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('CH', 504, 7, NULL, NULL, NULL);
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