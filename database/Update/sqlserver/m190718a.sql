/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/18/2019
   versions: WEB
      issue: 
       desc: Create MATERIAL_EXPIR_SUP_OVERRIDE table
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190718a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
  if Not exists (select * from sysobjects where name = 'MATERIAL_EXPIR_SUP_OVERRIDE')
    CREATE TABLE MATERIAL_EXPIR_SUP_OVERRIDE(
	  MOD_LINK_FROM nvarchar(20) NOT NULL,
	  MOD_LINK_PK numeric(10,0) NOT NULL,
	  MOD_LINK_REV numeric(10,0),
	  OVERRIDE_MTSN numeric(10,0) NOT NULL,
	  OVERRIDE_ATTACHMENT_GRP numeric(10,0) NOT NULL,
	  WHO_APPROVED nvarchar(8) NOT NULL,
	  DATE_APPROVED datetime NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  OVERRIDDEN_FOR nvarchar(8)
	);

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
