/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 12/10/2019
   versions: WEB
      issue: 
       desc: Add PLANNING_APPROVAL_TYPE to G_WORK_ORDERS table. 
 New Fields: 	
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm191012b'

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
	set @ex = dbo.columnExists('G_WORK_ORDERS', 'PLANNING_APPROVAL_TYPE');
	if @ex < 1
	begin
		ALTER TABLE G_WORK_ORDERS ADD PLANNING_APPROVAL_TYPE NVARCHAR(50);	
	end;
	
	execute update_end_step @p_update_filename = @filename;
end
go