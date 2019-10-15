/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 17/09/2019
   versions: web
      issue: TQ-681
       desc: Added new column MATERIAL_TRANSACTION to G_BUSINESS_UNIT to table
 New Fields: MATERIAL_TRANSACTION	
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190917g';
  res := update_begin_step(filename, '10.0.0.06');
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
	  'alter table G_BUSINESS_UNIT add MATERIAL_TRANSACTION varchar2(1 char) default ''F''';
	  
	  Execute Immediate
	  'update G_BUSINESS_UNIT set MATERIAL_TRANSACTION = ''F'' where MATERIAL_TRANSACTION is null';
	  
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