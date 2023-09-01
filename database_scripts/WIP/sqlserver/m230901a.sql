/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 09/01/2023
   versions: 10.0.0.17
      issue: 1980122
       desc: Updating DEF_LOC_VALIDATE and FORCE_DEFECT_LOC to default value in NC_TYPE, NC_TYPE_HIST, NC_TYPE_EXT and NC_TYPE_EXT_HIST tables.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm230901a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	set @ex = dbo.columnExists('NC_TYPE', 'DEF_LOC_VALIDATE');
	if @ex > 0
	begin
		UPDATE NC_TYPE SET DEF_LOC_VALIDATE = 'O';
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_HIST', 'DEF_LOC_VALIDATE');
	if @ex > 0
	begin
		UPDATE NC_TYPE_HIST SET DEF_LOC_VALIDATE = 'O';
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_EXT', 'FORCE_DEFECT_LOC');
	if @ex > 0
	begin
		UPDATE NC_TYPE_EXT SET FORCE_DEFECT_LOC = 'F';
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'FORCE_DEFECT_LOC');
	if @ex > 0
	begin
		UPDATE NC_TYPE_EXT_HIST SET FORCE_DEFECT_LOC = 'F';
	end;

  	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go