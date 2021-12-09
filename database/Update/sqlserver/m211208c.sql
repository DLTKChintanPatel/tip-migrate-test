/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/08/2021
   versions: 10.0.0.16
      issue: TWJ-5723
       desc: Add property not null to STANDARD_OPERATION_ID column in STG_OPERATION table.
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm211208c'
DECLARE @ex int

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
    --            Put all SQL statements here
    -- ----------------------------------------------------------------------    

    set @ex = dbo.columnExists('STG_OPERATION', 'STANDARD_OPERATION_ID');
	if @ex > 0
	begin
		UPDATE STG_OPERATION SET STANDARD_OPERATION_ID = 0 WHERE STANDARD_OPERATION_ID IS NULL;
		ALTER TABLE STG_OPERATION ALTER COLUMN STANDARD_OPERATION_ID NUMERIC(10, 0) NOT NULL;
		
		IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_OPERATION'
		AND column_name = 'STANDARD_OPERATION_ID' AND column_default is NULL)
			ALTER TABLE STG_OPERATION ADD DEFAULT 0 FOR STANDARD_OPERATION_ID;
	end;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go