/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis.
   date: 06/30/2021
   versions: 10.0.0.16
   issue: TWJ-1454
   desc: Fix SAP interface option for All businessUnit
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  BusinessUnit varchar2(3 char);
  CURSOR business_unit_cursor is 
    SELECT DISTINCT BUSINESS_UNIT FROM G_HOST_INFO;
BEGIN
  filename := 'o210630b';
  res := update_begin_step(filename, '10.0.0.16');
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

	   Execute Immediate 'DELETE FROM G_HOST_INFO WHERE MRP_TYPE = ''SAP''';
	
	   OPEN business_unit_cursor; 
	   LOOP 
	   FETCH business_unit_cursor into BusinessUnit; 
		  EXIT WHEN business_unit_cursor%notfound;
		  BEGIN
			INSERT INTO G_HOST_INFO(MRP_TYPE, MRP_VERSION, BUSINESS_UNIT) VALUES ('SAP', 'S/4 HANA - 1909 Cloud', BusinessUnit);
			INSERT INTO G_HOST_INFO(MRP_TYPE, MRP_VERSION, BUSINESS_UNIT) VALUES ('SAP', 'ECC6.0-EhP7', BusinessUnit);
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