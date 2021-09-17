/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 08/31/2021
   versions: 10.0.0.16
      issue: TWJ-2370
       desc: Changing position of Middle Initial between First and Last Name in the Query Builder dropdown
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210831a';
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
    
    UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1 WHERE Q_ORDER > 3 AND Q_TYPE = 'TM_PM';

    UPDATE Q_TYPE_FIELDS SET Q_ORDER = 4 WHERE Q_FIELD_ID = 1250;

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