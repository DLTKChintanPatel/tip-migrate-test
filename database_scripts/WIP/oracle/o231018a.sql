/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 10/18/2023
   versions: 10.18
   issue: TFS 1878151
   desc: UPDATE JOIN_TEXT for G_SKILLS_TO_EMP table 
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
  filename := 'o231018a';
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
        
        select count(1) INTO cnt from q_join where join_table = 'CA_CUSTOM_DATA' and q_type = 'CA' and join_level = 1;
		IF cnt < 1 THEN
		BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('G_SKILLS_TO_EMP', 'TM_PTS', 'LEFT JOIN G_SKILLS_TO_EMP ON G_SKILLS_TO_EMP.PISN = TM_PERSONNEL_BUM.PISN AND G_SKILLS_TO_EMP.BUSINESS_UNIT = TM_PERSONNEL_BUM.BUSINESS_UNIT 
             AND G_SKILLS_TO_EMP.R_STATUS = ''A'' ', 1);
		End;
		ELSE
		Begin
			UPDATE q_join SET join_text = 'LEFT JOIN G_SKILLS_TO_EMP ON G_SKILLS_TO_EMP.PISN = TM_PERSONNEL_BUM.PISN AND G_SKILLS_TO_EMP.BUSINESS_UNIT = TM_PERSONNEL_BUM.BUSINESS_UNIT 
             AND G_SKILLS_TO_EMP.R_STATUS = ''A'' ' 
			WHERE join_table = 'G_SKILLS_TO_EMP' and q_type = 'TM_PTS' and join_level = 1;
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