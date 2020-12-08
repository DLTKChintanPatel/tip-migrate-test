/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Dhaivat
       date: 01/13/2020
   versions: 7.10
      issue: 38955
       desc: Add AUTO_GEN_LABEL column in TCM_SETUP table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200113b'
DECLARE @v_completed DATETIME

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.09';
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
	set @ex = dbo.columnExists('TCM_SETUP', 'AUTO_GEN_LABEL');
	if @ex < 1
	begin
		Alter Table TCM_SETUP Add AUTO_GEN_LABEL nvarchar(1) NOT NULL DEFAULT 'F';	
	end;
	
		
	execute update_end_step @p_update_filename = @filename;
	
end
go
