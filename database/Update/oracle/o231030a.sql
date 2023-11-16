/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   mods by: Enosis
   date: 10/30/2023
   versions: 10.18
   issue: 1878151
   desc: UPDATE JOIN_TEXT for G_SKILLS_TO_EMP table 
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o231030a';
  res := update_begin_step(filename, '10.18');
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
		UPDATE q_join SET join_text = 'LEFT JOIN G_SKILLS_TO_EMP ON G_SKILLS_TO_EMP.PISN = TM_PERSONNEL_BUM.PISN AND G_SKILLS_TO_EMP.BUSINESS_UNIT = TM_PERSONNEL_BUM.BUSINESS_UNIT 
       AND G_SKILLS_TO_EMP.R_STATUS = ''A'' ' 
		WHERE join_table = 'G_SKILLS_TO_EMP' AND q_type = 'TM_PTS' AND join_level = 1;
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