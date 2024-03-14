/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/24/2020
   versions: 10.0.0.14
      issue: TWJ-532
       desc: Update display name for cage code and duns number for supplier master in Q_FIELD
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200724a';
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
	  'UPDATE Q_FIELD SET DISPLAY_KEY = ''ENTID_UN_DUNS'' WHERE ID = 15';
	  
	  Execute Immediate
	  'UPDATE Q_FIELD SET DISPLAY_KEY = ''ENTID_D_CAGE_CODE'' WHERE ID = 16';
	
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