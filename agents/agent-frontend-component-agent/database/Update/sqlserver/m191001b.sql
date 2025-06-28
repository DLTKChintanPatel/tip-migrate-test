/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 10/01/2019
    versions: 10.0.0.6	
      issue: 
       desc: Remove incorrect entries from Q_TYPE_QUICKFIELD
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191001b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
	Delete From Q_TYPE_QUICKFIELD Where Q_TYPE = 'MANUFAC_PLAN' And Q_FIELD_ID IN (805, 806, 807, 808, 809, 810);
	
	execute update_end_step @p_update_filename = @filename;
end
go

