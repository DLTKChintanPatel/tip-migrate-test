/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 13/08/2020
   versions: 10.0.0.14
      issue: TWJ-912
       desc: update values of column IS_DEFAULT in table GT_TOOL_CRITICALITY
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200813d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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
	UPDATE GT_TOOL_CRITICALITY
	SET IS_DEFAULT = 
	CASE WHEN DATE_REVISED = (
		SELECT MAX(DATE_REVISED)
		FROM GT_TOOL_CRITICALITY GTSUB
		WHERE GT_TOOL_CRITICALITY.BUSINESS_UNIT = GTSUB.BUSINESS_UNIT
		GROUP BY BUSINESS_UNIT) THEN 'T'
		
		ELSE 'F'
	END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go