/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/14/2020
   versions: 10.0.0.12
   issue: TQ-2316
   desc:  Add ELEMENT_SPEC_DATA field in G_UI_RECORDS_TO_ELEMENTS
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200514d';
  res := update_begin_step(filename, '10.0.0.12');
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
	  'alter table G_UI_RECORDS_TO_ELEMENTS add ELEMENT_SPEC_DATA clob';
	
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  
    end;
  End If;	 
END;
/