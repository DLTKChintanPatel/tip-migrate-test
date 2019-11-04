/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/06/2019
   versions: WEB
      issue: 
       desc: ADD HOST_* fields to G_DEPARTMENTS table
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190806c';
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
	  'ALTER TABLE G_DEPARTMENTS ADD HOST_LAST_IMPORT_DATE date DEFAULT sysdate';
	  
	  Execute Immediate
	  'ALTER TABLE G_DEPARTMENTS ADD HOST_MRP_TYPE varchar2(20 char) DEFAULT ''TIPQA'' NOT NULL';
	  
	  Execute Immediate
	  'ALTER TABLE G_DEPARTMENTS ADD HOST_ORGANIZATION varchar2(10 char)';
	  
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