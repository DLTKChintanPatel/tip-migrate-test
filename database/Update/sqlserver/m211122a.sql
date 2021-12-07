/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Riley
       date: 11/22/2021
   versions: 10.0.0.16
      issue: TWJ-6276
       desc: Increasing Purchase Type to 4 characters
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm211122a'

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
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

  set @cnt = dbo.columnExists('STG_PO_LINE_ITEM', 'PURCHASE_TYPE');
	if @cnt > 0
	begin
		ALTER TABLE STG_PO_LINE_ITEM ALTER COLUMN PURCHASE_TYPE NVARCHAR(4) NOT NULL;
	end;
	
  set @cnt = dbo.columnExists('RI_PO_LINE_ITEM', 'PURCHASE_TYPE');
	if @cnt > 0
	begin
		ALTER TABLE RI_PO_LINE_ITEM ALTER COLUMN PURCHASE_TYPE NVARCHAR(4) NOT NULL;
	end;
	
  set @cnt = dbo.columnExists('RI_PO_LINE_ITEM_AUDIT', 'PURCHASE_TYPE');
	if @cnt > 0
	begin
		ALTER TABLE RI_PO_LINE_ITEM_AUDIT ALTER COLUMN PURCHASE_TYPE NVARCHAR(4) NOT NULL;
	end;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go