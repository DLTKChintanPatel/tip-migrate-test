/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/02/2021
   versions: 10.0.0.16
      issue: TWJ-5941
       desc: Move First Name and Last Name down to the Login ID and Personnel ID
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o211102a';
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

        Execute Immediate 'UPDATE Q_TYPE_QUICKFIELD SET Q_ORDER = Q_ORDER + 2 WHERE Q_TYPE = ''TM_PM'' AND Q_FIELD_ID IN (655, 656)';
	      Execute Immediate 'UPDATE Q_TYPE_QUICKFIELD SET Q_ORDER = Q_ORDER - 2 WHERE Q_TYPE = ''TM_PM'' AND Q_FIELD_ID IN (653, 654)';
	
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