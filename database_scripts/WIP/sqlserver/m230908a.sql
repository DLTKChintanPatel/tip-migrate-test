/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   mods by: Enosis Solutions
   date: 09/08/2023
   versions: 10.0.0.17
   issue: 1980511
   desc:  Update G_OPERATION_EXT set ALLOW_PROCESS_PRERELEASE_TCM to 'F' where ALLOW_PROCESS_PRERELEASE_TCM is null
*/ 

DECLARE @filename varchar(10)
select @filename = 'm230908a'
DECLARE @res int

DECLARE @cnt int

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
	SET @cnt = dbo.columnExists('G_OPERATION_EXT', 'ALLOW_PROCESS_PRERELEASE_TCM');
  IF @cnt > 0
	BEGIN
		UPDATE G_OPERATION_EXT SET ALLOW_PROCESS_PRERELEASE_TCM = 'F'
		WHERE ALLOW_PROCESS_PRERELEASE_TCM IS NULL
	END;
 
    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go