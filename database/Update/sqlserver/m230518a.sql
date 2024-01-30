/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis Solutions
       date: 05/18/2023
   versions: 10.0.0.17
      issue: TWJ-9552
       desc: Update Old records for newly added filed 'ISSUED_QUANTITY'
*/

DECLARE @filename varchar(10)
select @filename = 'm230518a'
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
	
	BEGIN
		UPDATE IM_MATERIAL_ALLOCATION 
		SET IM_MATERIAL_ALLOCATION.ISSUED_QUANTITY = SN_LOWER_LEVEL.ISSUED_QUANTITY
		FROM SN_LOWER_LEVEL
		JOIN IM_MATERIAL_ALLOCATION
		ON IM_MATERIAL_ALLOCATION.SN_LOWER_LEVEL_PK = SN_LOWER_LEVEL.SN_LOWER_LEVEL_PK;
	END;
 
    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go