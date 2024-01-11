/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/11/2023
   versions: 10.17.1
   issue: 2019372
   desc: If we want to drop index that is already present as primary key constraint then we need to the following
   		1. drop constraints for the target table
   		2. drop index
		3. add primary key constraint (by adding primary key constraint unique index will be automatically added)
		4. add foreign key constraint (if needed)
*/

DECLARE @filename varchar(15)
DECLARE @res int
DECLARE @ex int
DECLARE @cname  NVARCHAR(128)
select @filename = 'm-mis-pk-cons-1'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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
	

	-- AM_TYPE_EXT: DELETE THE CONSTRAINT FIRST  -BEGINS
    
    DECLARE constraint_cur CURSOR
        FOR select o.name constraint_name
        from sys.sysconstraints c 
        join sys.objects o ON o.object_id = c.constid
        where c.id = object_id('AM_TYPE_EXT')
            
    OPEN constraint_cur;
    
    FETCH NEXT FROM constraint_cur INTO @cname;
    
    WHILE @@FETCH_STATUS = 0
    BEGIN
        EXEC('ALTER TABLE AM_TYPE_EXT DROP CONSTRAINT ' + @cname);
    
        FETCH NEXT FROM constraint_cur INTO @cname;
    END;
    
    CLOSE constraint_cur;
    DEALLOCATE constraint_cur;
    -- DELETE THE CONSTRAINT FIRST  -ENDS

    
    set @ex = dbo.indexExists('AM_TYPE_EXT', 'AM_TYPE_PK_PRIMARY');
    if @ex > 0
    begin
        DROP INDEX AM_TYPE_EXT.AM_TYPE_PK_PRIMARY;
    end;

    set @ex = dbo.indexExists('AM_TYPE_EXT', 'AM_TYPE_EXT_PK');
    if @ex > 0
    begin
        DROP INDEX AM_TYPE_EXT.AM_TYPE_EXT_PK;
    end;
    
    Alter table AM_TYPE_EXT ADD CONSTRAINT AM_TYPE_EXT_PK PRIMARY KEY NONCLUSTERED (AM_TYPE_PK);

	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'AM_TYPE_EXT')
		ALTER TABLE AM_TYPE_EXT ADD CONSTRAINT FK_AM_TYPE_EXT FOREIGN KEY (AM_TYPE_PK) REFERENCES AM_TYPE(AM_TYPE_PK);
	------------------------------ END



    -- G_AUTO_LEVEL_EXT: DELETE THE CONSTRAINT FIRST  -BEGINS
    DECLARE constraint_cur CURSOR
        FOR select o.name constraint_name
        from sys.sysconstraints c 
        join sys.objects o ON o.object_id = c.constid
        where c.id = object_id('G_AUTO_LEVEL_EXT')
            
    OPEN constraint_cur;
    
    FETCH NEXT FROM constraint_cur INTO @cname;
    
    WHILE @@FETCH_STATUS = 0
    BEGIN
        EXEC('ALTER TABLE G_AUTO_LEVEL_EXT DROP CONSTRAINT ' + @cname);
    
        FETCH NEXT FROM constraint_cur INTO @cname;
    END;
    
    CLOSE constraint_cur;
    DEALLOCATE constraint_cur;
    -- DELETE THE CONSTRAINT FIRST  -ENDS

    
    set @ex = dbo.indexExists('G_AUTO_LEVEL_EXT', 'G_AUTO_LEVEL_EXT001');
    if @ex > 0
    begin
        DROP INDEX G_AUTO_LEVEL_EXT.G_AUTO_LEVEL_EXT001;
    end;

    set @ex = dbo.indexExists('G_AUTO_LEVEL_EXT', 'G_AUTO_LEVEL_PK');
    if @ex > 0
    begin
        DROP INDEX G_AUTO_LEVEL_EXT.G_AUTO_LEVEL_PK;
    end;

    set @ex = dbo.indexExists('G_AUTO_LEVEL_EXT', 'G_AUTO_LEVEL_EXT_PK');
    if @ex > 0
    begin
        DROP INDEX G_AUTO_LEVEL_EXT.G_AUTO_LEVEL_EXT_PK;
    end;

    Alter table G_AUTO_LEVEL_EXT ADD CONSTRAINT G_AUTO_LEVEL_EXT_PK PRIMARY KEY NONCLUSTERED (G_AUTO_LEVEL_PK);

    -- add foreign key constraints
    IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'G_AUTO_LEVEL_EXT')
		ALTER TABLE G_AUTO_LEVEL_EXT ADD CONSTRAINT FK_G_AUTO_LEVEL_EXT FOREIGN KEY (G_AUTO_LEVEL_PK) REFERENCES G_AUTO_LEVEL(G_AUTO_LEVEL_PK);
	----------------------------------------- END



	-- G_AGENT_LOG: DELETE THE CONSTRAINT FIRST  -BEGINS
    DECLARE constraint_cur CURSOR
        FOR select o.name constraint_name
        from sys.sysconstraints c 
        join sys.objects o ON o.object_id = c.constid
        where c.id = object_id('G_AGENT_LOG')
            
    OPEN constraint_cur;
    
    FETCH NEXT FROM constraint_cur INTO @cname;
    
    WHILE @@FETCH_STATUS = 0
    BEGIN
        EXEC('ALTER TABLE G_AGENT_LOG DROP CONSTRAINT ' + @cname);
    
        FETCH NEXT FROM constraint_cur INTO @cname;
    END;
    
    CLOSE constraint_cur;
    DEALLOCATE constraint_cur;
    -- DELETE THE CONSTRAINT FIRST  -ENDS

    
    set @ex = dbo.indexExists('G_AGENT_LOG', 'G_AGENT_LOG_PK');
    if @ex > 0
    begin
        DROP INDEX G_AGENT_LOG.G_AGENT_LOG_PK;
    end;

    set @ex = dbo.indexExists('G_AGENT_LOG', 'G_AGENT_LOG_ID_PK');
    if @ex > 0
    begin
        DROP INDEX G_AGENT_LOG.G_AGENT_LOG_ID_PK;
    end;
    
    Alter table G_AGENT_LOG ADD CONSTRAINT G_AGENT_LOG_ID_PK PRIMARY KEY NONCLUSTERED (LOG_ID);
	----------------------------------------- END




    -- OP_CRIT_REQ_TOOLS: DELETE THE CONSTRAINT FIRST  -BEGINS
    DECLARE constraint_cur CURSOR
        FOR select o.name constraint_name
        from sys.sysconstraints c 
        join sys.objects o ON o.object_id = c.constid
        where c.id = object_id('OP_CRIT_REQ_TOOLS')
            
    OPEN constraint_cur;
    
    FETCH NEXT FROM constraint_cur INTO @cname;
    
    WHILE @@FETCH_STATUS = 0
    BEGIN
        EXEC('ALTER TABLE OP_CRIT_REQ_TOOLS DROP CONSTRAINT ' + @cname);
    
        FETCH NEXT FROM constraint_cur INTO @cname;
    END;
    
    CLOSE constraint_cur;
    DEALLOCATE constraint_cur;
    -- DELETE THE CONSTRAINT FIRST  -ENDS

    
    set @ex = dbo.indexExists('OP_CRIT_REQ_TOOLS', 'OP_CRIT_REQ_TOOLS_PK');
    if @ex > 0
    begin
        DROP INDEX OP_CRIT_REQ_TOOLS.OP_CRIT_REQ_TOOLS_PK;
    end;

    set @ex = dbo.columnExists('OP_CRIT_REQ_TOOLS', 'OP_CRIT_REQ_TOOLS_Pk');
	if @ex > 0
	begin
		EXEC sp_rename 'OP_CRIT_REQ_TOOLS.OP_CRIT_REQ_TOOLS_Pk', 'OP_CRIT_REQ_TOOLS_PK', 'COLUMN';
	end;
    
    Alter table OP_CRIT_REQ_TOOLS ADD CONSTRAINT OP_CRIT_REQ_TOOLS_PK PRIMARY KEY NONCLUSTERED (OP_CRIT_REQ_TOOLS_PK);
	----------------------------------------- END

	

	-- STG_ALT_ITEM: DELETE THE CONSTRAINT FIRST  -BEGINS
    DECLARE constraint_cur CURSOR
        FOR select o.name constraint_name
        from sys.sysconstraints c 
        join sys.objects o ON o.object_id = c.constid
        where c.id = object_id('STG_ALT_ITEM')
            
    OPEN constraint_cur;
    
    FETCH NEXT FROM constraint_cur INTO @cname;
    
    WHILE @@FETCH_STATUS = 0
    BEGIN
        EXEC('ALTER TABLE STG_ALT_ITEM DROP CONSTRAINT ' + @cname);
    
        FETCH NEXT FROM constraint_cur INTO @cname;
    END;
    
    CLOSE constraint_cur;
    DEALLOCATE constraint_cur;
    -- DELETE THE CONSTRAINT FIRST  -ENDS

    set @ex = dbo.indexExists('STG_ALT_ITEM', 'STG_ALT_ITEM_ID');
    if @ex > 0
    begin
        DROP INDEX STG_ALT_ITEM.STG_ALT_ITEM_ID;
    end;

    
    set @ex = dbo.indexExists('STG_ALT_ITEM', 'STG_ALT_ITEM_PK');
    if @ex > 0
    begin
        DROP INDEX STG_ALT_ITEM.STG_ALT_ITEM_PK;
    end;

    Alter table STG_ALT_ITEM ADD CONSTRAINT STG_ALT_ITEM_PK PRIMARY KEY NONCLUSTERED (STG_ALT_ITEM_ID);
	----------------------------------------- END



    -- STG_PO_LINE_ITEM: DELETE THE CONSTRAINT FIRST  -BEGINS
    DECLARE constraint_cur CURSOR
        FOR select o.name constraint_name
        from sys.sysconstraints c 
        join sys.objects o ON o.object_id = c.constid
        where c.id = object_id('STG_PO_LINE_ITEM')
            
    OPEN constraint_cur;
    
    FETCH NEXT FROM constraint_cur INTO @cname;
    
    WHILE @@FETCH_STATUS = 0
    BEGIN
        EXEC('ALTER TABLE STG_PO_LINE_ITEM DROP CONSTRAINT ' + @cname);
    
        FETCH NEXT FROM constraint_cur INTO @cname;
    END;
    
    CLOSE constraint_cur;
    DEALLOCATE constraint_cur;
    -- DELETE THE CONSTRAINT FIRST  -ENDS

    
    set @ex = dbo.indexExists('STG_PO_LINE_ITEM', 'STG_PO_LINE_ITEME_PK');
    if @ex > 0
    begin
        DROP INDEX STG_PO_LINE_ITEM.STG_PO_LINE_ITEME_PK;
    end;

    set @ex = dbo.indexExists('STG_PO_LINE_ITEM', 'STG_PO_LINE_ITEM_PK');
    if @ex > 0
    begin
        DROP INDEX STG_PO_LINE_ITEM.STG_PO_LINE_ITEM_PK;
    end;

    Alter table STG_PO_LINE_ITEM ADD CONSTRAINT STG_PO_LINE_ITEM_PK PRIMARY KEY NONCLUSTERED (PO_LINE_ITEM_ID);
	----------------------------------------- END


    -- G_CLASS_CODE_EXT: DELETE THE CONSTRAINT FIRST  -BEGINS
    DECLARE constraint_cur CURSOR
        FOR select o.name constraint_name
        from sys.sysconstraints c 
        join sys.objects o ON o.object_id = c.constid
        where c.id = object_id('G_CLASS_CODE_EXT')
            
    OPEN constraint_cur;
    
    FETCH NEXT FROM constraint_cur INTO @cname;
    
    WHILE @@FETCH_STATUS = 0
    BEGIN
        EXEC('ALTER TABLE G_CLASS_CODE_EXT DROP CONSTRAINT ' + @cname);
    
        FETCH NEXT FROM constraint_cur INTO @cname;
    END;
    
    CLOSE constraint_cur;
    DEALLOCATE constraint_cur;
    -- DELETE THE CONSTRAINT FIRST  -ENDS

    
    set @ex = dbo.indexExists('G_CLASS_CODE_EXT', 'G_CLASS_CODE_EXT_PK');
    if @ex > 0
    begin
        DROP INDEX G_CLASS_CODE_EXT.G_CLASS_CODE_EXT_PK;
    end;

    Alter table G_CLASS_CODE_EXT ADD CONSTRAINT G_CLASS_CODE_EXT_PK PRIMARY KEY NONCLUSTERED (G_CLASS_CODE_PK);
	----------------------------------------- END



    -- SN_SPEC_INSTRUCTIONS_EXT: DELETE THE CONSTRAINT FIRST  -BEGINS
    DECLARE constraint_cur CURSOR
        FOR select o.name constraint_name
        from sys.sysconstraints c 
        join sys.objects o ON o.object_id = c.constid
        where c.id = object_id('SN_SPEC_INSTRUCTIONS_EXT')
            
    OPEN constraint_cur;
    
    FETCH NEXT FROM constraint_cur INTO @cname;
    
    WHILE @@FETCH_STATUS = 0
    BEGIN
        EXEC('ALTER TABLE SN_SPEC_INSTRUCTIONS_EXT DROP CONSTRAINT ' + @cname);
    
        FETCH NEXT FROM constraint_cur INTO @cname;
    END;
    
    CLOSE constraint_cur;
    DEALLOCATE constraint_cur;
    -- DELETE THE CONSTRAINT FIRST  -ENDS

    
    set @ex = dbo.indexExists('SN_SPEC_INSTRUCTIONS_EXT', 'SN_SPEC_INSTRUCTIONS_EXT_PK');
    if @ex > 0
    begin
        DROP INDEX SN_SPEC_INSTRUCTIONS_EXT.SN_SPEC_INSTRUCTIONS_EXT_PK;
    end;

    Alter table SN_SPEC_INSTRUCTIONS_EXT ADD CONSTRAINT SN_SPEC_INSTRUCTIONS_EXT_PK PRIMARY KEY NONCLUSTERED (SN_SPEC_INSTRUCTIONS_PK);
	----------------------------------------- END




    -- G_OPERATION_EXT: DELETE THE CONSTRAINT FIRST  -BEGINS
    DECLARE constraint_cur CURSOR
        FOR select o.name constraint_name
        from sys.sysconstraints c 
        join sys.objects o ON o.object_id = c.constid
        where c.id = object_id('G_OPERATION_EXT')
            
    OPEN constraint_cur;
    
    FETCH NEXT FROM constraint_cur INTO @cname;
    
    WHILE @@FETCH_STATUS = 0
    BEGIN
        EXEC('ALTER TABLE G_OPERATION_EXT DROP CONSTRAINT ' + @cname);
    
        FETCH NEXT FROM constraint_cur INTO @cname;
    END;
    
    CLOSE constraint_cur;
    DEALLOCATE constraint_cur;
    -- DELETE THE CONSTRAINT FIRST  -ENDS

    
    set @ex = dbo.indexExists('G_OPERATION_EXT', 'G_OPERATION_EXT_PK');
    if @ex > 0
    begin
        DROP INDEX G_OPERATION_EXT.G_OPERATION_EXT_PK;
    end;

    Alter table G_OPERATION_EXT ADD CONSTRAINT G_OPERATION_EXT_PK PRIMARY KEY NONCLUSTERED (OPERATION_EXT_ID);

	set @ex = dbo.indexExists('G_OPERATION_EXT', 'G_OPERATION_EXT001');
	if @ex < 1
	begin
        CREATE UNIQUE INDEX G_OPERATION_EXT001 ON G_OPERATION_EXT (OPERATION_CODE, REVISION, PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT);
	end;
	----------------------------------------- END


	
	--DATA_SEGMENT_SUP_OVERRIDE
	-- set @ex = dbo.indexExists('DATA_SEGMENT_SUP_OVERRIDE', 'DATA_SEGMENT_SUP_OVERRIDE_PK');
	-- if @ex >= 1
	-- begin
	--     DROP INDEX DATA_SEGMENT_SUP_OVERRIDE_PK ON DATA_SEGMENT_SUP_OVERRIDE;
	-- end;
	-- set @ex = dbo.indexExists('DATA_SEGMENT_SUP_OVERRIDE', 'DATA_SEGMENT_SUP_OVERRIDE_PK');
	-- if @ex < 1
	-- begin
	-- 	CREATE UNIQUE INDEX DATA_SEGMENT_SUP_OVERRIDE_PK ON DATA_SEGMENT_SUP_OVERRIDE ( DATA_SEGMENT_SUP_OVERRIDE_PK );
	-- end;

	
	-- --G_SN_TRANSACTIONS
	-- set @ex = dbo.indexExists('G_SN_TRANSACTIONS', 'G_SN_TRANSACTIONS_PK');
	-- if @ex >= 1
	-- begin
	--     DROP INDEX G_SN_TRANSACTIONS_PK ON G_SN_TRANSACTIONS;
	-- end;
	-- set @ex = dbo.indexExists('G_SN_TRANSACTIONS', 'G_SN_TRANSACTIONS_PK');
	-- if @ex < 1
	-- begin
	-- 	CREATE UNIQUE INDEX G_SN_TRANSACTIONS_PK ON G_SN_TRANSACTIONS ( G_SN_TRANSACTIONS_PK );
	-- end;
	
	
	-- --OP_CRIT_REQ_TOOLS
	-- set @ex = dbo.indexExists('OP_CRIT_REQ_TOOLS', 'OP_CRIT_REQ_TOOLS_PK');
	-- if @ex > 0
	-- begin
	--     DROP INDEX OP_CRIT_REQ_TOOLS_PK ON OP_CRIT_REQ_TOOLS;
	-- end;
	-- set @ex = dbo.indexExists('OP_CRIT_REQ_TOOLS', 'OP_CRIT_REQ_TOOLS_PK');
    -- if @ex < 1
    -- begin
	-- 	CREATE  INDEX OP_CRIT_REQ_TOOLS_PK ON OP_CRIT_REQ_TOOLS ( OP_CRIT_REQ_TOOLS_PK );
    -- end;
	

   
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go