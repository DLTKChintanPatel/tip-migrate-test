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
	x NUMBER:=0;
	cursor bu_list is
		select business_unit, MAX(SR_RECEIVER_ID) as SR_REC_ID
			from SR_RECEIVER
			group by BUSINESS_UNIT;


BEGIN
	FOR rec in bu_list
	LOOP
		IF rec.business_unit <> ' ' THEN
			SELECT nvl((SELECT 1 FROM z_next_id WHERE table_name = 'SR_RECEIVER' and field_name = 'SR_RECEIVER_ID' and BUSINESS_UNIT  = rec.business_unit) , 0) INTO x FROM dual;
			IF(x = 1) THEN
				UPDATE z_next_id SET next_id = rec.SR_REC_ID where z_next_id.table_name = 'SR_RECEIVER' and z_next_id.field_name = 'SR_RECEIVER_ID' and z_next_id.BUSINESS_UNIT = rec.business_unit;
			ELSE
				INSERT INTO z_next_id (table_name, field_name, next_id, business_unit) values ('SR_RECEIVER', 'SR_RECEIVER_ID', rec.SR_REC_ID, rec.business_unit);
			END IF;
		END IF;
	END LOOP;
	commit;

END;
  
