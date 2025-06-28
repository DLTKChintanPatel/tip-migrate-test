/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/25/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: desc: Add additional performance indexes on G_HOST_INFO, G_HOST_SERIAL_ASSIGNMENTS, G_HOST_TRANS, G_HOST_TRANS_DELIVER, G_HOST_TRANS_DISP, G_HOST_VENDOR_COMMODITY_STATUS, G_HOST_VENDOR_PART_STATUS, G_HOST_VENDOR_PROCESS, G_INSP_SKILL_LEVEL, G_INTERFACE_PROFILE_BU, G_ITEM_MASTER, G_ITEM_MASTER_HOLD_AUDIT, G_ITEM_MASTER_REL_SEGMENT table
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm211125e'
DECLARE @ex int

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
    --            Put all SQL statements here
    -- ----------------------------------------------------------------------    
    
    -- G_HOST_INFO
    set @ex = dbo.indexExists('G_HOST_INFO', 'G_HOST_INFO002');
    if @ex < 1
    begin
        CREATE INDEX G_HOST_INFO002 ON G_HOST_INFO (MRP_VERSION, MRP_TYPE)
    end; 


    -- G_HOST_SERIAL_ASSIGNMENTS
    set @ex = dbo.indexExists('G_HOST_SERIAL_ASSIGNMENTS', 'GHOSTSERIALASSIGNMENTS002');
    if @ex < 1
    begin
        CREATE INDEX GHOSTSERIALASSIGNMENTS002 ON G_HOST_SERIAL_ASSIGNMENTS (BUSINESS_UNIT, TRANSTAT, TRANS_TYPE, LAST_OPERATION, HOST_ORGANIZATION)
    end; 


    -- G_HOST_TRANS
    set @ex = dbo.indexExists('G_HOST_TRANS', 'G_HOST_TRANS004');
    if @ex < 1
    begin
        CREATE INDEX G_HOST_TRANS004 ON G_HOST_TRANS (MODULE_CODE, TRANSTAT, BUSINESS_UNIT)
    end; 
      
    set @ex = dbo.indexExists('G_HOST_TRANS', 'G_HOST_TRANS005');
    if @ex < 1
    begin
        CREATE INDEX G_HOST_TRANS005 ON G_HOST_TRANS (HOST_ORDER_NUMBER, HOST_ORGANIZATION, BUSINESS_UNIT, MODULE_CODE)
    end;


    -- G_HOST_TRANS_DELIVER
    set @ex = dbo.indexExists('G_HOST_TRANS_DELIVER', 'G_HOST_TRANS_DELIVER002');
    if @ex < 1
    begin
        CREATE INDEX G_HOST_TRANS_DELIVER002 ON G_HOST_TRANS_DELIVER (TRANSTAT, PARENT_TRANSACTION_ID, BUSINESS_UNIT)
    end; 
      
    set @ex = dbo.indexExists('G_HOST_TRANS_DELIVER', 'G_HOST_TRANS_DELIVER003');
    if @ex < 1
    begin
        CREATE INDEX G_HOST_TRANS_DELIVER003 ON G_HOST_TRANS_DELIVER (G_HOST_TRANS_ID, BUSINESS_UNIT)
    end; 


    -- G_HOST_TRANS_DISP
    set @ex = dbo.indexExists('G_HOST_TRANS_DISP', 'G_HOST_TRANS_DISP003');
    if @ex < 1
    begin
        CREATE INDEX G_HOST_TRANS_DISP003 ON G_HOST_TRANS_DISP (BUSINESS_UNIT, QA_ORDER_NUMBER, HOST_ORDER_NUMBER, TRANSTAT, DISPOSITION)
    end; 
      
    set @ex = dbo.indexExists('G_HOST_TRANS_DISP', 'G_HOST_TRANS_DISP004');
    if @ex < 1
    begin
        CREATE INDEX G_HOST_TRANS_DISP004 ON G_HOST_TRANS_DISP (HOST_ORDER_NUMBER, BUSINESS_UNIT)
    end; 


    -- G_HOST_VENDOR_COMMODITY_STATUS
    set @ex = dbo.indexExists('G_HOST_VENDOR_COMMODITY_STATUS', 'GHOSTVENDORCOMMODITYSTATUS003');
    if @ex < 1
    begin
        CREATE INDEX GHOSTVENDORCOMMODITYSTATUS003 ON G_HOST_VENDOR_COMMODITY_STATUS (HOST_MRP_TYPE, BUSINESS_UNIT, TRANSTAT, HOST_ORGANIZATION_ASL, HOST_ORGANIZATION_VENDOR)
    end;


    -- G_HOST_VENDOR_PART_STATUS
    set @ex = dbo.indexExists('G_HOST_VENDOR_PART_STATUS', 'GHOSTVENDORPARTSTATUS003');
    if @ex < 1
    begin
        CREATE INDEX GHOSTVENDORPARTSTATUS003 ON G_HOST_VENDOR_PART_STATUS (HOST_MRP_TYPE, BUSINESS_UNIT, TRANSTAT, HOST_ORGANIZATION_ASL, HOST_ORGANIZATION_PART, HOST_ORGANIZATION_VENDOR)
    end;


    -- G_HOST_VENDOR_PROCESS
    set @ex = dbo.indexExists('G_HOST_VENDOR_PROCESS', 'GHOSTVENDORPROCESS004');
    if @ex < 1
    begin
        CREATE INDEX GHOSTVENDORPROCESS004 ON G_HOST_VENDOR_PROCESS (V_NUMBER, PROCESS_CODE, BUSINESS_UNIT)
    end;


    -- G_INSP_SKILL_LEVEL
    set @ex = dbo.indexExists('G_INSP_SKILL_LEVEL', 'GINSPSKILLLEVEL002');
    if @ex < 1
    begin
        CREATE INDEX GINSPSKILLLEVEL002 ON G_INSP_SKILL_LEVEL (BUSINESS_UNIT, SKILL_LEVEL, R_STATUS)
    end; 


    -- G_INTERFACE_PROFILE_BU
    set @ex = dbo.indexExists('G_INTERFACE_PROFILE_BU', 'G_INTERFACE_PROFILE_BU001');
    if @ex < 1
    begin
        CREATE INDEX G_INTERFACE_PROFILE_BU001 ON G_INTERFACE_PROFILE_BU (BUSINESS_UNIT)
    end; 


    -- G_ITEM_MASTER
    set @ex = dbo.indexExists('G_ITEM_MASTER', 'G_ITEM_MASTER006');
    if @ex < 1
    begin
        CREATE INDEX G_ITEM_MASTER006 ON G_ITEM_MASTER (BUSINESS_UNIT, PART_NUMBER, R_STATUS)
    end; 


    -- G_ITEM_MASTER_HOLD_AUDIT
    set @ex = dbo.indexExists('G_ITEM_MASTER_HOLD_AUDIT', 'G_ITEM_MASTER_HOLD_AUDIT002');
    if @ex < 1
    begin
        CREATE INDEX G_ITEM_MASTER_HOLD_AUDIT002 ON G_ITEM_MASTER_HOLD_AUDIT (HOLDSN, BUSINESS_UNIT)
    end; 
                
                
    -- G_ITEM_MASTER_REL_SEGMENT
    set @ex = dbo.indexExists('G_ITEM_MASTER_REL_SEGMENT', 'G_ITEM_MASTER_REL_SEGMENT002');
    if @ex < 1
    begin
        CREATE INDEX G_ITEM_MASTER_REL_SEGMENT002 ON G_ITEM_MASTER_REL_SEGMENT (PART_NUMBER, BUSINESS_UNIT, R_STATUS)
    end; 
    
    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go