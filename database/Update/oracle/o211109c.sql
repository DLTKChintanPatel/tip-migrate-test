/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: njp
   date: 11/08/21
   versions: 10.0.0.16
   issue: TWJ-5884
   desc: UPDATE JOIN_TEXT FOR CA,NC, CUSTOM_DATA table for popup
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o211109c';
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
		select count(1) INTO cnt from q_join where join_table = 'CA_CUSTOM_DATA' and q_type = 'CA' and join_level = 1;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('CA_CUSTOM_DATA', 'CA', 'LEFT JOIN CA_CUSTOM_DATA %1% ON CORRECT.CASN = %1%.CASN AND CORRECT.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND (%1%.SCREEN_NAME = ''%3%'' or %1%.SCREEN_NAME = ''popup'') AND %1%.REVISION = %4%', 1);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'LEFT JOIN CA_CUSTOM_DATA %1% ON CORRECT.CASN = %1%.CASN AND CORRECT.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND (%1%.SCREEN_NAME = ''%3%'' or %1%.SCREEN_NAME = ''popup'') AND %1%.REVISION = %4%' 
			WHERE join_table = 'CA_CUSTOM_DATA' and q_type = 'CA' and join_level = 1;
		end;
		END IF;

		select count(1) INTO cnt from q_join where join_table = 'NC_CUSTOM_DATA' and q_type = 'NC' and join_level = 1;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('NC_CUSTOM_DATA', 'NC', 'LEFT JOIN NC_CUSTOM_DATA %1% ON NONCONFORM.NCSN = %1%.NCSN AND NONCONFORM.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND (%1%.SCREEN_NAME = ''%3%'' or %1%.SCREEN_NAME = ''popup'') AND %1%.REVISION = %4%', 1);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'LEFT JOIN NC_CUSTOM_DATA %1% ON NONCONFORM.NCSN = %1%.NCSN AND NONCONFORM.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND (%1%.SCREEN_NAME = ''%3%'' or %1%.SCREEN_NAME = ''popup'') AND %1%.REVISION = %4%' 
			WHERE join_table = 'NC_CUSTOM_DATA' and q_type = 'NC' and join_level = 1;
		end;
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