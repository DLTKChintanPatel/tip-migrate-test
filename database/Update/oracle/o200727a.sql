/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/27/2020
   versions: 10.0.0.14
      issue: TWJ-362
       desc: Increase length of PART_REVISION fields in STG_ALT
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200727a';
  res := update_begin_step(filename, '10.0.0.14');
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
		'ALTER TABLE STG_ALT_ITEM MODIFY SUPPLIER_PART_REV VARCHAR2(20 CHAR)';
		
		Execute Immediate
		'ALTER TABLE STG_ALT_ITEM MODIFY MFG_PART_REV VARCHAR2(20 CHAR)';
	  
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