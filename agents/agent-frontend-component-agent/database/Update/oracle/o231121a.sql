/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 11/21/2023
   versions: 10.18
      issue: 1929559
       desc: TIPWEB GT Module - Update Standard Asset Number Field to query builder
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o231121a';
  res := update_begin_step(filename, '10.18');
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
		'UPDATE Q_FIELD
		SET Q_OP_GROUP_NAME = ''trueFalse'', DB_FIELD = ''GT_MASTER.CAL_STANDARD'', FORCE_UPPER = ''F''
		WHERE ID = 970';
	  
	  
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