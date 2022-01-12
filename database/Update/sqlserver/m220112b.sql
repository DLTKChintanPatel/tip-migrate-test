/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 01/12/2022
   versions: 10.0.0.16
      issue: TWJ-6536
	  desc:  Update DB_Field for DUE_DATE for FME Process query
 New Fields: 
*/
DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm220112b'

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
	select @cnt = count(1) from q_field where id = 1134 AND DB_FIELD = 'FME_RECORD.DATE_DUE';
	if @cnt > 0
	BEGIN
		update q_field set DB_FIELD = 'FME_RECORD.DUE_DATE' where id = 1134;
    END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go