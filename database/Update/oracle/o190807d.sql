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
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_record_exists number := 0;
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
    Select count(*) into v_record_exists from CONDITIONAL_FIELD where ID = 'timeLapseExpirationDate' AND MODULE_TYPE = 'SN';
    if (v_record_exists = 0) then
      Execute Immediate
      'INSERT INTO CONDITIONAL_FIELD VALUES (''timeLapseExpirationDate'', ''SN'', ''TIME_LAPSE_EXPIRATION_DATE'', 14, ''tcmDate'')';
    end if;

    Select count(*) into v_record_exists from CONDITIONAL_FIELD where ID = 'timeLapseWarning' AND MODULE_TYPE = 'SN';
    if (v_record_exists = 0) then
      Execute Immediate
      'INSERT INTO CONDITIONAL_FIELD VALUES (''timeLapseWarning'', ''SN'', ''TIME_LAPSE_WARNING'', 15, ''tcmDate'')';
    end if;
	  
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