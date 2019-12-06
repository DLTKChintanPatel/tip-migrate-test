/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 11/19/2019
   versions: 
      issue: 38844
       desc: UPDATE Z_NEXT_ID.NEXT_ID per SR_RECEIVER.SR_RECEIVER_ID


       
*/

--ORACLE


  
  
DECLARE
	cursor bu_list is
		select business_unit, MAX(SR_RECEIVER_ID) as SR_REC_ID
			from SR_RECEIVER
			group by BUSINESS_UNIT;

BEGIN
	FOR rec in bu_list
	LOOP
		IF rec.business_unit <> ' ' THEN
			UPDATE z_next_id SET next_id = rec.SR_REC_ID where z_next_id.table_name = 'SR_RECEIVER' and z_next_id.BUSINESS_UNIT = rec.business_unit;
		END IF;
	END LOOP;
	commit;

END;
  
