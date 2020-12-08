/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/27/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: ACTIVATE_SUB_TIER_SUPPLIER, USES_SUB_TIER_SUPPLIERS
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190627g'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
	set @ex = dbo.columnExists('RI_SETUP', 'ACTIVATE_SUB_TIER_SUPPLIER');
	if @ex < 1
	begin
		ALTER TABLE RI_SETUP ADD ACTIVATE_SUB_TIER_SUPPLIER nvarchar(1);	
	end;
	
	set @ex = dbo.columnExists('SR_PART_NUMBER_STATUS', 'USES_SUB_TIER_SUPPLIERS');
	if @ex < 1
	begin
		ALTER TABLE SR_PART_NUMBER_STATUS ADD USES_SUB_TIER_SUPPLIERS nvarchar(1);	
	end;
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190627g'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE RI_SETUP SET ACTIVATE_SUB_TIER_SUPPLIER = 'D' WHERE ACTIVATE_SUB_TIER_SUPPLIER IS NULL;

    UPDATE SR_PART_NUMBER_STATUS SET USES_SUB_TIER_SUPPLIERS = 'F' WHERE USES_SUB_TIER_SUPPLIERS IS NULL;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
