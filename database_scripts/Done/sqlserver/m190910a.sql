/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/10/2019
   versions: 7.10.11
      issue: TQ-507
       desc: Add plan number and plan revision column in G_OPERATION_HIST as they exist in G_OPERATION
 New Fields: PLAN_NUMBER, PLAN_REVISION	
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190910a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.11';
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
	set @ex = dbo.columnExists('G_OPERATION_HIST', 'PLAN_NUMBER');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_HIST ADD PLAN_NUMBER numeric(10,0);	
	end;
	
    set @ex = dbo.columnExists('G_OPERATION_HIST', 'PLAN_REVISION');
	if @ex < 1
	begin
		ALTER TABLE G_OPERATION_HIST ADD PLAN_REVISION numeric(10,0);	
	end;

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
