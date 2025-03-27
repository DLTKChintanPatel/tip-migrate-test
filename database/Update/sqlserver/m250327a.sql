/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
       date: 27/03/2025
   versions: 10.0.0.19
      issue: 2352694
       desc: Migrate Serial Master Part Certification attachments from G_CRIT_ATTACH to SR_CRIT_ATTACH
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm250327a'
DECLARE @znext_id_cnt int

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.19';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
    
Declare @date DATETIME;

SELECT  @date = su.COMPLETED  from SQL_UPDATE su WHERE UPDATE_FILENAME = 'm240103d';

BEGIN
   DECLARE old_attach_cur CURSOR FOR 
   select DISTINCT  
   G_GRP_TO_ATTACH.ATTACHMENT_GRP, G_CRIT_ATTACH.AT_SN,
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
				and SR_PN_CERT_AUDIT.BUSINESS_UNIT = G_CRIT_ATTACH.BUSINESS_UNIT and SR_PN_CERT_AUDIT.CHANGE_DATE <  @date;
			order by business_unit, attachment_grp, at_sn;
			
			
OPEN old_attach_cur;
	  DECLARE @srPN NUMERIC(10,0);
      DECLARE @attachmentGrp NUMERIC(10,0);
      DECLARE @atSn NUMERIC(10,0);
	  DECLARE @atRev NUMERIC(10,0);
      DECLARE @businessUnit NVARCHAR(3);
      DECLARE @dmsn NUMERIC(10,0);
      DECLARE @dmsnBusUnit NVARCHAR(3);
      DECLARE @docRev NVARCHAR(5);
      DECLARE @docViewed NVARCHAR(1);
      DECLARE @fileName2 NVARCHAR(255);
      DECLARE @proprietary NVARCHAR(1);
      DECLARE @storeDoc NVARCHAR(1);
      DECLARE @storeFile NVARCHAR(1);
     
      DECLARE @oldBusUnit NVARCHAR(3);
      set @oldBusUnit = '';

	  DECLARE @newGroup  NUMERIC(10,0);
	  DECLARE @lastNewGroup  NUMERIC(10,0);
	  DECLARE @lastOldGroup  NUMERIC(10,0);
      DECLARE @newAtSn  NUMERIC(10,0);
		
      
     
     
   FETCH NEXT FROM old_attach_cur INTO 
        @attachmentGrp,
	    @atSn,
		@atRev,
	    @businessUnit,
	    @dmsn,
	    @dmsnBusUnit,
	    @docRev,
	    @docViewed,
	    @fileName2,
	    @proprietary,
	    @storeDoc,
	    @storeFile;

      WHILE @@FETCH_STATUS = 0  
      
      
      BEGIN
	    
      	--insert new z_next_id for each new business unit if there is non
	    IF @businessUnit <> @oldBusUnit
	    BEGIN
		    select @znext_id_cnt = count(1) from z_next_id where table_name = 'SR_GRP_TO_ATTACH' and field_name = 'ATTACHMENT_GRP' and business_unit = @businessUnit;
		  
			if @znext_id_cnt < 1
			BEGIN
				insert into z_next_id (table_name, field_name, next_id, business_unit) values ('SR_GRP_TO_ATTACH', 'ATTACHMENT_GRP', 0, @businessUnit);
			End;
		
			select @znext_id_cnt = count(1) from z_next_id where table_name = 'SR_CRIT_ATTACH' and field_name = 'ATTACHMENT' and business_unit = @businessUnit;
			if @znext_id_cnt < 1
			BEGIN
				insert into z_next_id (table_name, field_name, next_id, business_unit) values ('SR_CRIT_ATTACH', 'ATTACHMENT', 0, @businessUnit);
			End;
	    END;
--	   
--	   
--	   
--	   ----- Handle attachments --------------
--		--Find next at_sn
		set @newAtSn = (select next_id from z_next_id where table_name = 'SR_CRIT_ATTACH' and field_name = 'ATTACHMENT' and business_unit = @businessUnit);
		set @newAtSn = @newAtSn + 1;
		--insert attachment in new table
	    insert into SR_CRIT_ATTACH (at_sn, at_rev, filename, store_file, attachment, business_unit, store_doc, dmsn, dmsn_business_unit, doc_rev, doc_viewed, proprietary)
	      values (@newAtSn, @atRev, @fileName2, @storeFile, (select attachment from G_CRIT_ATTACH where at_sn = @atSn and at_rev = @atRev and business_unit = @businessUnit), @businessUnit, @storeDoc, @dmsn, @dmsnBusUnit, @docRev, @docViewed, @proprietary);
		--update z_next_id with last used numbers
		update z_next_id set next_id = @newAtSn where table_name = 'SR_CRIT_ATTACH' and field_name = 'ATTACHMENT' and business_unit = @businessUnit;
   
--      
--      
--      ----- Handle attachment group --------------
		IF @lastOldGroup = @attachmentGrp and @businessUnit = @oldBusUnit
	    BEGIN
		    set @newGroup = @lastNewGroup;
	    END;
		ELSE
		BEGIN
			--Find next attachmentGrp
			set @newGroup = (select next_id from z_next_id where table_name = 'SR_GRP_TO_ATTACH' and field_name = 'ATTACHMENT_GRP' and business_unit = @businessUnit);
			set @newGroup = @newGroup + 1;
			--update z_next_id with last used numbers
			update z_next_id set next_id = @newGroup where table_name = 'SR_GRP_TO_ATTACH' and field_name = 'ATTACHMENT_GRP' and business_unit = @businessUnit;
			--Update the task code with new attachment group
			update SR_PN_CERT_AUDIT  set PN_CERT_ATTACHMENT_GRP = @newGroup where PN_CERT_ATTACHMENT_GRP = @attachmentGrp and BUSINESS_UNIT = @businessUnit and CHANGE_DATE < @date;
		END;
--	
--      
--   
--      --Insert attachment group to attachment relation
		insert into SR_GRP_TO_ATTACH (attachment_grp, at_sn, at_rev, r_status, business_unit) values (@newGroup, @newAtSn, @atRev, 'A', @businessUnit);
		
		set @oldBusUnit = @businessUnit;
		set @lastNewGroup = @newGroup;
		set @lastOldGroup = @attachmentGrp;
      
      
    FETCH NEXT FROM old_attach_cur INTO 
	      @attachmentGrp,
	      @atSn,
		  @atRev,
	      @businessUnit,
	      @dmsn,
	      @dmsnBusUnit,
	      @docRev,
	      @docViewed,
	      @fileName2,
	      @proprietary,
	      @storeDoc,
	      @storeFile;
	     
	END     
	  
    CLOSE old_attach_cur;

    DEALLOCATE old_attach_cur;
   
   
   WITH MaxRevisions AS (
    SELECT SR_PN_CERT_PK, Max(SR_PN_CERT_AUDIT_PK) AS MaxRevision
    FROM SR_PN_CERT_AUDIT_EXT spcae 
    GROUP BY SR_PN_CERT_PK 
    )

	Update spc set spc.PN_CERT_ATTACHMENT_GRP = spca2.PN_CERT_ATTACHMENT_GRP  from SR_PN_CERT spc 
	Inner join MaxRevisions mr on mr.SR_PN_CERT_PK = spc.SR_PN_CERT_PK 
	Inner join SR_PN_CERT_AUDIT spca2 on mr.MaxRevision = spca2.SR_PN_CERT_AUDIT_PK 
	      
END
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
END
GO
