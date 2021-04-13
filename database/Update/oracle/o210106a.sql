/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: njp
   date: 01/06/2021
   versions: 10.0.0.15
   issue: N/A
   desc: Increase the size of db version field
*/

set serveroutput on;
DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210106a';
  res := update_begin_step(filename, '10.0.0.15');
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

		Execute Immediate 
		'ALTER TABLE G_SETUP MODIFY DB_UPDATE_REV VARCHAR2(15 CHAR)';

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