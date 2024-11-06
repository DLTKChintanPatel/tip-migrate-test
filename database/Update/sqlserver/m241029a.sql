/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 10/29/2024
   versions: 10.19
   issue: 2059249
   desc: script to add indexes
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @cname  NVARCHAR(128)
select @filename = 'm241029a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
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
	
	--G_ITEM_MASTER_EXT_AUDIT
	set @ex = dbo.indexExists('G_ITEM_MASTER_EXT_AUDIT', 'G_ITEM_MASTER_EXT_AUDIT0001');
	if @ex >= 1
	begin
	    DROP INDEX G_ITEM_MASTER_EXT_AUDIT0001 ON G_ITEM_MASTER_EXT_AUDIT;
	end;
	set @ex = dbo.indexExists('G_ITEM_MASTER_EXT_AUDIT', 'G_ITEM_MASTER_EXT_AUDIT001');
    if @ex < 1
    begin
        CREATE UNIQUE INDEX G_ITEM_MASTER_EXT_AUDIT001 ON G_ITEM_MASTER_EXT_AUDIT (G_ITEM_MASTER_AUDIT_PK);
    end;
	
	set @ex = dbo.indexExists('G_ITEM_MASTER_EXT_AUDIT', 'G_ITEM_MASTER_EXT_AUDIT0002');
	if @ex >= 1
	begin
	    DROP INDEX G_ITEM_MASTER_EXT_AUDIT0002 ON G_ITEM_MASTER_EXT_AUDIT;
	end;
	set @ex = dbo.indexExists('G_ITEM_MASTER_EXT_AUDIT', 'G_ITEM_MASTER_EXT_AUDIT002');
    if @ex < 1
    begin
        CREATE INDEX G_ITEM_MASTER_EXT_AUDIT002 ON G_ITEM_MASTER_EXT_AUDIT (PART_NUMBER, BUSINESS_UNIT);
    end;


    -- NC_GENERIC_POP13: DELETE THE CONSTRAINT FIRST  -BEGINS
    DECLARE constraint_cur CURSOR
        FOR select o.name constraint_name
        from sys.sysconstraints c 
        join sys.objects o ON o.object_id = c.constid
        where c.id = object_id('NC_GENERIC_POP13')
        and o.type = 'PK'
            
    OPEN constraint_cur;
    
    FETCH NEXT FROM constraint_cur INTO @cname;
    
    WHILE @@FETCH_STATUS = 0
    BEGIN
        EXEC('ALTER TABLE NC_GENERIC_POP13 DROP CONSTRAINT ' + @cname);
    
        FETCH NEXT FROM constraint_cur INTO @cname;
    END;
    
    CLOSE constraint_cur;
    DEALLOCATE constraint_cur;
    -- DELETE THE CONSTRAINT FIRST  -ENDS

    
    set @ex = dbo.indexExists('NC_GENERIC_POP13', 'NC_GENERIC_POP13_PK');
    if @ex > 0
    begin
        DROP INDEX NC_GENERIC_POP13.NC_GENERIC_POP13_PK;
    end;

    ALTER TABLE NC_GENERIC_POP13 ADD CONSTRAINT NC_GENERIC_POP13_PK PRIMARY KEY (NC_GENERIC_POP13_PK);


    -- NC_GENERIC_POP13_HIST: DELETE THE CONSTRAINT FIRST  -BEGINS
    DECLARE constraint_cur CURSOR
        FOR select o.name constraint_name
        from sys.sysconstraints c 
        join sys.objects o ON o.object_id = c.constid
        where c.id = object_id('NC_GENERIC_POP13_HIST')
        and o.type = 'PK'
            
    OPEN constraint_cur;
    
    FETCH NEXT FROM constraint_cur INTO @cname;
    
    WHILE @@FETCH_STATUS = 0
    BEGIN
        EXEC('ALTER TABLE NC_GENERIC_POP13_HIST DROP CONSTRAINT ' + @cname);
    
        FETCH NEXT FROM constraint_cur INTO @cname;
    END;
    
    CLOSE constraint_cur;
    DEALLOCATE constraint_cur;
    -- DELETE THE CONSTRAINT FIRST  -ENDS

    
    set @ex = dbo.indexExists('NC_GENERIC_POP13_HIST', 'NC_GENERIC_POP13_HIST_PK');
    if @ex > 0
    begin
        DROP INDEX NC_GENERIC_POP13_HIST.NC_GENERIC_POP13_HIST_PK;
    end;

    ALTER TABLE NC_GENERIC_POP13_HIST ADD CONSTRAINT NC_GENERIC_POP13_HIST_PK PRIMARY KEY (NC_GENERIC_POP13_HIST_PK);
    
    
    
    -- NC_PD_POPUP: DELETE THE CONSTRAINT FIRST  -BEGINS
    DECLARE constraint_cur CURSOR
        FOR select o.name constraint_name
        from sys.sysconstraints c 
        join sys.objects o ON o.object_id = c.constid
        where c.id = object_id('NC_PD_POPUP')
        and o.type = 'PK'
            
    OPEN constraint_cur;
    
    FETCH NEXT FROM constraint_cur INTO @cname;
    
    WHILE @@FETCH_STATUS = 0
    BEGIN
        EXEC('ALTER TABLE NC_PD_POPUP DROP CONSTRAINT ' + @cname);
    
        FETCH NEXT FROM constraint_cur INTO @cname;
    END;
    
    CLOSE constraint_cur;
    DEALLOCATE constraint_cur;
    -- DELETE THE CONSTRAINT FIRST  -ENDS

    
    set @ex = dbo.indexExists('NC_PD_POPUP', 'NC_PD_POPUP_PK');
    if @ex > 0
    begin
        DROP INDEX NC_PD_POPUP.NC_PD_POPUP_PK;
    end;

    ALTER TABLE NC_PD_POPUP ADD CONSTRAINT NC_PD_POPUP_PK PRIMARY KEY (NC_PD_POPUP_PK);


    -- NC_GENERIC_POP5: DELETE THE CONSTRAINT FIRST  -BEGINS
    DECLARE constraint_cur CURSOR
        FOR select o.name constraint_name
        from sys.sysconstraints c 
        join sys.objects o ON o.object_id = c.constid
        where c.id = object_id('NC_GENERIC_POP5')
        and o.type = 'PK'
            
    OPEN constraint_cur;
    
    FETCH NEXT FROM constraint_cur INTO @cname;
    
    WHILE @@FETCH_STATUS = 0
    BEGIN
        EXEC('ALTER TABLE NC_GENERIC_POP5 DROP CONSTRAINT ' + @cname);
    
        FETCH NEXT FROM constraint_cur INTO @cname;
    END;
    
    CLOSE constraint_cur;
    DEALLOCATE constraint_cur;
    -- DELETE THE CONSTRAINT FIRST  -ENDS

    
    set @ex = dbo.indexExists('NC_GENERIC_POP5', 'NC_GENERIC_POP5_PK');
    if @ex > 0
    begin
        DROP INDEX NC_GENERIC_POP5.NC_GENERIC_POP5_PK;
    end;

    ALTER TABLE NC_GENERIC_POP5 ADD CONSTRAINT NC_GENERIC_POP5_PK PRIMARY KEY (NC_GENERIC_POP5_PK);


    
   
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go