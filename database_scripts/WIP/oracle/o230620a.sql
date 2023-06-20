/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 06/20/2023
   versions: WEB
      issue: TWJ-10231
       desc: Update G_HOST_TABLE_DATES table's value for INVENTORY agent from INVENTORY to INVENTORY_TRANSACTION 
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  BusinessUnit varchar2(3 char);
  CURSOR business_unit_cursor is 
    SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT;
  
BEGIN
  filename := 'o230620a';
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
					UPDATE G_HOST_TABLE_DATES SET TABLE_NAME = 'INVENTORY_TRANSACTION' 
						WHERE TABLE_NAME  = 'INVENTORY' and BUSINESS_UNIT = BusinessUnit;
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