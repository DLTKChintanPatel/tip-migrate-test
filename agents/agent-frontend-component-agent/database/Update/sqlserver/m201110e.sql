/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Chintan
       date: 11/10/2020
   versions: 10.0.0.15
      issue: TWJ-985
       desc: Added IS_LOCKED and CAN_FLOW_OVER field to the G_UI_RECORDS_TO_ELEMENTS table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201110e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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
	

	
	set @ex = dbo.columnExists('G_UI_RECORDS_TO_ELEMENTS', 'IS_LOCKED');
	if @ex < 1
	begin
		ALTER TABLE G_UI_RECORDS_TO_ELEMENTS ADD IS_LOCKED NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;
	
	set @ex = dbo.columnExists('G_UI_RECORDS_TO_ELEMENTS', 'CAN_FLOW_OVER');
	if @ex < 1
	begin
		ALTER TABLE G_UI_RECORDS_TO_ELEMENTS ADD CAN_FLOW_OVER NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go