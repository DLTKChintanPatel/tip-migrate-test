/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   mods by: Enosis
   date: 08/03/2023
   versions: 10.0.0.17
   issue: TWJ-11148
   desc:  DROP CM_PROCESS_REPORT1, PK_GT_STOCK_ROOM_EXT, STG_PO_DISTRIBUTIONS001, AM_PROCESS_TO_CRIT_HIST001, GSERIALASSIGN003, GSERIALASSIGN004, GSERIALASSIGN005, GSERIALASSIGN006 index and add indices 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm230803a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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


    -- DELETE THE CONSTRAINT FIRST  -BEGINS
    DECLARE @cname  NVARCHAR(128);
    DECLARE constraint_cur CURSOR
        FOR select o.name constraint_name
        from sys.sysconstraints c 
        join sys.objects o ON o.object_id = c.constid
        where c.id = object_id('GT_STOCK_ROOM_EXT')
            
    OPEN constraint_cur;
    
    FETCH NEXT FROM constraint_cur INTO @cname;
    
    WHILE @@FETCH_STATUS = 0
    BEGIN
        EXEC('ALTER TABLE GT_STOCK_ROOM_EXT DROP CONSTRAINT ' + @cname);
    
        FETCH NEXT FROM constraint_cur INTO @cname;
    END;
    
    CLOSE constraint_cur;
    DEALLOCATE constraint_cur;
    -- DELETE THE CONSTRAINT FIRST  -ENDS

    
    set @ex = dbo.indexExists('GT_STOCK_ROOM_EXT', 'PK_GT_STOCK_ROOM_EXT');
    if @ex > 0
    begin
        DROP INDEX GT_STOCK_ROOM_EXT.PK_GT_STOCK_ROOM_EXT;
    end;
    
    Alter table GT_STOCK_ROOM_EXT ADD CONSTRAINT GT_STOCK_ROOM_EXT_PK PRIMARY KEY NONCLUSTERED (BUSINESS_UNIT, STOCK_ROOM);
    
    set @ex = dbo.indexExists('GT_STOCK_ROOM_EXT', 'GT_STOCK_ROOM_EXT_PK');
    if @ex < 1
    begin
        CREATE UNIQUE INDEX GT_STOCK_ROOM_EXT_PK ON GT_STOCK_ROOM_EXT (BUSINESS_UNIT, STOCK_ROOM);
    end;

	set @ex = dbo.indexExists('CM_PROCESS_REPORT', 'CM_PROCESS_REPORT1');
	if @ex > 0
	begin
	    DROP INDEX CM_PROCESS_REPORT.CM_PROCESS_REPORT1;
	end;

    set @ex = dbo.indexExists('STG_PO_DISTRIBUTIONS', 'STG_PO_DISTRIBUTIONS001');
	if @ex > 0
	begin
	    DROP INDEX STG_PO_DISTRIBUTIONS.STG_PO_DISTRIBUTIONS001;
	end;

    set @ex = dbo.indexExists('AM_PROCESS_TO_CRIT', 'AM_PROCESS_TO_CRIT_HIST001');
	if @ex > 0
	begin
	    DROP INDEX AM_PROCESS_TO_CRIT.AM_PROCESS_TO_CRIT_HIST001;
	end;

    set @ex = dbo.indexExists('G_SERIAL_ASSIGN', 'GSERIALASSIGN003');
	if @ex > 0
	begin
	    DROP INDEX G_SERIAL_ASSIGN.GSERIALASSIGN003;
	end;

    set @ex = dbo.indexExists('G_SERIAL_ASSIGN', 'GSERIALASSIGN004');
	if @ex > 0
	begin
	    DROP INDEX G_SERIAL_ASSIGN.GSERIALASSIGN004;
	end;

    set @ex = dbo.indexExists('G_SERIAL_ASSIGN', 'GSERIALASSIGN005');
	if @ex > 0
	begin
	    DROP INDEX G_SERIAL_ASSIGN.GSERIALASSIGN005;
	end;

    set @ex = dbo.indexExists('G_SERIAL_ASSIGN', 'GSERIALASSIGN006');
	if @ex > 0
	begin
	    DROP INDEX G_SERIAL_ASSIGN.GSERIALASSIGN006;
	end;

    set @ex = dbo.indexExists('SR_PN_CERT', 'SR_PN_CERT_AUDIT001');
	if @ex > 0
	begin
	    DROP INDEX SR_PN_CERT.SR_PN_CERT_AUDIT001;
	end;

    set @ex = dbo.indexExists('SR_PN_CERT', 'SR_PN_CERT003');
	if @ex > 0
	begin
	    DROP INDEX SR_PN_CERT.SR_PN_CERT003;
	end;
	
	
	

	set @ex = dbo.indexExists('CM_PROCESS_REPORT', 'CM_PROCESS_REPORT001');
	if @ex < 1
	begin
        CREATE UNIQUE INDEX CM_PROCESS_REPORT001 ON CM_PROCESS_REPORT (CM_RPT_TYPE, BUSINESS_UNIT);
	end;

    set @ex = dbo.indexExists('STG_PO_DISTRIBUTIONS', 'STG_PO_DISTRIBUTIONS_001');
	if @ex < 1
	begin
        CREATE INDEX STG_PO_DISTRIBUTIONS_001 ON STG_PO_DISTRIBUTIONS (BUSINESS_UNIT, TRANS_TYPE, RECEIVER_NUM, R_STATUS);
	end;

    set @ex = dbo.indexExists('AM_PROCESS_TO_CRIT', 'AM_PROCESS_TO_CRIT001');
	if @ex < 1
	begin
        CREATE UNIQUE INDEX AM_PROCESS_TO_CRIT001 ON AM_PROCESS_TO_CRIT (BUSINESS_UNIT, PROCESS_CODE, CRIT_CODE);
	end;

    set @ex = dbo.indexExists('G_SERIAL_ASSIGN', 'GSERIALASSIGN003');
	if @ex < 1
	begin
        CREATE INDEX GSERIALASSIGN003 ON G_SERIAL_ASSIGN (BUSINESS_UNIT, WORK_ORDER);
	end;

    set @ex = dbo.indexExists('G_SERIAL_ASSIGN', 'GSERIALASSIGN004');
	if @ex < 1
	begin
        CREATE INDEX GSERIALASSIGN004 ON G_SERIAL_ASSIGN (BUSINESS_UNIT, WORK_ORDER, SERIALNUM);
	end;

    set @ex = dbo.indexExists('G_SERIAL_ASSIGN', 'GSERIALASSIGN005');
	if @ex < 1
	begin
        CREATE INDEX GSERIALASSIGN005 ON G_SERIAL_ASSIGN (WORK_ORDER, LAST_OPERATION, BUSINESS_UNIT);
	end;

    set @ex = dbo.indexExists('G_SERIAL_ASSIGN', 'GSERIALASSIGN006');
	if @ex < 1
	begin
        CREATE INDEX GSERIALASSIGN006 ON G_SERIAL_ASSIGN (CUST_SERIAL_NUMBER);
	end;

    set @ex = dbo.indexExists('SR_PN_CERT', 'SR_PN_CERT003');
	if @ex < 1
	begin
        CREATE INDEX SR_PN_CERT003 ON SR_PN_CERT (SUPPLIER_NUMBER, BUSINESS_UNIT, SITE_CODE);
	end;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
