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

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE
  filename varchar(10);
  res NUMBER;
  
	x NUMBER:=0;
	cursor bu_list is
		select business_unit, MAX(SR_RECEIVER_ID) as SR_REC_ID
		from SR_RECEIVER
		group by BUSINESS_UNIT;


BEGIN
  filename := 'o191209b';
  res := update_begin_step(filename, '10.0.0.08');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
	
  Else
    Begin
	
	  FOR rec in bu_list
      LOOP
	    IF rec.business_unit <> ' ' THEN
	      BEGIN
		    SELECT next_id INTO x FROM z_next_id WHERE table_name = 'SR_RECEIVER' and field_name = 'SR_RECEIVER_ID' and BUSINESS_UNIT  = rec.business_unit;

		    UPDATE z_next_id SET next_id = rec.SR_REC_ID where table_name = 'SR_RECEIVER' and field_name = 'SR_RECEIVER_ID' and BUSINESS_UNIT = rec.business_unit;

	      EXCEPTION
		    WHEN NO_DATA_FOUND THEN
		      INSERT INTO z_next_id (table_name, field_name, next_id, business_unit) values ('SR_RECEIVER', 'SR_RECEIVER_ID', rec.SR_REC_ID, rec.business_unit);
	      END;
        END IF;
      END LOOP;

    END;
	update_end_step(filename);
  END IF;
  
  commit;

END;
/
Exit;