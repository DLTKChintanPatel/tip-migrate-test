/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/24/2021
   versions: 10.0.0.16
      issue: TWJ-4547
       desc: Update column OP_GROUP_NAME with valid data to the CONDITIONAL_FIELD table
*/

DECLARE @filename varchar(10)
select @filename = 'm210924f'
DECLARE @res int

DECLARE @exn int
DECLARE @exd int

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
	
	SELECT @exn = COUNT(1) FROM CONDITIONAL_FIELD WHERE MODULE_TYPE = 'SN' AND OP_GROUP_NAME = 'number';
	IF @exn > 0
	BEGIN
		UPDATE CONDITIONAL_FIELD SET OP_GROUP_NAME = 'numeric' WHERE MODULE_TYPE = 'SN' and OP_GROUP_NAME = 'number';
	END;
	
	SELECT @exn = COUNT(1) FROM CONDITIONAL_FIELD WHERE MODULE_TYPE = 'SN' AND OP_GROUP_NAME = 'datetime';
	IF @exn > 0
	BEGIN
		UPDATE CONDITIONAL_FIELD SET OP_GROUP_NAME = 'tcmDate' WHERE MODULE_TYPE = 'SN' and OP_GROUP_NAME = 'datetime';
	END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go