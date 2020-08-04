/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 08/04/2020
   versions: 10.0.0.14
      issue: TWJ-833
       desc: When searching for a Asset Status the dropdown should include the Asset Status Description
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200804a'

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
	UPDATE Q_OP_GROUP SET QUERY = 'select gt_status_code as "VAL", status_desc as "NAME" from gt_status where business_unit in ( :buList ) and r_status = ''A''' WHERE NAME = 'gtStatCode'
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
