/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 03/05/2023
   versions: 10.0.0.17
      issue: TWJ-7854
       desc: 
     01. Add mixed case "Supplier Name" in AM > Audit Management Query Builder dropdown
     02. Add mixed case "Supplier Name" in AM > Audit Management Fast Find Query dropdown
     03. Add Upper Case "SUPPLIER" in APQ > Adv Product Quality Fast Find Query dropdown
     04. Add mixed case "Supplier Name" in APQ > Adv Product Quality Fast Find Query dropdown
     05. Add mixed case "Supplier Name" in APQ > Adv Product Quality Query Builder dropdown
     06. Add mixed case "Supplier Name" in CA > Corrective Action Fast Find Query dropdown
     07. Add mixed case "Supplier Name" in CA > Corrective Action Query Builder dropdown
     08. Add mixed case "Supplier Name" in DM > Document Management Fast Find Query dropdown
     09. Add mixed case "Supplier Name" in DM > Document Management Query Builder dropdown
     10. Add upper case "SUPPLIER" in FME > Failure Mode & Effects Fast Find Query dropdown
     11. Add mixed case "Supplier Name" in FME > Failure Mode & Effects Fast Find Query dropdown
     12. Add mixed case "Supplier Name" in FME > Failure Mode & Effects Query Builder dropdown
     13. Add mixed case "Supplier Name" in NC > Nonconformance Fast Find Query dropdown
     14. Add mixed case "Supplier Name" in NC > Nonconformance Query Builder dropdown
     15. Add mixed case "Supplier Name" in RI > Receiving Inspection Fast Find Query dropdown
     16. Add mixed case "Supplier Name" in RI > Receiving Inspection Query Builder dropdown
     17. Add upper case "SUPPLIER" in RSK > Risk Management Fast Find Query dropdown
     18. Add mixed case "Supplier Name" in RSK > Risk Management Fast Find Query dropdown
     19. Add mixed case "Supplier Name" in RSK > Risk Management Query Builder dropdown
     20. Add upper case "SUPPLIER" in TCM > Temperature Controlled Material Fast Find Query dropdown
     21. Add mixed case "Supplier Name" in TCM > Temperature Controlled Material Fast Find Query dropdown
     22. Add mixed case "Supplier Name" in TCM > Temperature Controlled Material Query Builder dropdown
     23. Add upper case "Calibration Supplier" in GT > GT Master Fast Find Query dropdown
     24. Add mixed case "Calibration Supplier Name" in GT > GT Master Fast Find Query dropdown
     25. Add mixed case "Calibration Supplier name" IN GT > GT Master Query Builder dropdown
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm230503a'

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

    select @cnt = count(1) from Q_FIELD where ID = 1400;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
      VALUES (1400, 'SUPPLIER_NAME', 'AUDIT_INFO_GROUP', 'text', 'G_VENDOR.V_NAME', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'AM' and Q_FIELD_ID = 1400;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) 
      VALUES ('AM', 1400, 78, 'AUDIT_INFO_GROUP', 'text', null, null);
    End;
	
	  select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'AM' and Q_FIELD_ID = 1400;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, MRU_NAME, MODAL_NAME)
      VALUES ('AM', 1400, 18, null, null);
    End;
	
	  select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'APQ' and Q_FIELD_ID = 942;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, MRU_NAME, MODAL_NAME)
      VALUES ('APQ', 942, 21, null, null);
    End;

    select @cnt = count(1) from Q_FIELD where ID = 1401;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
      VALUES (1401, 'SUPPLIER_NAME', 'APQ_INFO_GROUP', 'text', 'G_VENDOR.V_NAME', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'APQ' and Q_FIELD_ID = 1401;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) 
      VALUES ('APQ', 1401, 73, 'APQ_INFO_GROUP', 'text', null, null);
    End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'APQ' and Q_FIELD_ID = 1401;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, MRU_NAME, MODAL_NAME)
      VALUES ('APQ', 1401, 24, null, null);
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 1402;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
      VALUES (1402, 'SUPPLIER_NAME', 'CA_INFO_GROUP', 'text', 'G_VENDOR.V_NAME', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'CA' and Q_FIELD_ID = 1402;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) 
      VALUES ('CA', 1402, 197, 'CA_INFO_GROUP', 'text', null, null);
    End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'CA' and Q_FIELD_ID = 1402;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, MRU_NAME, MODAL_NAME)
      VALUES ('CA', 1402, 25, null, null);
    End;

    SELECT @cnt = COUNT(1) FROM Q_JOIN WHERE JOIN_TABLE = 'G_VENDOR' AND Q_TYPE = 'DM' AND JOIN_LEVEL = 1;
    IF @cnt < 1
    BEGIN
      INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) 
      VALUES ('G_VENDOR', 'DM', 1, 'JOIN G_DM_VENDOR_REL ON G_DM_VENDOR_REL.DMSN = DM_DOCUMENT.DMSN AND G_DM_VENDOR_REL.BUSINESS_UNIT = DM_DOCUMENT.BUSINESS_UNIT');
	  End;

    SELECT @cnt = COUNT(1) FROM Q_JOIN WHERE JOIN_TABLE = 'G_VENDOR' AND Q_TYPE = 'DM' AND JOIN_LEVEL = 2;
    IF @cnt < 1
    BEGIN
      INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) 
      VALUES ('G_VENDOR', 'DM', 2, 'JOIN G_VENDOR ON G_VENDOR.V_NUMBER = G_DM_VENDOR_REL.SUPPLIER AND G_VENDOR.BUSINESS_UNIT = G_DM_VENDOR_REL.BUSINESS_UNIT');
	End;

    select @cnt = count(1) from Q_FIELD where ID = 1403;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
      VALUES (1403, 'SUPPLIER_NAME', 'DOC_GROUP', 'text', 'G_VENDOR.V_NAME', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'DM' and Q_FIELD_ID = 1403;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) 
      VALUES ('DM', 1403, 62, 'DOC_GROUP', 'text', null, null);
    End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'DM' and Q_FIELD_ID = 1403;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, MRU_NAME, MODAL_NAME)
      VALUES ('DM', 1403, 27, null, null);
    End;
	
	select @cnt = count(1) from Q_FIELD where ID = 1404;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
      VALUES (1404, 'SUPPLIER', 'FME_INFO_GROUP', 'text', 'FME_RECORD.FME_SUPPLIER', 'T');
    End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'FME' and Q_FIELD_ID = 1404;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, MRU_NAME, MODAL_NAME)
      VALUES ('FME', 1404, 75, null, null);
    End;

    select @cnt = count(1) from Q_FIELD where ID = 1405;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
      VALUES (1405, 'SUPPLIER_NAME', 'FME_INFO_GROUP', 'text', 'G_VENDOR.V_NAME', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'FME' and Q_FIELD_ID = 1405;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) 
      VALUES ('FME', 1405, 93, 'FME_INFO_GROUP', 'text', null, null);
    End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'FME' and Q_FIELD_ID = 1405;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, MRU_NAME, MODAL_NAME)
      VALUES ('FME', 1405, 76, null, null);
    End;

    select @cnt = count(1) from Q_FIELD where ID = 1406;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
      VALUES (1406, 'SUPPLIER_NAME', 'NC_INFO_GROUP', 'text', 'G_VENDOR.V_NAME', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'NC' and Q_FIELD_ID = 1406;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) 
      VALUES ('NC', 1406, 268, 'NC_INFO_GROUP', 'text', null, null);
    End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'NC' and Q_FIELD_ID = 1406;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, MRU_NAME, MODAL_NAME)
      VALUES ('NC', 1406, 26, null, null);
    End;

    select @cnt = count(1) from Q_FIELD where ID = 1407;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
      VALUES (1407, 'SUPPLIER_NAME', 'RI_INFO_GROUP', 'text', 'G_VENDOR.V_NAME', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'RI' and Q_FIELD_ID = 1407;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) 
      VALUES ('RI', 1407, 488, 'RI_INFO_GROUP', 'text', null, null);
    End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'RI' and Q_FIELD_ID = 1407;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, MRU_NAME, MODAL_NAME)
      VALUES ('RI', 1407, 8, null, null);
    End;

    select @cnt = count(1) from Q_FIELD where ID = 1408;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
      VALUES (1408, 'SUPPLIER', 'RSK_INFO_GROUP', 'text', 'RSK_RECORD.RSK_SUPPLIER', 'T');
    End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'RSK' and Q_FIELD_ID = 1408;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, MRU_NAME, MODAL_NAME)
      VALUES ('RSK', 1408, 17, null, null);
    End;

    select @cnt = count(1) from Q_FIELD where ID = 1409;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
      VALUES (1409, 'SUPPLIER_NAME', 'RSK_INFO_GROUP', 'text', 'G_VENDOR.V_NAME', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'RSK' and Q_FIELD_ID = 1409;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) 
      VALUES ('RSK', 1409, 83, 'RSK_INFO_GROUP', 'text', null, null);
    End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'RSK' and Q_FIELD_ID = 1409;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, MRU_NAME, MODAL_NAME)
      VALUES ('RSK', 1409, 20, null, null);
    End;

    select @cnt = count(1) from Q_FIELD where ID = 1410;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
      VALUES (1410, 'SUPPLIER_NAME', 'TCM_INFO_GROUP', 'text', 'G_VENDOR.V_NAME', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'TCM' and Q_FIELD_ID = 1410;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) 
      VALUES ('TCM', 1410, 30, 'TCM_INFO_GROUP', 'text', null, null);
    End;
	
	  select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'TCM' and Q_FIELD_ID = 1410;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, MRU_NAME, MODAL_NAME)
      VALUES ('TCM', 1410, 15, null, null);
    End;

    select @cnt = count(1) from Q_FIELD where ID = 1411;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
      VALUES (1411, 'CALIBRATION_SUPPLIER', 'GT_MASTER_GROUP', 'text', 'GT_MASTER.V_NUMBER', 'T');
    End;
	
	  select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 1411;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, MRU_NAME, MODAL_NAME)
      VALUES ('GT_MS', 1411, 104, null, null);
    End;

    SELECT @cnt = COUNT(1) FROM Q_JOIN WHERE JOIN_TABLE = 'vendor' AND Q_TYPE = 'GT_MS' AND JOIN_LEVEL = 1;
    IF @cnt < 1
    BEGIN
      INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) 
      VALUES ('vendor', 'GT_MS', 1, 'LEFT JOIN G_VENDOR vendor ON vendor.V_NUMBER = GT_MASTER.V_NUMBER AND vendor.BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT');
	  End;

    select @cnt = count(1) from Q_FIELD where ID = 1412;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
      VALUES (1412, 'CALIBRATION_SUPPLIER_NAME', 'GT_MASTER_GROUP', 'text', 'vendor.V_NAME', 'F');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 1412;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) 
      VALUES ('GT_MS', 1412, 113, 'GT_MASTER_GROUP', 'text', null, null);
    End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'GT_MS' and Q_FIELD_ID = 1412;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, MRU_NAME, MODAL_NAME)
      VALUES ('GT_MS', 1412, 106, null, null);
    End;

    select @cnt = count(1) from Q_FIELD where ID = 1413;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) 
      VALUES (1413, 'SUPPLIER', 'TCM_INFO_GROUP', 'text', 'TCM_INVENTORY.SUPPLIER', 'T');
    End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'TCM' and Q_FIELD_ID = 1413;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, MRU_NAME, MODAL_NAME)
      VALUES ('TCM', 1413, 12, null, null);
    End;
  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go