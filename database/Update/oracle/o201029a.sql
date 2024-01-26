/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K
       date: 10/29/2020
   versions: 10.0.0.15
      issue: TWJ-1948
       desc: Fix problem with wrong additional information in NC_APPR join
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o201029a';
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

      update q_join
      set join_text = 'JOIN NC_APPR ON NC_APPR.NCSN = NONCONFORM.NCSN AND NC_APPR.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT'
      where join_table = 'NC_APPR'
      and q_type = 'NC';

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