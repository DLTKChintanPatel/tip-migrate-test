/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   mods by: Enosis
   date: 08/09/2023
   versions: 10.0.0.17
   issue: TWJ-10054
   desc: INSERT FOR FME_CUSTOM_DATA IN Q_JOIN
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o230809a';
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

        select count(1) INTO cnt from q_join where join_table = 'FME_CUSTOM_DATA' and q_type = 'FME' and join_level = 1;
        IF cnt < 1 THEN
        BEGIN
          insert into q_join (join_table, q_type, join_level, join_text) 
          values('FME_CUSTOM_DATA', 'FME', 1, 'JOIN FME_CUSTOM_DATA %1% ON FME_RECORD.FMESN = %1%.FMESN AND FME_RECORD.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%'' AND %1%.REVISION = %4%');
        End;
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