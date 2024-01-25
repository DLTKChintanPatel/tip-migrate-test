/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 10/04/2022
   versions: 10.0.0.17
      issue: TWJ-4628
       desc: Update "Q_ORDER" column for "Supplier Name" and "Supplier Number" in Q_TYPE_QUICKFIELD table.
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o221004a';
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
			UPDATE Q_TYPE_QUICKFIELD SET Q_ORDER = 1 WHERE Q_FIELD_ID = 1 and Q_TYPE = 'SM';
		END;
		
		BEGIN
			UPDATE Q_TYPE_QUICKFIELD SET Q_ORDER = 2 WHERE Q_FIELD_ID = 2 and Q_TYPE = 'SM';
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