/*
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: njp
       date: 07/12/2021
   versions: 10.0.0.16
      issue: TWJ-3262
       desc: Migrate DM Task Code attachments from DM to G
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  oldBusUnit VARCHAR2(3 CHAR);
  newGroup  NUMBER(10,0);
  newAtSn  NUMBER(10,0);
  lastNewGroup  NUMBER(10,0);
  lastOldGroup  NUMBER(10,0);
  znext_id_cnt NUMBER;
  
  cursor old_attach_cur is
    select G_TASK_CODE.TASK_CODE, DM_GRP_TO_ATTACH.ATTACHMENT_GRP, DM_CRIT_ATTACH.AT_SN, DM_CRIT_ATTACH.AT_REV, DM_CRIT_ATTACH.BUSINESS_UNIT, DM_CRIT_ATTACH.DMSN, DM_CRIT_ATTACH.DMSN_BUSINESS_UNIT, 
					  DM_CRIT_ATTACH.DOC_REV, DM_CRIT_ATTACH.DOC_VIEWED, DM_CRIT_ATTACH.FILENAME, DM_CRIT_ATTACH.PROPRIETARY, DM_CRIT_ATTACH.STORE_DOC, DM_CRIT_ATTACH.STORE_FILE from DM_CRIT_ATTACH
			INNER JOIN DM_GRP_TO_ATTACH on DM_GRP_TO_ATTACH.AT_SN = DM_CRIT_ATTACH.AT_SN 
				and DM_GRP_TO_ATTACH.AT_REV = DM_CRIT_ATTACH.AT_REV 
				and DM_GRP_TO_ATTACH.BUSINESS_UNIT = DM_CRIT_ATTACH.BUSINESS_UNIT 
			INNER JOIN G_TASK_CODE on G_TASK_CODE.ATTACH_GRP_TASK_PLAN = DM_GRP_TO_ATTACH.ATTACHMENT_GRP 
				and G_TASK_CODE.BUSINESS_UNIT = DM_CRIT_ATTACH.BUSINESS_UNIT 
				and G_TASK_CODE.APPLIES_TO_DM = 'T'
				and G_TASK_CODE.DATE_MODIFIED IS NOT NULL
			order by business_unit, attachment_grp, at_sn;

BEGIN
  filename := 'o210712a';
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
	  oldBusUnit := ' ';

	  FOR rec in old_attach_cur
	  LOOP

		--insert new z_next_id for each new business unit if there is non
		IF rec.business_unit <> oldBusUnit THEN
			select count(1) into znext_id_cnt from z_next_id where table_name = 'G_GRP_TO_ATTACH' and field_name = 'ATTACHMENT_GRP' and business_unit = rec.business_unit;
			if znext_id_cnt < 1 then
				insert into z_next_id (table_name, field_name, next_id, business_unit) values ('G_GRP_TO_ATTACH', 'ATTACHMENT_GRP', 0, rec.business_unit);
			end if;
      
			select count(1) into znext_id_cnt from z_next_id where table_name = 'G_CRIT_ATTACH' and field_name = 'ATTACHMENT' and business_unit = rec.business_unit;
			if znext_id_cnt < 1 then
				insert into z_next_id (table_name, field_name, next_id, business_unit) values ('G_CRIT_ATTACH', 'ATTACHMENT', 0, rec.business_unit);
			end if;  
		END IF;
		
		
		---------- Handle attachments ------------
		--Find next at_sn
		select next_id into newAtSn from z_next_id where table_name = 'G_CRIT_ATTACH' and field_name = 'ATTACHMENT' and business_unit = rec.business_unit;
		newAtSn := newAtSn + 1;
		
		--insert attachment in new table
	    insert into G_CRIT_ATTACH (at_sn, at_rev, filename, store_file, attachment, business_unit, store_doc, dmsn, dmsn_business_unit, doc_rev, doc_viewed, proprietary)
	      values (newAtSn, 0, rec.filename, rec.store_file, (select attachment from DM_CRIT_ATTACH where at_sn = rec.at_sn and at_rev = rec.at_rev and business_unit = rec.business_unit), rec.business_unit, rec.store_doc, rec.dmsn, rec.dmsn_business_unit, rec.doc_rev, rec.doc_viewed, rec.proprietary);
		--update z_next_id with last used numbers
		update z_next_id set next_id = newAtSn where table_name = 'G_CRIT_ATTACH' and field_name = 'ATTACHMENT' and business_unit = rec.business_unit;
		
		
		if lastOldGroup = rec.attachment_grp and rec.business_unit = oldBusUnit then
			Begin
				newGroup := lastNewGroup;
			End;
		else 
			Begin
				--Find next attachmentGrp
				select next_id into newGroup from z_next_id where table_name = 'G_GRP_TO_ATTACH' and field_name = 'ATTACHMENT_GRP' and business_unit = rec.business_unit;
				newGroup := newGroup + 1;
				--update z_next_id with last used numbers
				update z_next_id set next_id = newGroup where table_name = 'G_GRP_TO_ATTACH' and field_name = 'ATTACHMENT_GRP' and business_unit = rec.business_unit;
				--Update the task code with new attachment group
				update G_TASK_CODE set ATTACH_GRP_TASK_PLAN = newGroup where TASK_CODE = rec.task_code and BUSINESS_UNIT = rec.business_unit;
			End;
		end if;
    
		--Insert attachment group to attachment relation
	    insert into G_GRP_TO_ATTACH (attachment_grp, at_sn, at_rev, r_status, business_unit) values (newGroup, newAtSn, 0, 'A', rec.business_unit);
		
		oldBusUnit := rec.business_unit;
		lastNewGroup := newGroup;
		lastOldGroup := rec.attachment_grp;
    END LOOP;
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