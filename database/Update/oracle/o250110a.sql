/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Enosis
   date: 01/10/2025
   versions: 10.19
   issue: 2301220
   desc: INSERT FOR RSK_CUSTOM_DATA IN Q_JOIN
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o250110a';
  res := update_begin_step(filename, '10.19');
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

        select count(1) INTO cnt from q_join where join_table = 'RSK_CUSTOM_DATA' and q_type = 'RSK' and join_level = 1;
        IF cnt < 1 THEN
        BEGIN
          insert into q_join (join_table, q_type, join_level, join_text) 
          values('RSK_CUSTOM_DATA', 'RSK', 1, 'JOIN RSK_CUSTOM_DATA %1% ON RSK_RECORD.RSKSN = %1%.RSKSN AND RSK_RECORD.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%'' AND %1%.REVISION = %4%');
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