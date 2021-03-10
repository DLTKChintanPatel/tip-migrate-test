/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K
       date: 03/27/2020
   versions: 10.0.0.11
      issue: 
       desc: Migrate SR Attachments to SR_CRIT_ATTACH
*/

set serveroutput on;

DECLARE
  filename varchar(10);
  res NUMBER;
  oldBusUnit VARCHAR2(3 CHAR);
  lastGroup  NUMBER(10,0);
  lastAtSn  NUMBER(10,0);

  cursor old_attach_cur is
    select attachment_grp, at_sn, business_unit, dmsn, dmsn_business_unit, 
      doc_rev, doc_viewed, filename, proprietary, store_doc, store_file, attachment
    from sr_attachments
    where r_status = 'A'
	and not exists (select 1 From SR_CRIT_ATTACH)
    and not exists (select 1 From SR_GRP_TO_ATTACH)	
    order by business_unit, attachment_grp, at_sn;

BEGIN
  filename := 'o200327b';
  res := update_begin_step(filename, '10.0.0.11');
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
	  oldBusUnit := ' ';

	  FOR rec in old_attach_cur
	  LOOP

		IF oldBusUnit <> ' ' and rec.business_unit <> oldBusUnit THEN
		  insert into z_next_id (table_name, field_name, next_id, business_unit) values ('SR_GRP_TO_ATTACH', 'ATTACHMENT_GRP', lastGroup, oldBusUnit);
		  insert into z_next_id (table_name, field_name, next_id, business_unit) values ('SR_CRIT_ATTACH', 'ATTACHMENT', lastAtSn, oldBusUnit);
		END IF;
		
		oldBusUnit := rec.business_unit;
		lastAtSn := rec.at_sn;
		lastGroup := rec.attachment_grp;
		
		insert into SR_GRP_TO_ATTACH (attachment_grp, at_sn, at_rev, r_status, business_unit) values (rec.attachment_grp, rec.at_sn, 0, 'A', rec.business_unit);
		
		insert into SR_CRIT_ATTACH (at_sn, at_rev, filename, store_file, business_unit, store_doc, dmsn, dmsn_business_unit, doc_rev, doc_viewed, proprietary, attachment)
		  values (rec.at_sn, 0,rec.filename, rec.store_file, rec.business_unit, rec.store_doc, rec.dmsn, rec.dmsn_business_unit, rec.doc_rev, rec.doc_viewed, rec.proprietary, rec.attachment);

	  END LOOP;

	  IF oldBusUnit <> ' ' THEN
	    insert into z_next_id (table_name, field_name, next_id, business_unit) values ('SR_GRP_TO_ATTACH', 'ATTACHMENT_GRP', lastGroup, oldBusUnit);
	    insert into z_next_id (table_name, field_name, next_id, business_unit) values ('SR_CRIT_ATTACH', 'ATTACHMENT', lastAtSn, oldBusUnit);
	  END IF;

       -- ----------------------------------------------------------------------
	   -- This EXECUTE MUST be here to prevent this batch from running again
	   -- ----------------------------------------------------------------------
	   update_end_step(filename);
	   commit;

    END;
  End If;
END;
/
Exit;