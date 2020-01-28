/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/25/2019
   versions: 7.10.9
      issue: 
       desc: 
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_rocord_exists number := 0;
BEGIN
  filename := 'o190625a';
  res := update_begin_step(filename, '7.10.9');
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
	  Select count(*) into v_rocord_exists from CONDITIONAL_OPERATION where ID = 'DAYREMAIN';
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED) VALUES(''DAYREMAIN'', ''tcmDate'', ''DAYS_REMAINING'', ''number'', ''T'')';
	  end if;
	  
	  Select count(*) into v_rocord_exists from CONDITIONAL_OP_GROUP where NAME = 'tcmDate';
	  if (v_rocord_exists = 0) then
	  Execute Immediate
	  'INSERT INTO CONDITIONAL_OP_GROUP (NAME) VALUES (''tcmDate'')';
	  end if;
	  
	  Execute Immediate
	  'UPDATE CONDITIONAL_FIELD SET OP_GROUP_NAME= ''tcmDate'' WHERE ID = ''shelfLifeExpirationDate'' AND MODULE_TYPE = ''SN''';
	  
	  Execute Immediate
	  'UPDATE CONDITIONAL_FIELD SET OP_GROUP_NAME = ''tcmDate'' WHERE ID = ''roomTemperatureExpirationDate'' AND MODULE_TYPE = ''SN''';
	  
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