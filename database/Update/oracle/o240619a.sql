/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 06/19/2024
   versions: 10.18.2
   issue: 2134097
   desc: Delete Child Business unit's default defect code 0.

*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);  
BEGIN
  filename := 'o240619a';
  res := update_begin_step(filename, '10.18.2');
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
      BEGIN
        EXECUTE IMMEDIATE
        'DELETE FROM G_DEFECT_CODES WHERE DEFECT_CODE = ''0'' AND BUSINESS_UNIT IN 
			(SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT WHERE BUSINESS_UNIT <> PARENT_BU AND PARENT_BU IS NOT NULL)';
      END;
	  
	  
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