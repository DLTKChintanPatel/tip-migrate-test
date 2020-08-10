/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 08/10/2020
   versions: WEB
      issue: TWJ-630
       desc: Update Query Builder values 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200810b'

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

	set @ex = dbo.columnExists('SR_CUSTOM_DATA', 'SR', 'JOIN SR_CUSTOM_DATA %1% ON G_VENDOR.V_NUMBER = %1%.V_NUMBER AND G_VENDOR.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%''');
	if @ex < 1
	begin
		
        insert into q_join (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT) values 
        ('SR_CUSTOM_DATA', 'SR', 1, 'JOIN SR_CUSTOM_DATA %1% ON G_VENDOR.V_NUMBER = %1%.V_NUMBER AND G_VENDOR.BUSINESS_UNIT = %1%.BUSINESS_UNIT AND %1%.ELEMENT_ID = %2% AND %1%.SCREEN_NAME = ''%3%''');

	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go


