/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 07/13/2020
   versions: 10.0.0.12
   issue: TWJ-233
   desc:  ADD ALLOW_BATCH_OP_COMPLETION IN G_OPERATION_EXT TABLE AND ACTIVATE_WO_BATCH_PROCESSING AND ACTIVATE_OP_WITNESS IN G_BUSINESS_UNIT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200713d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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

		
	set @ex = dbo.columnExists('G_OPERATION_EXT', 'ALLOW_GROUP_OP_COMPLETION');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_EXT ADD ALLOW_GROUP_OP_COMPLETION nvarchar(1);
	end;
	
   	set @ex = dbo.columnExists('G_BUSINESS_UNIT', 'ACTIVATE_WO_GROUP_PROCESSING');
    if @ex < 1
    begin
        ALTER TABLE G_BUSINESS_UNIT ADD ACTIVATE_WO_GROUP_PROCESSING nvarchar(1);
    end;
	
	set @ex = dbo.columnExists('G_BUSINESS_UNIT', 'ACTIVATE_OP_WITNESS');
    if @ex < 1
    begin
        ALTER TABLE G_BUSINESS_UNIT ADD ACTIVATE_OP_WITNESS nvarchar(1);
    end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go