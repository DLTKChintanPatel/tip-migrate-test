/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/26/2019
   versions: 10.0.0.08
      issue: TQ-1516
       desc: SQL to create triggers for the tables that have no trigger but sequence (applicable to only oracle database)
 New Fields: N/A
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191126f'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.08';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	
	-- ----------------------------------------------------------------------
	--			Oracle only SQL
	-- ----------------------------------------------------------------------
	
	execute update_end_step @p_update_filename = @filename;
end
go
