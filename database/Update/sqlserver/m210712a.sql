/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: njp
       date: 07/12/2021
   versions: 10.0.0.16
      issue: TWJ-3262
       desc: Migrate DM Task Code attachments from DM to G
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210712a'
DECLARE @znext_id_cnt int

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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
    BEGIN
	
	  DECLARE old_attach_cur CURSOR
        FOR select G_TASK_CODE.TASK_CODE, DM_GRP_TO_ATTACH.ATTACHMENT_GRP, DM_CRIT_ATTACH.AT_SN, DM_CRIT_ATTACH.AT_REV, DM_CRIT_ATTACH.BUSINESS_UNIT, DM_CRIT_ATTACH.DMSN, DM_CRIT_ATTACH.DMSN_BUSINESS_UNIT, 
					  DM_CRIT_ATTACH.DOC_REV, DM_CRIT_ATTACH.DOC_VIEWED, DM_CRIT_ATTACH.FILENAME, DM_CRIT_ATTACH.PROPRIETARY, DM_CRIT_ATTACH.STORE_DOC, DM_CRIT_ATTACH.STORE_FILE from DM_CRIT_ATTACH
			INNER JOIN DM_GRP_TO_ATTACH on DM_GRP_TO_ATTACH.AT_SN = DM_CRIT_ATTACH.AT_SN 
				and DM_GRP_TO_ATTACH.AT_REV = DM_CRIT_ATTACH.AT_REV 
				and DM_GRP_TO_ATTACH.BUSINESS_UNIT = DM_CRIT_ATTACH.BUSINESS_UNIT 
			INNER JOIN G_TASK_CODE on G_TASK_CODE.ATTACH_GRP_TASK_PLAN = DM_GRP_TO_ATTACH.ATTACHMENT_GRP 
				and G_TASK_CODE.BUSINESS_UNIT = DM_CRIT_ATTACH.BUSINESS_UNIT 
				and G_TASK_CODE.APPLIES_TO_DM = 'T'
				and G_TASK_CODE.DATE_MODIFIED IS NOT NULL
			order by business_unit, attachment_grp, at_sn;


      OPEN old_attach_cur;
	  DECLARE @taskCode NVARCHAR(10);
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
	    @taskCode,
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
		    select @znext_id_cnt = count(1) from z_next_id where table_name = 'G_GRP_TO_ATTACH' and field_name = 'ATTACHMENT_GRP' and business_unit = @businessUnit;
			if @znext_id_cnt < 1
			BEGIN
				insert into z_next_id (table_name, field_name, next_id, business_unit) values ('G_GRP_TO_ATTACH', 'ATTACHMENT_GRP', 0, @businessUnit);
			End;
		
			select @znext_id_cnt = count(1) from z_next_id where table_name = 'G_CRIT_ATTACH' and field_name = 'ATTACHMENT' and business_unit = @businessUnit;
			if @znext_id_cnt < 1
			BEGIN
				insert into z_next_id (table_name, field_name, next_id, business_unit) values ('G_CRIT_ATTACH', 'ATTACHMENT', 0, @businessUnit);
			End;
	    END;
		
		----- Handle attachments --------------
		--Find next at_sn
		set @newAtSn = (select next_id from z_next_id where table_name = 'G_CRIT_ATTACH' and field_name = 'ATTACHMENT' and business_unit = @businessUnit);
		set @newAtSn = @newAtSn + 1;
		--insert attachment in new table
	    insert into G_CRIT_ATTACH (at_sn, at_rev, filename, store_file, attachment, business_unit, store_doc, dmsn, dmsn_business_unit, doc_rev, doc_viewed, proprietary)
	      values (@newAtSn, 0, @fileName2, @storeFile, (select attachment from DM_CRIT_ATTACH where at_sn = @atSn and at_rev = @atRev and business_unit = @businessUnit), @businessUnit, @storeDoc, @dmsn, @dmsnBusUnit, @docRev, @docViewed, @proprietary);
		--update z_next_id with last used numbers
		update z_next_id set next_id = @newAtSn where table_name = 'G_CRIT_ATTACH' and field_name = 'ATTACHMENT' and business_unit = @businessUnit;

		----- Handle attachment group --------------
		IF @lastOldGroup = @attachmentGrp and @businessUnit = @oldBusUnit
	    BEGIN
		    set @newGroup = @lastNewGroup;
	    END;
		ELSE
		BEGIN
			--Find next attachmentGrp
			set @newGroup = (select next_id from z_next_id where table_name = 'G_GRP_TO_ATTACH' and field_name = 'ATTACHMENT_GRP' and business_unit = @businessUnit);
			set @newGroup = @newGroup + 1;
			--update z_next_id with last used numbers
			update z_next_id set next_id = @newGroup where table_name = 'G_GRP_TO_ATTACH' and field_name = 'ATTACHMENT_GRP' and business_unit = @businessUnit;
			--Update the task code with new attachment group
			update G_TASK_CODE set ATTACH_GRP_TASK_PLAN = @newGroup where TASK_CODE = @taskCode and BUSINESS_UNIT = @businessUnit;
		END;
	
		--Insert attachment group to attachment relation
		insert into G_GRP_TO_ATTACH (attachment_grp, at_sn, at_rev, r_status, business_unit) values (@newGroup, @newAtSn, 0, 'A', @businessUnit);
		
		set @oldBusUnit = @businessUnit;
		set @lastNewGroup = @newGroup;
		set @lastOldGroup = @attachmentGrp;
		
	    FETCH NEXT FROM old_attach_cur INTO 
		  @taskCode,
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
      END;

      CLOSE old_attach_cur;

      DEALLOCATE old_attach_cur;
    END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
END
GO