/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: mwi
   date: 10/12/2022
   versions: 10.0.0.17
   issue: TWJ-8599
   desc: Clear non-updated Memos and Attachments from copied GT Assets
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int

select @filename = 'm221012e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename;
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	WITH GT_MASTER_MTSN_LIST AS
	(SELECT *,
	   ROW_NUMBER() OVER(PARTITION BY GT_MASTER_MTSN, BUSINESS_UNIT ORDER BY GT_MASTER_PK ASC) AS row_number
	 FROM GT_MASTER
	 WHERE GT_MASTER_MTSN > 0)
	Update GT_MASTER
	Set GT_MASTER_MTSN = 0
	Where GT_MASTER_PK IN
	(Select GT_MASTER_PK
	From GT_MASTER_MTSN_LIST
	Where ROW_NUMBER > 1);
	
	WITH ATTACHMENT_GRP_LIST AS
	(SELECT *,
	   ROW_NUMBER() OVER(PARTITION BY ATTACHMENT_GRP, BUSINESS_UNIT ORDER BY GT_MASTER_PK ASC) AS row_number
	 FROM GT_MASTER
	 WHERE ATTACHMENT_GRP > 0)
	Update GT_MASTER
	Set ATTACHMENT_GRP = 0
	Where GT_MASTER_PK IN
	(Select GT_MASTER_PK
	From ATTACHMENT_GRP_LIST
	Where ROW_NUMBER > 1);
	
	WITH CATALOG_MTSN_LIST AS
	(SELECT *,
	   ROW_NUMBER() OVER(PARTITION BY CATALOG_MTSN, BUSINESS_UNIT ORDER BY GT_MASTER_PK ASC) AS row_number
	 FROM GT_MASTER
	 WHERE CATALOG_MTSN > 0)
	Update GT_MASTER
	Set CATALOG_MTSN = 0
	Where GT_MASTER_PK IN
	(Select GT_MASTER_PK
	From CATALOG_MTSN_LIST
	Where ROW_NUMBER > 1);
	
	WITH TOOL_LIMITATION_MTSN_LIST AS
	(SELECT *,
	   ROW_NUMBER() OVER(PARTITION BY TOOL_LIMITATION_MTSN, BUSINESS_UNIT ORDER BY GT_MASTER_PK ASC) AS row_number
	 FROM GT_MASTER
	 WHERE TOOL_LIMITATION_MTSN > 0)
	Update GT_MASTER
	Set TOOL_LIMITATION_MTSN = 0
	Where GT_MASTER_PK IN
	(Select GT_MASTER_PK
	From TOOL_LIMITATION_MTSN_LIST
	Where ROW_NUMBER > 1);
	
	WITH TOOL_LIMIT_ATTACH_GRP_LIST AS
	(SELECT *,
	   ROW_NUMBER() OVER(PARTITION BY TOOL_LIMITATION_ATTACH_GRP, BUSINESS_UNIT ORDER BY GT_MASTER_PK ASC) AS row_number
	 FROM GT_MASTER
	 WHERE TOOL_LIMITATION_ATTACH_GRP > 0)
	Update GT_MASTER
	Set TOOL_LIMITATION_ATTACH_GRP = 0
	Where GT_MASTER_PK IN
	(Select GT_MASTER_PK
	From TOOL_LIMIT_ATTACH_GRP_LIST
	Where ROW_NUMBER > 1)

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch FROM running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go