/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 06/23/2023
   versions: WEB
      issue: TWJ-9837
       desc: Update SUPPLIER_NUMBER and SUPPLIER_NAME Q_FIELD for SUPPLIER_INFO_GROUP
 New Fields: 
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o230622a';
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
	  'UPDATE Q_FIELD SET FORCE_UPPER = ''F'' WHERE GROUPING_KEY = ''SUPPLIER_INFO_GROUP'' AND DISPLAY_KEY = ''SUPPLIER_NAME'' AND ID = 1 AND FORCE_UPPER = ''T''';
	  
	  Execute Immediate
	  'UPDATE Q_FIELD SET FORCE_UPPER = ''T'' WHERE GROUPING_KEY = ''SUPPLIER_INFO_GROUP'' AND DISPLAY_KEY = ''SUPPLIER_NUMBER'' AND ID = 2 AND FORCE_UPPER = ''F''';  
	  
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