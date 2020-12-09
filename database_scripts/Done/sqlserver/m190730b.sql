/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/30/2019
   versions: WEB
      issue: TQ-168
       desc: 
 New Fields: G_UI_ELEMENTS_REVISION
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190730b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
	set @ex = dbo.columnExists('G_UI_RECORDS_TO_ELEMENTS', 'G_UI_ELEMENTS_REVISION');
	if @ex < 1
	begin
		ALTER TABLE G_UI_RECORDS_TO_ELEMENTS ADD G_UI_ELEMENTS_REVISION numeric(10,0);	
	end;

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go
