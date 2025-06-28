/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 07/17/2024
   versions: 10.18.3
   issue: 2172256
   desc: Insert missing SR_PN_CERT_AUDIT records in EXT table. 
         Intentionally named the file as m240618a as this script needs to be executed before the execution of x240619b script.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm240618a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.3';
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

	INSERT INTO SR_PN_CERT_AUDIT_EXT (SR_PN_CERT_PK , SR_PN_CERT_AUDIT_PK , SUPPLIER_REVISION)
  SELECT
    main_table.SR_PN_CERT_PK,
    audit_table.SR_PN_CERT_AUDIT_PK,
    COALESCE(LATEST_HIST.SUPPLIER_REVISION , 1) as SUPPLIER_REVISION
  FROM SR_PN_CERT_AUDIT audit_table
  LEFT JOIN SR_PN_CERT_AUDIT_EXT ext ON audit_table.SR_PN_CERT_AUDIT_PK = ext.SR_PN_CERT_AUDIT_PK 
  INNER JOIN SR_PN_CERT main_table 
    ON main_table.SUPPLIER_NUMBER = audit_table.SUPPLIER_NUMBER 
    AND main_table.SITE_CODE = audit_table.SITE_CODE 
    AND main_table.BUSINESS_UNIT = audit_table.BUSINESS_UNIT
    AND main_table.PART_NUMBER = audit_table.PART_NUMBER 
    AND (main_table.MFG_PART_NUMBER = audit_table.MFG_PART_NUMBER OR (main_table.MFG_PART_NUMBER IS NULL AND audit_table.MFG_PART_NUMBER IS NULL)) 
    AND (main_table.HOST_ORGANIZATION = audit_table.HOST_ORGANIZATION OR (main_table.HOST_ORGANIZATION IS NULL AND audit_table.HOST_ORGANIZATION IS NULL)) 
  LEFT JOIN (SELECT MAX(G_VENDOR_HIST.SUPPLIER_REVISION) as SUPPLIER_REVISION, V_NUMBER, BUSINESS_UNIT
      FROM G_VENDOR_HIST
      GROUP BY V_NUMBER , BUSINESS_UNIT) as LATEST_HIST 
    ON LATEST_HIST.V_NUMBER = audit_table.SUPPLIER_NUMBER
    AND LATEST_HIST.BUSINESS_UNIT = audit_table.BUSINESS_UNIT
  WHERE ext.SUPPLIER_REVISION IS NULL;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
