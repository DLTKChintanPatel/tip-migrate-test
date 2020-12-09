/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 17/09/2019
   versions: web
      issue: TQ-681
       desc: Added new column MATERIAL_TRANSACTION to G_BUSINESS_UNIT to table
 New Fields: MATERIAL_TRANSACTION	
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190908g'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
	set @ex = dbo.columnExists('G_BUSINESS_UNIT', 'MATERIAL_TRANSACTION');
	if @ex < 1
	begin
		ALTER TABLE G_BUSINESS_UNIT ADD MATERIAL_TRANSACTION nvarchar(1) DEFAULT 'F';	
	end;

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190908g'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.11';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE G_BUSINESS_UNIT SET MATERIAL_TRANSACTION = 'F' WHERE MATERIAL_TRANSACTION IS NULL;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go


