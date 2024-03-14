/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/11/2020
   versions: 10.0.0.15
      issue: TWJ-1869
       desc: Make WORK_ORDER_NOTE_MTSN not nullable in STG_WORK_ORDER table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201111c'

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
	

	set @ex = dbo.columnExists('STG_WORK_ORDER', 'WORK_ORDER_NOTE_MTSN');
	if @ex = 1
	begin
		UPDATE STG_WORK_ORDER SET WORK_ORDER_NOTE_MTSN = 0 WHERE WORK_ORDER_NOTE_MTSN IS NULL;
		ALTER TABLE STG_WORK_ORDER ALTER COLUMN WORK_ORDER_NOTE_MTSN NUMERIC(10,0) NOT NULL;
		
		IF NOT EXISTS (SELECT * FROM sys.all_columns c
		JOIN sys.tables t ON t.object_id = c.object_id
		JOIN sys.default_constraints d ON c.default_object_id = d.object_id
		WHERE t.name = 'STG_WORK_ORDER' AND c.name = 'WORK_ORDER_NOTE_MTSN')
		BEGIN
			ALTER TABLE STG_WORK_ORDER ADD CONSTRAINT WORK_ORDER_NOTE_MTSN_CONSTRAINT DEFAULT 0 FOR WORK_ORDER_NOTE_MTSN;
		END
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go