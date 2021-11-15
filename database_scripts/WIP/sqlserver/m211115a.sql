/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/15/2021
   versions: 10.0.0.16
      issue: TWJ-5927
       desc: Increasing size of column AS_SAMP_MTHD_DFLT of RI_SETUP table
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm211115a'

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

    Alter table RI_SETUP alter column AS_SAMP_MTHD_DFLT nvarchar(20);


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
