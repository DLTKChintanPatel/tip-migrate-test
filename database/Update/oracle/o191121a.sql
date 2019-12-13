/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/21/2019
   versions: 
      issue: TQ-1505
       desc: Change SUBINVENTORY field data type from varchar to nvarchar.
 New Fields:
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o191121a';
  res := update_begin_step(filename, '10.0.0.08');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  
		
	  --This is MSSQL Server only query.


	  update_end_step(filename);
	  commit;
	  
    end;
  End If;	 
END;
/
Exit;