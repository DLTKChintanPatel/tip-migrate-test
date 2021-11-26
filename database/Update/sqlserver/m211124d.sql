/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-6084
       desc: Add SET_ALLOC_MAT_CURE_ON_OP_COMP and INIT_MACH_HANDL_EXP_IN_SFE in GT_MASTER and GT_MASTER_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211124d'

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
	
	set @ex = dbo.columnExists('GT_MASTER', 'SET_ALLOC_MAT_CURE_ON_OP_COMP');
	if @ex < 1
	begin
		ALTER TABLE GT_MASTER ADD SET_ALLOC_MAT_CURE_ON_OP_COMP NVARCHAR(1) NULL DEFAULT 'F' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('GT_MASTER', 'INIT_MACH_HANDL_EXP_IN_SFE');
	if @ex < 1
	begin
		ALTER TABLE GT_MASTER ADD INIT_MACH_HANDL_EXP_IN_SFE NVARCHAR(1) NULL DEFAULT 'F' WITH VALUES;
	end;

    set @ex = dbo.columnExists('GT_MASTER_HIST', 'SET_ALLOC_MAT_CURE_ON_OP_COMP');
	if @ex < 1
	begin
		ALTER TABLE GT_MASTER_HIST ADD SET_ALLOC_MAT_CURE_ON_OP_COMP NVARCHAR(1) NULL DEFAULT 'F' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('GT_MASTER_HIST', 'INIT_MACH_HANDL_EXP_IN_SFE');
	if @ex < 1
	begin
		ALTER TABLE GT_MASTER_HIST ADD INIT_MACH_HANDL_EXP_IN_SFE NVARCHAR(1) NULL DEFAULT 'F' WITH VALUES;
	end;
    
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
