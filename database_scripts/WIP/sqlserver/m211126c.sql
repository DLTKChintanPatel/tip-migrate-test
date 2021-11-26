/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/26/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add additional performance indexe on G_DEFECT_CODES, G_DEPARTMENT_TO_APROVALS, G_DEPARTMENT_TO_APROVALS_EXT, G_DISP_CODES, G_DLL_CODES, G_DLL_FORMS, G_DM_CUSTOMER_REL, G_DM_ITEM_MASTER_REL, G_DM_VENDOR_REL, G_FACTORY_OPERATION_REL, G_FCTRY_DFCT_REL, G_FRACAS_IDENTIFIER, G_GRP_TO_ATTACH tables
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm211126c'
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
    
    -- G_DEFECT_CODES
    set @ex = dbo.indexExists('G_DEFECT_CODES', 'G_DEFECT_CODES002');
    if @ex < 1
    begin
        CREATE INDEX G_DEFECT_CODES002 ON G_DEFECT_CODES (DEFECT_CODE, BUSINESS_UNIT, APPLIES_TO_NC, R_STATUS)
    end;

    set @ex = dbo.indexExists('G_DEFECT_CODES', 'G_DEFECT_CODES003');
    if @ex < 1
    begin
        CREATE INDEX G_DEFECT_CODES003 ON G_DEFECT_CODES (BUSINESS_UNIT, APPLIES_TO_IP, R_STATUS, DEFECT_CODE)
    end;

    -- G_DEPARTMENT_TO_APROVALS
    set @ex = dbo.indexExists('G_DEPARTMENT_TO_APROVALS', 'G_DEPARTMENT_TO_APROVALS02');
    if @ex < 1
    begin
        CREATE INDEX G_DEPARTMENT_TO_APROVALS02 ON G_DEPARTMENT_TO_APROVALS (BUSINESS_UNIT, DEPT_NUMBER)
    end;

    -- G_DEPARTMENT_TO_APROVALS_EXT
    set @ex = dbo.indexExists('G_DEPARTMENT_TO_APROVALS_EXT', 'GDEPARTMENTTOAPROVALSEXT001');
    if @ex < 1
    begin
        CREATE INDEX GDEPARTMENTTOAPROVALSEXT001 ON G_DEPARTMENT_TO_APROVALS_EXT (G_DEPARTMENT_TO_APROVALS_PK, BUSINESS_UNIT)
    end;

    -- G_DISP_CODES
    set @ex = dbo.indexExists('G_DISP_CODES', 'G_DISP_CODES002');
    if @ex < 1
    begin
          CREATE INDEX G_DISP_CODES002 ON G_DISP_CODES (BUSINESS_UNIT, R_STATUS)
    end;

    set @ex = dbo.indexExists('G_DISP_CODES', 'G_DISP_CODES003');
    if @ex < 1
    begin
          CREATE INDEX G_DISP_CODES003 ON G_DISP_CODES (BUSINESS_UNIT, DIS_CODE, R_STATUS)
    end;

    -- G_DLL_CODES
    set @ex = dbo.indexExists('G_DLL_CODES', 'GDLLCODES002');
    if @ex < 1
    begin
        CREATE INDEX GDLLCODES002 ON G_DLL_CODES (BUSINESS_UNIT, PARENT_PK)
    end;

    set @ex = dbo.indexExists('G_DLL_CODES', 'GDLLCODES003');
    if @ex < 1
    begin
        CREATE INDEX GDLLCODES003 ON G_DLL_CODES (BUSINESS_UNIT, R_STATUS, CODETYPE_SN)
    end;

    -- G_DLL_FORMS
    set @ex = dbo.indexExists('G_DLL_FORMS', 'GDLLFORMS002');
    if @ex < 1
    begin
        CREATE INDEX GDLLFORMS002 ON G_DLL_FORMS (BUSINESS_UNIT, DLL_FORM_SN, MODULE)
    end;

    set @ex = dbo.indexExists('G_DLL_FORMS', 'GDLLFORMS003');
    if @ex < 1
    begin
        CREATE INDEX GDLLFORMS003 ON G_DLL_FORMS (DLL_FORM_SN, MODULE)
    end;

    -- G_DM_CUSTOMER_REL
    set @ex = dbo.indexExists('G_DM_CUSTOMER_REL', 'G_DM_CUSTOMER_REL002');
    if @ex < 1
    begin
        CREATE INDEX G_DM_CUSTOMER_REL002 ON G_DM_CUSTOMER_REL (SITE_ID, DM_DOCUMENT_PK)
    end;

    -- G_DM_ITEM_MASTER_REL
    set @ex = dbo.indexExists('G_DM_ITEM_MASTER_REL', 'G_DM_ITEM_MASTER_REL002');
    if @ex < 1
    begin
        CREATE INDEX G_DM_ITEM_MASTER_REL002 ON G_DM_ITEM_MASTER_REL (DMSN, BUSINESS_UNIT)
    end;

    -- G_DM_VENDOR_REL
    set @ex = dbo.indexExists('G_DM_VENDOR_REL', 'G_DM_VENDOR_REL002');
    if @ex < 1
    begin
        CREATE INDEX G_DM_VENDOR_REL002 ON G_DM_VENDOR_REL (DMSN, BUSINESS_UNIT)
    end;

    set @ex = dbo.indexExists('G_DM_VENDOR_REL', 'G_DM_VENDOR_REL003');
    if @ex < 1
    begin
        CREATE INDEX G_DM_VENDOR_REL003 ON G_DM_VENDOR_REL (SUPPLIER, DMSN, BUSINESS_UNIT)
    end;

    set @ex = dbo.indexExists('G_DM_VENDOR_REL', 'G_DM_VENDOR_REL004');
    if @ex < 1
    begin
        CREATE INDEX G_DM_VENDOR_REL004 ON G_DM_VENDOR_REL (SUPPLIER, SITE_CODE, BUSINESS_UNIT)
    end;

    -- G_FACTORY_OPERATION_REL
    set @ex = dbo.indexExists('G_FACTORY_OPERATION_REL', 'G_FACTORY_OPERATION_REL02');
    if @ex < 1
    begin
        CREATE INDEX G_FACTORY_OPERATION_REL02 ON G_FACTORY_OPERATION_REL (FACTORY_CODE, BUSINESS_UNIT)
    end;

    -- G_FCTRY_DFCT_REL
    set @ex = dbo.indexExists('G_FCTRY_DFCT_REL', 'G_FCTRY_DFCT_REL02');
    if @ex < 1
    begin
        CREATE INDEX G_FCTRY_DFCT_REL02 ON G_FCTRY_DFCT_REL (DEFECT_CODE, BUSINESS_UNIT)
    end;

    set @ex = dbo.indexExists('G_FCTRY_DFCT_REL', 'G_FCTRY_DFCT_REL03');
    if @ex < 1
    begin
        CREATE INDEX G_FCTRY_DFCT_REL03 ON G_FCTRY_DFCT_REL (FACTORY_CODE, BUSINESS_UNIT)
    end;

    -- G_FRACAS_IDENTIFIER
    set @ex = dbo.indexExists('G_FRACAS_IDENTIFIER', 'G_FRACAS_IDENTIFIER002');
    if @ex < 1
    begin
        CREATE INDEX G_FRACAS_IDENTIFIER002 ON G_FRACAS_IDENTIFIER (BUSINESS_UNIT, R_STATUS)
    end;

    -- G_GRP_TO_ATTACH
    set @ex = dbo.indexExists('G_GRP_TO_ATTACH', 'G_GRP_TO_ATTACH04');
    if @ex < 1
    begin
        CREATE INDEX G_GRP_TO_ATTACH04 ON G_GRP_TO_ATTACH (ATTACHMENT_GRP, R_STATUS, BUSINESS_UNIT)
    end;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go