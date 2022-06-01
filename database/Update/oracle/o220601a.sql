/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 06/01/2022
   versions: 10.0.0.17
      issue: TWJ-8034
       desc: Updating TIME_ZONE_ID of G_INTERFACE_PROFILE to Business Unit time zone in place of UTC
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  
BEGIN
  filename := 'o220601a';
  res := update_BEGIN_step(filename, '10.0.0.17');
  IF res = 1 then
    BEGIN
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    END;
  Else
    BEGIN
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------

		DECLARE
			CURSOR PROFILE_NAMES IS SELECT PROFILE_NAME FROM G_INTERFACE_PROFILE WHERE MRP_TYPE = 'TIPQA' AND TIME_ZONE_ID = 'UTC';
			
		BEGIN
			FOR REC IN PROFILE_NAMES
			LOOP
				UPDATE G_INTERFACE_PROFILE SET TIME_ZONE_ID = (
					SELECT buext.TIME_ZONE_ID FROM G_BUSINESS_UNIT_EXT buext
					WHERE buext.BUSINESS_UNIT_REV = (SELECT MAX(buext2.BUSINESS_UNIT_REV) FROM G_BUSINESS_UNIT_EXT buext2 WHERE buext2.BUSINESS_UNIT = buext.BUSINESS_UNIT)
					and buext.BUSINESS_UNIT = (SELECT BUSINESS_UNIT FROM G_INTERFACE_PROFILE_BU WHERE PROFILE_NAME = REC.PROFILE_NAME)
				)
				WHERE PROFILE_NAME = REC.PROFILE_NAME;
			END LOOP;
		END;

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_END_step(filename);
	  commit;
	  
    END;
  END IF;	 
END;
/

Exit;