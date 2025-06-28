/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 10/25/2022
   versions: 10.0.0.17
      issue: TWJ-8118
       desc: Updated FORCE_UPPER columns with value 'T' IN Q_FIELD table for DISPLAY_KEY ='PARENT_INVENTORY_ITEM_NUMBER'.
*/



DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o221025a';
  res := update_begin_step(filename, '10.0.0.17');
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
	  'UPDATE Q_FIELD SET FORCE_UPPER=''T'' WHERE DISPLAY_KEY =''PARENT_INVENTORY_ITEM_NUMBER''';
	  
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