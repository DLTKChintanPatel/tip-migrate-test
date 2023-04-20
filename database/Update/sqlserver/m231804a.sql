/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   mods by: Enosis
   date: 18/04/2023
   versions: 10.0.0.17
   issue: TWJ-8818
   desc: Add columns ATTACHMENT_GRP and COMMENTS_MTSN in IM_MATERIAL_ALLOCATION table
*/

DECLARE @filename varchar(10)
select @filename = 'm231804a'
DECLARE @res int

DECLARE @ex int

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
	SET @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'ATTACHMENT_GRP');
	IF @ex < 1
	BEGIN
		ALTER TABLE IM_MATERIAL_ALLOCATION ADD ATTACHMENT_GRP numeric(10,0),;
	END;
	
	
	SET @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'COMMENTS_MTSN');
	IF @ex < 1
	BEGIN
		ALTER TABLE IM_MATERIAL_ALLOCATION ADD COMMENTS_MTSN numeric(10,0),;
	END;

	
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go