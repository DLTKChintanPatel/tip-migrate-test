/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/01/2020
   versions: 10.0.0.12
      issue: TQ-2573
       desc: Add QTY_RETURNED to support Oracle interface Returns functionality And add PROJECT_ID and TASK_ID to 
			 Stg Receiver
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200501a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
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
	

	set @ex = dbo.columnExists('RI_PO_DISTRIBUTIONS', 'QTY_RETURNED');
	if @ex < 1
	BEGIN
  		ALTER TABLE RI_PO_DISTRIBUTIONS ADD QTY_RETURNED NUMERIC(14, 4);
	End;
	
	
	
	set @ex = dbo.columnExists('STG_RECEIVER', 'TRANSACTION_TYPE');
	if @ex > 0
	BEGIN
  		ALTER TABLE STG_RECEIVER ALTER COLUMN TRANSACTION_TYPE NVARCHAR(20)
	End;
	
	
	set @ex = dbo.columnExists('STG_RECEIVER', 'TASK_ID');
	if @ex < 1
	BEGIN
  		ALTER TABLE STG_RECEIVER ADD TASK_ID NUMERIC(10,0);
	End;
	
	set @ex = dbo.columnExists('STG_RECEIVER', 'PROJECT_ID');
	if @ex < 1
	BEGIN
  		ALTER TABLE STG_RECEIVER ADD PROJECT_ID NUMERIC(10,0);
	End;
	
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go