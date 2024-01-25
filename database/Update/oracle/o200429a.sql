/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: njp
       date: 04/29/2020
   versions: 10.0.0.12
      issue: 40548
       desc: Increse the size of a field
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200429a';
  res := update_begin_step(filename, '10.0.0.12');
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
	  'ALTER TABLE RI_MASTER MODIFY SKIP_CHNG_REASON VARCHAR2(60 CHAR)';
	  Execute Immediate
	  'ALTER TABLE RI_SKIP_LOT_HIST MODIFY SKIP_CHNG_REASON VARCHAR2(60 CHAR)';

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