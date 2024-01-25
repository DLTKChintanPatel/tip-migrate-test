/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 02/24/2022
   versions: 10.0.0.17
      issue: TWJ-7578
       desc: Update JOIN_TEXT of Q_JOIN table for NC (NCLINE, NCLINE_C, NCLINE_D)
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o220224a';
  res := update_begin_step(filename, '10.0.0.17');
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
			UPDATE q_join SET join_text = 'LEFT JOIN NCLINE ON NONCONFORM.NCSN = NCLINE.NCSN AND NONCONFORM.BUSINESS_UNIT = NCLINE.BUSINESS_UNIT' 
			WHERE join_table = 'NCLINE' AND q_type = 'NC' AND join_level = 1;
		END;
		
		BEGIN
			UPDATE q_join SET join_text = 'LEFT JOIN NCLINE ON NONCONFORM.NCSN = NCLINE.NCSN AND NONCONFORM.BUSINESS_UNIT = NCLINE.BUSINESS_UNIT' 
			WHERE join_table = 'NCLINE_C' AND q_type = 'NC' AND join_level = 1;
		END;
		
		BEGIN
			UPDATE q_join SET join_text = 'LEFT JOIN NCLINE_C NCLINE_C ON NCLINE.NCSN = NCLINE_C.NCSN AND NCLINE.NC_LETTER = NCLINE_C.NC_LETTER AND NCLINE.BUSINESS_UNIT = NCLINE_C.BUSINESS_UNIT' 
			WHERE join_table = 'NCLINE_C' AND q_type = 'NC' AND join_level = 2;
		END;
		
		BEGIN
			UPDATE q_join SET join_text = 'LEFT JOIN NCLINE ON NONCONFORM.NCSN = NCLINE.NCSN AND NONCONFORM.BUSINESS_UNIT = NCLINE.BUSINESS_UNIT' 
			WHERE join_table = 'NCLINE_D' AND q_type = 'NC' AND join_level = 1;
		END;
		
		BEGIN
			UPDATE q_join SET join_text = 'LEFT JOIN NCLINE_D NCLINE_D ON NCLINE.NCSN = NCLINE_D.NCSN AND NCLINE.NC_LETTER = NCLINE_D.NC_LETTER AND NCLINE.BUSINESS_UNIT = NCLINE_D.BUSINESS_UNIT' 
			WHERE join_table = 'NCLINE_D' AND q_type = 'NC' AND join_level = 2;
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