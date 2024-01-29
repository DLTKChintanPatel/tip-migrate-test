/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 04/07/2021
   versions: 10.0.0.16
      issue: TWJ-4270
       desc: Update Join text for AM_Audit_To_Comm in Q_JOIN
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o210407b';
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
		
		Begin
			UPDATE q_join SET join_text = 'LEFT JOIN AM_AUDIT_TO_COMM ON AM_AUDIT_TO_COMM.AMSN = AM_RECORD.AMSN AND AM_AUDIT_TO_COMM.BUSINESS_UNIT = AM_RECORD.BUSINESS_UNIT' 
			WHERE join_table = 'AM_AUDIT_TO_COMM' and q_type = 'AM' and join_level = 1;
		end;
	  	  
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