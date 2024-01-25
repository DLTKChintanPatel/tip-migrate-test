/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 08/27/2021
   versions: 10.0.0.16
      issue: TWJ-5191
       desc: Update all IP Types to have Create Transaction Records fields set to T
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o210827a';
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

	  UPDATE IP_TYPE SET CREATE_SN_TRANS_RECORD = 'T',
	                     CREATE_TRACEABLE_TRANS_RECORD = 'T',
		                 CREATE_WORKORDER_TRANS_RECORD = 'T';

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
