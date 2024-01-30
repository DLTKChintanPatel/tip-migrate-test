/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/24/2021
   versions: 10.0.0.16
      issue: TWJ-6017
	  desc:  Update Q_JOIN record JOIN_TEXT to LEFT JOIN for Q_TYPE CH.
             Update Q_OP_GROUP_NAME to number for DISPLAY_KEY 'VALUE' and 'NCNUMBER' in table Q_FIELD for Q_TYPE CH.
             Added JOIN_TEXT for CH_EVALUATION_STD in table Q_JOIN for Q_TYPE CH.
             Update DB_FIELD for DISPLAY_KEY 'ENV_CODE' in table Q_FIELD for Q_TYPE CH.
 New Fields: 
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o210924g';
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
	  
	select count(1) INTO cnt from q_join where join_table = 'CH_COMPLAINT_STD' and q_type = 'CH' and join_level = 1;
	IF cnt < 1 THEN
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values('CH_COMPLAINT_STD', 'CH', 'LEFT JOIN CH_COMPLAINT_STD ON CH_COMPLAINT_STD.CHSN = CH_PRODUCT.CHSN AND CH_COMPLAINT_STD.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_COMPLAINT_STD.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT', 1);
	End;
	else
	BEGIN
		UPDATE q_join SET join_text = 'LEFT JOIN CH_COMPLAINT_STD ON CH_COMPLAINT_STD.CHSN = CH_PRODUCT.CHSN AND CH_COMPLAINT_STD.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_COMPLAINT_STD.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT ' 
		WHERE join_table = 'CH_COMPLAINT_STD' and q_type = 'CH' and join_level = 1;
	END;
    END IF;

    select count(1) INTO cnt from q_join where join_table = 'CH_SERIAL_MASTER' and q_type = 'CH' and join_level = 1;
	IF cnt < 1 THEN
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values('CH_SERIAL_MASTER', 'CH', 'LEFT JOIN CH_SERIAL_MASTER ON CH_SERIAL_MASTER.CHSN = CH_IDENTIFICATION.CHSN AND CH_SERIAL_MASTER.BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT', 1);
	End;
	else
	BEGIN
		UPDATE q_join SET join_text = 'LEFT JOIN CH_SERIAL_MASTER ON CH_SERIAL_MASTER.CHSN = CH_IDENTIFICATION.CHSN AND CH_SERIAL_MASTER.BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT ' 
		WHERE join_table = 'CH_SERIAL_MASTER' and q_type = 'CH' and join_level = 1;
	END;
    END IF;

    select count(1) INTO cnt from q_join where join_table = 'CH_APPR' and q_type = 'CH' and join_level = 1;
	IF cnt < 1 THEN
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values('CH_APPR', 'CH', 'LEFT JOIN CH_APPR ON CH_APPR.CHSN = CH_IDENTIFICATION.CHSN AND CH_APPR.BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT', 1);
	End;
	else
	BEGIN
		UPDATE q_join SET join_text = 'LEFT JOIN CH_APPR ON CH_APPR.CHSN = CH_IDENTIFICATION.CHSN AND CH_APPR.BUSINESS_UNIT = CH_IDENTIFICATION.BUSINESS_UNIT ' 
		WHERE join_table = 'CH_APPR' and q_type = 'CH' and join_level = 1;
	END;
    END IF;

    select count(1) INTO cnt from q_join where join_table = 'CH_CCA' and q_type = 'CH' and join_level = 1;
	IF cnt < 1 THEN
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values('CH_CCA', 'CH', 'LEFT JOIN CH_CCA ON CH_CCA.CHSN = CH_PRODUCT.CHSN AND CH_CCA.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_CCA.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT', 1);
	End;
	else
	BEGIN
		UPDATE q_join SET join_text = 'LEFT JOIN CH_CCA ON CH_CCA.CHSN = CH_PRODUCT.CHSN AND CH_CCA.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_CCA.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT ' 
		WHERE join_table = 'CH_CCA' and q_type = 'CH' and join_level = 1;
	END;
    END IF;

    select count(1) INTO cnt from q_join where join_table = 'CH_PRODUCT_STD' and q_type = 'CH' and join_level = 1;
	IF cnt < 1 THEN
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values('CH_PRODUCT_STD', 'CH', 'LEFT JOIN CH_PRODUCT_STD ON CH_PRODUCT_STD.CHSN = CH_PRODUCT.CHSN AND CH_PRODUCT_STD.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_PRODUCT_STD.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT', 1);
	End;
	else
	BEGIN
		UPDATE q_join SET join_text = 'LEFT JOIN CH_PRODUCT_STD ON CH_PRODUCT_STD.CHSN = CH_PRODUCT.CHSN AND CH_PRODUCT_STD.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_PRODUCT_STD.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT ' 
		WHERE join_table = 'CH_PRODUCT_STD' and q_type = 'CH' and join_level = 1;
	END;
    END IF;

    select count(1) INTO cnt from q_join where join_table = 'CH_EVALUATION' and q_type = 'CH' and join_level = 1;
	IF cnt < 1 THEN
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values('CH_EVALUATION', 'CH', 'LEFT JOIN CH_EVALUATION ON CH_EVALUATION.CHSN = CH_PRODUCT.CHSN AND CH_EVALUATION.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_EVALUATION.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT', 1);
	End;
	else
	BEGIN
		UPDATE q_join SET join_text = 'LEFT JOIN CH_EVALUATION ON CH_EVALUATION.CHSN = CH_PRODUCT.CHSN AND CH_EVALUATION.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_EVALUATION.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT ' 
		WHERE join_table = 'CH_EVALUATION' and q_type = 'CH' and join_level = 1;
	END;
    END IF;

    select count(1) INTO cnt from q_join where join_table = 'CH_CLOSURE' and q_type = 'CH' and join_level = 1;
	IF cnt < 1 THEN
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values('CH_CLOSURE', 'CH', 'LEFT JOIN CH_CLOSURE ON CH_CLOSURE.CHSN = CH_PRODUCT.CHSN AND CH_CLOSURE.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_CLOSURE.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT', 1);
	End;
	else
	BEGIN
		UPDATE q_join SET join_text = 'LEFT JOIN CH_CLOSURE ON CH_CLOSURE.CHSN = CH_PRODUCT.CHSN AND CH_CLOSURE.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_CLOSURE.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT ' 
		WHERE join_table = 'CH_CLOSURE' and q_type = 'CH' and join_level = 1;
	END;
    END IF;

    select count(1) INTO cnt from q_join where join_table = 'CH_COMPLAINT' and q_type = 'CH' and join_level = 1;
	IF cnt < 1 THEN
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values('CH_COMPLAINT', 'CH', 'LEFT JOIN CH_COMPLAINT ON CH_COMPLAINT.CHSN = CH_PRODUCT.CHSN AND CH_COMPLAINT.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_COMPLAINT.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT', 1);
	End;
	else
	BEGIN
		UPDATE q_join SET join_text = 'LEFT JOIN CH_COMPLAINT ON CH_COMPLAINT.CHSN = CH_PRODUCT.CHSN AND CH_COMPLAINT.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_COMPLAINT.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT ' 
		WHERE join_table = 'CH_COMPLAINT' and q_type = 'CH' and join_level = 1;
	END;
    END IF;

    select count(1) INTO cnt from q_join where join_table = 'CORRECT' and q_type = 'CH' and join_level = 1;
	IF cnt < 1 THEN
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values('CORRECT', 'CH', 'LEFT JOIN CORRECT ON CORRECT.CASN = CH_PRODUCT.CASN AND CORRECT.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT', 1);
	End;
	else
	BEGIN
		UPDATE q_join SET join_text = 'LEFT JOIN CORRECT ON CORRECT.CASN = CH_PRODUCT.CASN AND CORRECT.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT ' 
		WHERE join_table = 'CORRECT' and q_type = 'CH' and join_level = 1;
	END;
    END IF;

    select count(1) INTO cnt from q_join where join_table = 'NONCONFORM' and q_type = 'CH' and join_level = 1;
	IF cnt < 1 THEN
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values('NONCONFORM', 'CH', 'LEFT JOIN CH_EVALUATION ON CH_EVALUATION.CHSN = CH_PRODUCT.CHSN AND CH_EVALUATION.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_EVALUATION.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT', 1);
	End;
	else
	BEGIN
		UPDATE q_join SET join_text = 'LEFT JOIN CH_EVALUATION ON CH_EVALUATION.CHSN = CH_PRODUCT.CHSN AND CH_EVALUATION.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_EVALUATION.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT ' 
		WHERE join_table = 'NONCONFORM' and q_type = 'CH' and join_level = 1;
	END;
    END IF;

    select count(1) INTO cnt from q_join where join_table = 'NONCONFORM' and q_type = 'CH' and join_level = 2;
	IF cnt < 1 THEN
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values('NONCONFORM', 'CH', 'LEFT JOIN NONCONFORM ON NONCONFORM.NCSN = CH_EVALUATION.NCSN AND NONCONFORM.BUSINESS_UNIT = CH_EVALUATION.BUSINESS_UNIT', 2);
	End;
	else
	BEGIN
		UPDATE q_join SET join_text = 'LEFT JOIN NONCONFORM ON NONCONFORM.NCSN = CH_EVALUATION.NCSN AND NONCONFORM.BUSINESS_UNIT = CH_EVALUATION.BUSINESS_UNIT ' 
		WHERE join_table = 'NONCONFORM' and q_type = 'CH' and join_level = 2;
	END;
    END IF;

    select count(1) INTO cnt from q_join where join_table = 'CH_CUSTOM_DATA' and q_type = 'CH' and join_level = 2;
	IF cnt < 1 THEN
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values('CH_CUSTOM_DATA', 'CH', 'LEFT JOIN G_UI_ELEMENTS_REVISIONS GER ON CH_IDENTIFICATION.CHSN = GER.MODULE_SN AND CH_IDENTIFICATION.BUSINESS_UNIT = GER.BUSINESS_UNIT AND GER.MODULE_NAME = ''CH'' AND GER.ELEMENT_ID = %2%', 2);
	End;
	else
	BEGIN
		UPDATE q_join SET join_text = 'LEFT JOIN G_UI_ELEMENTS_REVISIONS GER ON CH_IDENTIFICATION.CHSN = GER.MODULE_SN AND CH_IDENTIFICATION.BUSINESS_UNIT = GER.BUSINESS_UNIT AND GER.MODULE_NAME = ''CH'' AND GER.ELEMENT_ID = %2% ' 
		WHERE join_table = 'CH_CUSTOM_DATA' and q_type = 'CH' and join_level = 2;
	END;
    END IF;


	select count(1) INTO cnt from q_join where join_table = 'CH_EVALUATION_STD' and q_type = 'CH' and join_level = 1;
	IF cnt < 1 THEN
	BEGIN
		insert into q_join (join_table, q_type, join_text, join_level) values('CH_EVALUATION_STD', 'CH', 'LEFT JOIN CH_EVALUATION_STD ON CH_EVALUATION_STD.CHSN = CH_PRODUCT.CHSN AND CH_EVALUATION_STD.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_EVALUATION_STD.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT', 1);
	End;
	else
	BEGIN
		UPDATE q_join SET join_text = 'LEFT JOIN CH_EVALUATION_STD ON CH_EVALUATION_STD.CHSN = CH_PRODUCT.CHSN AND CH_EVALUATION_STD.CH_LETTER = CH_PRODUCT.CH_LETTER AND CH_EVALUATION_STD.BUSINESS_UNIT = CH_PRODUCT.BUSINESS_UNIT ' 
		WHERE join_table = 'CH_EVALUATION_STD' and q_type = 'CH' and join_level = 1;
	END;
    END IF;


	select count(1) INTO cnt from q_field where id = 501;
	IF cnt < 1 THEN
	BEGIN
		insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values(501, 'NCNUMBER', 'EVAL_GROUP','number','CH_EVALUATION.NCSN');
	End;
	else
	BEGIN
		UPDATE q_field SET Q_OP_GROUP_NAME = 'number' WHERE id = 501;
	END;
	END IF;


	select count(1) INTO cnt from q_field where id = 491;
	IF cnt < 1 THEN
	BEGIN
		insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values(491, 'ENV_CODE', 'COMPLAINT_GROUP','text','CH_COMPLAINT_STD.ENVIRONMENT');
	End;
	else
	BEGIN
		UPDATE q_field SET DB_FIELD = 'CH_COMPLAINT_STD.ENVIRONMENT' WHERE id = 491;
	END;
	END IF;


	select count(1) INTO cnt from q_field where id = 483;
	IF cnt < 1 THEN
	BEGIN
		insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values(483, 'VALUE', 'PROD_GROUP','number','CH_PRODUCT_STD.VALUE');
	END;
	else
	BEGIN
		UPDATE q_field SET Q_OP_GROUP_NAME = 'number' WHERE id = 483;
	END;
	END IF;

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