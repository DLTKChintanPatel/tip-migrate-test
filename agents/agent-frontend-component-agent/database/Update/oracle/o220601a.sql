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
			CURSOR PROFILE_NAMES IS 
			SELECT gip.PROFILE_NAME, gbuext.TIME_ZONE_ID
			FROM G_INTERFACE_PROFILE gip 
				INNER JOIN G_INTERFACE_PROFILE_BU gipb ON gip.PROFILE_NAME = gipb.PROFILE_NAME
				INNER JOIN G_BUSINESS_UNIT_EXT gbuext ON gipb.BUSINESS_UNIT = gbuext.BUSINESS_UNIT
			WHERE gip.MRP_TYPE = 'TIPQA' 
				AND gip.TIME_ZONE_ID = 'UTC'
				AND gbuext.BUSINESS_UNIT_REV = (SELECT MAX(buext2.BUSINESS_UNIT_REV) 
												FROM G_BUSINESS_UNIT_EXT buext2 
												WHERE buext2.BUSINESS_UNIT = gbuext.BUSINESS_UNIT);
			
		BEGIN
			FOR REC IN PROFILE_NAMES
			LOOP
				
				BEGIN
					UPDATE G_INTERFACE_PROFILE SET TIME_ZONE_ID = REC.TIME_ZONE_ID
					WHERE PROFILE_NAME = REC.PROFILE_NAME;
				END;
				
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