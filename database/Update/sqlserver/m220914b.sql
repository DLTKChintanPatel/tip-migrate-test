/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 09/14/2022
   versions: 10.0.0.17
      issue: TWJ-6083
       desc: Add column SHELF_LIFE_EXPIRATION_DATE to the IM_MATERIAL_ALLOCATION, 
			SHELF_LIFE_WIP_EXPIRATION_DATE to the IM_MATERIAL_ALLOCATION and TCM_TRANSACTION,
			and ALLOW_ALLOC_MATE_MASS_UPDATE to TCM_PWADMIN
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220914b'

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
	
	set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'SHELF_LIFE_EXPIRATION_DATE');
	if @ex < 1
	begin
		ALTER TABLE IM_MATERIAL_ALLOCATION ADD SHELF_LIFE_EXPIRATION_DATE datetime;
	end;
	
	set @ex = dbo.columnExists('IM_MATERIAL_ALLOCATION', 'SHELF_LIFE_WIP_EXPIRATION_DATE');
	if @ex < 1
	begin
		ALTER TABLE IM_MATERIAL_ALLOCATION ADD SHELF_LIFE_WIP_EXPIRATION_DATE datetime;
	end;
	
	set @ex = dbo.columnExists('TCM_TRANSACTION', 'SHELF_LIFE_WIP_EXPIRATION_DATE');
	if @ex < 1
	begin
		ALTER TABLE TCM_TRANSACTION ADD SHELF_LIFE_WIP_EXPIRATION_DATE datetime;
	end;
	
	set @ex = dbo.columnExists('TCM_PWADMIN', 'ALLOW_ALLOC_MATE_MASS_UPDATE');
	if @ex < 1
	begin
		ALTER TABLE TCM_PWADMIN ADD ALLOW_ALLOC_MATE_MASS_UPDATE NVARCHAR(1) NOT NULL DEFAULT ('F');
	end;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go