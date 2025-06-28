/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 12/12/2022
   versions: 10.0.0.17
   issue: TWJ-7598
   desc: Update Q_FIELD_ID field in Q_TYPE_QUICKFIELD table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm221212a'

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

	set @ex = dbo.columnExists('Q_TYPE_QUICKFIELD', 'Q_FIELD_ID');
	if @ex = 1
	begin
		UPDATE Q_TYPE_QUICKFIELD SET Q_FIELD_ID = 874 WHERE Q_TYPE = 'MANUFAC_PLAN' and Q_FIELD_ID = 879;
	end;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go