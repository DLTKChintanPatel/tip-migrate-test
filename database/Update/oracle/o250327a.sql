/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
       date: 03/27/2025
   versions: 10.0.0.19
      issue: 2352694
       desc: Migrate Serial Master Part Certification attachments from G_CRIT_ATTACH to SR_CRIT_ATTACH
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
    SELECT DISTINCT   
   G_GRP_TO_ATTACH.ATTACHMENT_GRP , G_CRIT_ATTACH.AT_SN,
   G_CRIT_ATTACH.AT_REV, G_CRIT_ATTACH.BUSINESS_UNIT, 
   G_CRIT_ATTACH.DMSN ,G_CRIT_ATTACH.DMSN_BUSINESS_UNIT,
   G_CRIT_ATTACH.DOC_REV, G_CRIT_ATTACH.DOC_VIEWED,
   G_CRIT_ATTACH.FILENAME, G_CRIT_ATTACH.PROPRIETARY,
   G_CRIT_ATTACH.STORE_DOC, G_CRIT_ATTACH.STORE_FILE 

   from G_CRIT_ATTACH
			INNER JOIN G_GRP_TO_ATTACH on G_GRP_TO_ATTACH.AT_SN = G_CRIT_ATTACH.AT_SN 
				and G_GRP_TO_ATTACH.AT_REV = G_CRIT_ATTACH.AT_REV 
				and G_GRP_TO_ATTACH.BUSINESS_UNIT = G_CRIT_ATTACH.BUSINESS_UNIT 
			INNER JOIN SR_PN_CERT_AUDIT  on SR_PN_CERT_AUDIT.PN_CERT_ATTACHMENT_GRP = G_GRP_TO_ATTACH.ATTACHMENT_GRP 
				and SR_PN_CERT_AUDIT.BUSINESS_UNIT = G_CRIT_ATTACH.BUSINESS_UNIT
                and SR_PN_CERT_AUDIT.CHANGE_DATE < (Select COMPLETED from SQL_UPDATE where UPDATE_FILENAME = 'o240103d')
			ORDER by G_CRIT_ATTACH.BUSINESS_UNIT, G_CRIT_ATTACH.AT_SN, G_CRIT_ATTACH.AT_REV;

BEGIN
  filename := 'o250327a';
  res := update_begin_step(filename, '10.0.0.19');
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
			select count(1) into znext_id_cnt from z_next_id where table_name = 'SR_GRP_TO_ATTACH' and field_name = 'ATTACHMENT_GRP' and business_unit = rec.business_unit;
			if znext_id_cnt < 1 then
				insert into z_next_id (table_name, field_name, next_id, business_unit) values ('SR_GRP_TO_ATTACH', 'ATTACHMENT_GRP', 0, rec.business_unit);
			end if;
      
			select count(1) into znext_id_cnt from z_next_id where table_name = 'SR_CRIT_ATTACH' and field_name = 'ATTACHMENT' and business_unit = rec.business_unit;
			if znext_id_cnt < 1 then
				insert into z_next_id (table_name, field_name, next_id, business_unit) values ('SR_CRIT_ATTACH', 'ATTACHMENT', 0, rec.business_unit);
			end if;  
		END IF;
		
		
		---------- Handle attachments ------------
		--Find next at_sn
		select next_id into newAtSn from z_next_id where table_name = 'SR_CRIT_ATTACH' and field_name = 'ATTACHMENT' and business_unit = rec.business_unit;
		newAtSn := newAtSn + 1;
		
		--insert attachment in new table
	    insert into SR_CRIT_ATTACH (at_sn, at_rev, filename, store_file, attachment, business_unit, store_doc, dmsn, dmsn_business_unit, doc_rev, doc_viewed, proprietary)
	      values (newAtSn, rec.at_rev, rec.filename, rec.store_file, (select attachment from G_CRIT_ATTACH where at_sn = rec.at_sn and at_rev = rec.at_rev and business_unit = rec.business_unit), rec.business_unit, rec.store_doc, rec.dmsn, rec.dmsn_business_unit, rec.doc_rev, rec.doc_viewed, rec.proprietary);
		--update z_next_id with last used numbers
		update z_next_id set next_id = newAtSn where table_name = 'SR_CRIT_ATTACH' and field_name = 'ATTACHMENT' and business_unit = rec.business_unit;
		
		
		if lastOldGroup = rec.attachment_grp and rec.business_unit = oldBusUnit then
			Begin
				newGroup := lastNewGroup;
			End;
		else 
			Begin
				--Find next attachmentGrp
				select next_id into newGroup from z_next_id where table_name = 'SR_GRP_TO_ATTACH' and field_name = 'ATTACHMENT_GRP' and business_unit = rec.business_unit;
				newGroup := newGroup + 1;
				--update z_next_id with last used numbers
				update z_next_id set next_id = newGroup where table_name = 'SR_GRP_TO_ATTACH' and field_name = 'ATTACHMENT_GRP' and business_unit = rec.business_unit;
				--Update the task code with new attachment group
				update SR_PN_CERT_AUDIT set PN_CERT_ATTACHMENT_GRP = newGroup where PN_CERT_ATTACHMENT_GRP = rec.attachment_grp   and BUSINESS_UNIT = rec.business_unit
                and SR_PN_CERT_AUDIT.CHANGE_DATE < (Select COMPLETED from SQL_UPDATE where UPDATE_FILENAME = 'o240103d');
			End;
		end if;
		
    
		--Insert attachment group to attachment relation
	    insert into SR_GRP_TO_ATTACH (attachment_grp, at_sn, at_rev, r_status, business_unit) values (newGroup, newAtSn, rec.at_rev, 'A', rec.business_unit);
		
		oldBusUnit := rec.business_unit;
		lastNewGroup := newGroup;
		lastOldGroup := rec.attachment_grp;
    END LOOP;

       UPDATE (
    WITH MaxRevisions AS (
        SELECT SR_PN_CERT_PK, Max(SR_PN_CERT_AUDIT_PK) AS MaxRevision
        FROM SR_PN_CERT_AUDIT_EXT spcae 
        GROUP BY SR_PN_CERT_PK 
    )

    SELECT spca2.PN_CERT_ATTACHMENT_GRP AS newAttachmentGrp, spc.PN_CERT_ATTACHMENT_GRP AS oldAttachmentGrp from SR_PN_CERT spc 
    Inner join MaxRevisions mr on mr.SR_PN_CERT_PK = spc.SR_PN_CERT_PK 
    Inner join SR_PN_CERT_AUDIT spca2 on mr.MaxRevision = spca2.SR_PN_CERT_AUDIT_PK) t SET t.oldAttachmentGrp = t.newAttachmentGrp; 
    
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