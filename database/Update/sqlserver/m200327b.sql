/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K
       date: 03/27/2020
   versions: 10.0.0.11
      issue: 
       desc: Migrate SR Attachments to SR_CRIT_ATTACH
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200327b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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
        FOR select attachment_grp, at_sn, business_unit, dmsn, dmsn_business_unit, 
		  doc_rev, doc_viewed, filename, proprietary, store_doc, store_file
		  from sr_attachments
		  where r_status = 'A'
		  and not exists (select 1 From SR_CRIT_ATTACH)
          and not exists (select 1 From SR_GRP_TO_ATTACH)			  
		  order by business_unit, attachment_grp, at_sn;
	
      OPEN old_attach_cur;

      DECLARE @attachmentGrp NUMERIC(10,0);
      DECLARE @atSn NUMERIC(10,0);
      DECLARE @businessUnit NVARCHAR(3);
      DECLARE @dmsn NUMERIC(10,0);
      DECLARE @dmsnBusUnit NVARCHAR(3);
      DECLARE @docRev NVARCHAR(5);
      DECLARE @docViewed NVARCHAR(1);
      DECLARE @fileName2 NVARCHAR(255);
      DECLARE @proprietary NVARCHAR(1);
      DECLARE @storeDoc NVARCHAR(1);
      DECLARE @storeFile NVARCHAR(1);

      DECLARE @oldGroup NUMERIC(10,0);

      DECLARE @oldBusUnit NVARCHAR(3);
      set @oldBusUnit = '';
      DECLARE @lastGroup  NUMERIC(10,0);
      DECLARE @lastAtSn  NUMERIC(10,0);

      DECLARE @newAtSn NUMERIC(10,0);

      FETCH NEXT FROM old_attach_cur INTO 
        @attachmentGrp,
	    @atSn,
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
	    IF @businessUnit <> @oldBusUnit and @oldBusUnit <> ''
	    BEGIN
		  insert into z_next_id (table_name, field_name, next_id, business_unit) values ('SR_GRP_TO_ATTACH', 'ATTACHMENT_GRP', @lastGroup, @oldBusUnit);
		  insert into z_next_id (table_name, field_name, next_id, business_unit) values ('SR_CRIT_ATTACH', 'ATTACHMENT', @lastAtSn, @oldBusUnit);
	    END;
	
	    set @oldBusUnit = @businessUnit;
	    set @lastAtSn = @atSn;
	    set @lastGroup = @attachmentGrp;
	
	    insert into SR_GRP_TO_ATTACH (attachment_grp, at_sn, at_rev, r_status, business_unit) values (@attachmentGrp, @atSn, 0, 'A', @businessUnit);
	    insert into SR_CRIT_ATTACH (at_sn, at_rev, filename, store_file, attachment, business_unit, store_doc, dmsn, dmsn_business_unit, doc_rev, doc_viewed, proprietary)
	      values (@atSn, 0, @fileName2, @storeFile, (select attachment from sr_attachments where at_sn = @atSn and business_unit = @businessUnit), @businessUnit, @storeDoc, @dmsn, @dmsnBusUnit, @docRev, @docViewed, @proprietary);
	
	    FETCH NEXT FROM old_attach_cur INTO 
	      @attachmentGrp,
	      @atSn,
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
	
      IF @oldBusUnit <> ''
	  BEGIN
		insert into z_next_id (table_name, field_name, next_id, business_unit) values ('SR_GRP_TO_ATTACH', 'ATTACHMENT_GRP', @lastGroup, @oldBusUnit);
		insert into z_next_id (table_name, field_name, next_id, business_unit) values ('SR_CRIT_ATTACH', 'ATTACHMENT', @lastAtSn, @oldBusUnit);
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