/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: njp
   date: 02/08/2022
   versions: 10.0.0.17
   issue: TWJ-3503
   desc: Add new D365 version
*/

set define off;

DECLARE 
  filename varchar(10);
  res NUMBER;
  BusinessUnit varchar2(3 char);
  CURSOR business_unit_cursor is 
    SELECT DISTINCT BUSINESS_UNIT FROM G_HOST_INFO;
BEGIN
  filename := 'o220208a';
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

	   OPEN business_unit_cursor; 
	   LOOP 
	   FETCH business_unit_cursor into BusinessUnit; 
		  EXIT WHEN business_unit_cursor%notfound;
		  BEGIN
		  
			BEGIN
				INSERT INTO G_HOST_INFO(MRP_TYPE, MRP_VERSION, BUSINESS_UNIT) VALUES ('D365', 'Finance & Operations', BusinessUnit);
			EXCEPTION
				WHEN DUP_VAL_ON_INDEX THEN
				  NULL;
			END;
			
		  END;
	   END LOOP; 
	   CLOSE business_unit_cursor;  
	  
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