/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: ENOSIS.
       date: 11/01/2021
    versions: 10.0.0.16
      issue: TWJ-6113
       desc: Add propty NOT NULL to QUANTITY column in STG_SERIAL_NUM table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211101a'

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

	set @ex = dbo.columnExists('STG_SERIAL_NUM', 'QUANTITY');
	if @ex > 0
	begin
		UPDATE STG_SERIAL_NUM SET QUANTITY = 1 WHERE QUANTITY IS NULL;
		ALTER TABLE STG_SERIAL_NUM ALTER COLUMN QUANTITY NUMERIC(14,4) NOT NULL;
		
		IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_SERIAL_NUM'
		AND column_name = 'QUANTITY' AND column_default is NULL)
			ALTER TABLE STG_SERIAL_NUM ADD DEFAULT 1 FOR QUANTITY;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
