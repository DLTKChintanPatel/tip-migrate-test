/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 01/09/2020
   versions: 
      issue: TQ-1654
       desc: Add MACHINE_DATA_TEST_NAME column
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200109a'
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
	set @ex = dbo.columnExists('IP_COMM_CRIT', 'MACHINE_DATA_TEST_NAME');
	if @ex < 1
	begin
		ALTER TABLE IP_COMM_CRIT ADD MACHINE_DATA_TEST_NAME nvarchar(40);	
	end;
	set @ex = dbo.columnExists('IP_COMM_CRIT_HIST', 'MACHINE_DATA_TEST_NAME');
	if @ex < 1
	begin
		ALTER TABLE IP_COMM_CRIT_HIST ADD MACHINE_DATA_TEST_NAME nvarchar(40);	
	end;
	set @ex = dbo.columnExists('IP_CRITERIA', 'MACHINE_DATA_TEST_NAME');
	if @ex < 1
	begin
		ALTER TABLE IP_CRITERIA ADD MACHINE_DATA_TEST_NAME nvarchar(40);	
	end;
	set @ex = dbo.columnExists('IP_CRITERIA_HIST', 'MACHINE_DATA_TEST_NAME');
	if @ex < 1
	begin
		ALTER TABLE IP_CRITERIA_HIST ADD MACHINE_DATA_TEST_NAME nvarchar(40);	
	end;
	set @ex = dbo.columnExists('RI_COMM_CRIT', 'MACHINE_DATA_TEST_NAME');
	if @ex < 1
	begin
		ALTER TABLE RI_COMM_CRIT ADD MACHINE_DATA_TEST_NAME nvarchar(40);	
	end;
	set @ex = dbo.columnExists('RI_COMM_CRIT_HIST', 'MACHINE_DATA_TEST_NAME');
	if @ex < 1
	begin
		ALTER TABLE RI_COMM_CRIT_HIST ADD MACHINE_DATA_TEST_NAME nvarchar(40);	
	end;
	set @ex = dbo.columnExists('RI_CRITERIA', 'MACHINE_DATA_TEST_NAME');
	if @ex < 1
	begin
		ALTER TABLE RI_CRITERIA ADD MACHINE_DATA_TEST_NAME nvarchar(40);	
	end;
	set @ex = dbo.columnExists('G_UI_ELEMENTS', 'MACHINE_DATA_TEST_NAME');
	if @ex < 1
	begin
		ALTER TABLE G_UI_ELEMENTS ADD MACHINE_DATA_TEST_NAME nvarchar(40);	
	end;
	
	execute update_end_step @p_update_filename = @filename;
	
end
go
