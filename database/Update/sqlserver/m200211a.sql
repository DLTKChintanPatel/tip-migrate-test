/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K.
       date: 02/11/2020
   versions: 10.0.0.10
      issue: 
       desc: Remove join for CALINE_CA_CO from q_join as it is now hardcoded into query
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200211a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.10';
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
	
	delete from q_join
	where q_type = 'CA'
	and join_table = 'CALINE_CA_CO';
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
