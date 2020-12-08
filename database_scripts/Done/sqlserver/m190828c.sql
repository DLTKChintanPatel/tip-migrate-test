/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/28/2019
   versions: WEB
      issue: 
       desc: Add new column MACHINE_CAPABLE, MACHINE_DATA_RETRIEVAL_METHOD, MACHINE_DATA_DEVICE_ID to IP_COMM_CRIT and IP_COMM_CRIT_HIST table
	New Fields: MACHINE_CAPABLE, MACHINE_DATA_RETRIEVAL_METHOD, MACHINE_DATA_DEVICE_ID
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190828c'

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
	set @ex = dbo.columnExists('IP_COMM_CRIT', 'MACHINE_CAPABLE');
	if @ex < 1
	begin
		ALTER TABLE IP_COMM_CRIT ADD MACHINE_CAPABLE nvarchar(1);	
	end;
    set @ex = dbo.columnExists('IP_COMM_CRIT', 'MACHINE_DATA_RETRIEVAL_METHOD');
	if @ex < 1
	begin
		ALTER TABLE IP_COMM_CRIT ADD MACHINE_DATA_RETRIEVAL_METHOD nvarchar(1);	
	end;
    set @ex = dbo.columnExists('IP_COMM_CRIT', 'MACHINE_DATA_DEVICE_ID');
	if @ex < 1
	begin
		ALTER TABLE IP_COMM_CRIT ADD MACHINE_DATA_DEVICE_ID nvarchar(40);	
	end;
	
	set @ex = dbo.columnExists('IP_COMM_CRIT_HIST', 'MACHINE_CAPABLE');
	if @ex < 1
	begin
		ALTER TABLE IP_COMM_CRIT_HIST ADD MACHINE_CAPABLE nvarchar(1);	
	end;
    set @ex = dbo.columnExists('IP_COMM_CRIT_HIST', 'MACHINE_DATA_RETRIEVAL_METHOD');
	if @ex < 1
	begin
		ALTER TABLE IP_COMM_CRIT_HIST ADD MACHINE_DATA_RETRIEVAL_METHOD nvarchar(1);	
	end;
    set @ex = dbo.columnExists('IP_COMM_CRIT_HIST', 'MACHINE_DATA_DEVICE_ID');
	if @ex < 1
	begin
		ALTER TABLE IP_COMM_CRIT_HIST ADD MACHINE_DATA_DEVICE_ID nvarchar(40);	
	end;
	
	
end
go
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190828c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.11';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE IP_COMM_CRIT SET MACHINE_CAPABLE = 'F' WHERE MACHINE_CAPABLE IS NULL;
    UPDATE IP_COMM_CRIT SET MACHINE_DATA_RETRIEVAL_METHOD = 'S' WHERE MACHINE_DATA_RETRIEVAL_METHOD IS NULL;
	
	UPDATE IP_COMM_CRIT_HIST SET MACHINE_CAPABLE = 'F' WHERE MACHINE_CAPABLE IS NULL;
    UPDATE IP_COMM_CRIT_HIST SET MACHINE_DATA_RETRIEVAL_METHOD = 'S' WHERE MACHINE_DATA_RETRIEVAL_METHOD IS NULL;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
