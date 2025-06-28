/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/07/2019
   versions: WEB
      issue: TQ-167
       desc: INSERTED NEW ROW
 New Fields: 
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190807d';
  res := update_begin_step(filename, '7.10.10');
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
	  'INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES (''timeLapseExpirationDate'', ''SN'', ''TIME_LAPSE_EXPIRATION_DATE'', 14, ''tcmDate'')';
	  
	  Execute Immediate
	  'INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) VALUES (''timeLapseWarning'', ''SN'', ''TIME_LAPSE_WARNING'', 15, ''tcmDate'')';
	  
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