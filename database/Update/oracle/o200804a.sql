/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 08/04/2020
   versions: 10.0.0.14
      issue: TWJ-833
       desc: When searching for a Asset Status the dropdown should include the Asset Status Description
*/

set serveroutput on;
DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200804a';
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
		execute immediate 
		'UPDATE Q_OP_GROUP SET QUERY = ''select gt_status_code as "VAL", status_desc as "NAME" from gt_status where business_unit in ( :buList ) and r_status = ''''A'''''' WHERE NAME = ''gtStatCode''';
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