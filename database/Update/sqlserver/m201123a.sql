/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/23/2020
   versions: 10.0.0.15
      issue: TWJ-2038
       desc: Add columns to the SFE_WORK_ORDER_GROUPS, SFE_WORK_ORDER_GROUPS_HIST and SN_TRANS_HIST table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201123a'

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
	
	set @ex = dbo.columnExists('SFE_WORK_ORDER_GROUPS', 'GROUP_NOTE_MTSN');
	if @ex < 1
	begin
		ALTER TABLE SFE_WORK_ORDER_GROUPS ADD GROUP_NOTE_MTSN NUMERIC(10,0) NOT NULL DEFAULT (0) WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('SFE_WORK_ORDER_GROUPS_HIST', 'GROUP_NOTE_MTSN');
	if @ex < 1
	begin
		ALTER TABLE SFE_WORK_ORDER_GROUPS_HIST ADD GROUP_NOTE_MTSN NUMERIC(10,0) NOT NULL DEFAULT (0) WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('SFE_WORK_ORDER_GROUPS', 'GROUP_NOTE_ATTACH_GRP');
	if @ex < 1
	begin
		ALTER TABLE SFE_WORK_ORDER_GROUPS ADD GROUP_NOTE_ATTACH_GRP NUMERIC(10,0) NOT NULL DEFAULT (0) WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('SFE_WORK_ORDER_GROUPS_HIST', 'GROUP_NOTE_ATTACH_GRP');
	if @ex < 1
	begin
		ALTER TABLE SFE_WORK_ORDER_GROUPS_HIST ADD GROUP_NOTE_ATTACH_GRP NUMERIC(10,0) NOT NULL DEFAULT (0) WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('SFE_WORK_ORDER_GROUPS', 'SERIALNUM');
	if @ex < 1
	begin
		ALTER TABLE SFE_WORK_ORDER_GROUPS ADD SERIALNUM nvarchar(40);
	end;
	
	set @ex = dbo.columnExists('SFE_WORK_ORDER_GROUPS_HIST', 'SERIALNUM');
	if @ex < 1
	begin
		ALTER TABLE SFE_WORK_ORDER_GROUPS_HIST ADD SERIALNUM nvarchar(40);
	end;
	
	set @ex = dbo.columnExists('SN_TRANS_HIST', 'GROUP_NOTE_MTSN');
	if @ex < 1
	begin
		ALTER TABLE SN_TRANS_HIST ADD GROUP_NOTE_MTSN NUMERIC(10,0) NOT NULL DEFAULT (0) WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('SN_TRANS_HIST', 'GROUP_NOTE_ATTACH_GRP');
	if @ex < 1
	begin
		ALTER TABLE SN_TRANS_HIST ADD GROUP_NOTE_ATTACH_GRP NUMERIC(10,0) NOT NULL DEFAULT (0) WITH VALUES;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go