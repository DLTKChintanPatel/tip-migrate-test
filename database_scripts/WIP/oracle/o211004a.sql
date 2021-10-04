/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/04/2021
   versions: WEB
      issue: TWJ-5637
       desc: Updating PARENT_BU for G_BUSINESS_UNIT which are null or empty
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  snSetupPk NUMBER;
  BusinessUnit varchar2(3 char);
  zNextId NUMBER;
   
  CURSOR business_unit_cursor is 
    SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT WHERE PARENT_BU IS NULL OR PARENT_BU = '';
BEGIN
  filename := 'o211004a';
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
	  OPEN business_unit_cursor; 
	   LOOP 
	   FETCH business_unit_cursor into BusinessUnit; 
		  EXIT WHEN business_unit_cursor%notfound;    
		 
		
		BEGIN
        	UPDATE G_BUSINESS_UNIT
            SET
            PARENT_BU = BusinessUnit
            WHERE
            BUSINESS_UNIT = BusinessUnit;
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