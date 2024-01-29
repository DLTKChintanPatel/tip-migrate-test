/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 09/07/2021
   versions: 10.0.0.16
      issue: TWJ-4668
       desc: Fix Q_OP_GROUP_NAME 'docApprState' to 'docApprStat'
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  qOpId NUMBER;
BEGIN
  filename := 'o210907a';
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

      update Q_TYPE_FIELDS set Q_OP_GROUP_NAME = 'docApprStat' where Q_TYPE = 'RSK' and Q_OP_GROUP_NAME = 'docApprState';
        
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
