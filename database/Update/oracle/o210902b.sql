/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/02/2021
   versions: 10.0.0.16
      issue: TWJ-4543
       desc: Populate all exiting BusinessUnit with server timezoneId
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  
  BusinessUnit varchar2(3 char);
  BusinessUnitPK NUMBER(10,0);
  BusinessUnitRev NUMBER(10,0); 
  CURSOR business_unit_cursor is SELECT BUSINESS_UNIT, BUSINESS_UNIT_REV, G_BUSINESS_UNIT_PK FROM G_BUSINESS_UNIT;
BEGIN
  filename := 'o210902b';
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
		
	  
	  BEGIN
		OPEN business_unit_cursor; 
		LOOP	
			FETCH business_unit_cursor into BusinessUnit, BusinessUnitRev, BusinessUnitPK; 
			EXIT WHEN business_unit_cursor%notfound;	
			DECLARE bu_ext_exists NUMBER := 0;
			BEGIN
				SELECT COUNT(*) INTO bu_ext_exists FROM G_BUSINESS_UNIT_EXT WHERE G_BUSINESS_UNIT_PK = BusinessUnitPK;
				IF (bu_ext_exists = 0) THEN
					INSERT INTO G_BUSINESS_UNIT_EXT (G_BUSINESS_UNIT_PK, BUSINESS_UNIT, BUSINESS_UNIT_REV, TIME_ZONE_ID)
					VALUES(BusinessUnitPK, BusinessUnit, BusinessUnitRev, :timeZoneId);
				END IF;
			END;
		END LOOP;
		CLOSE business_unit_cursor; 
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