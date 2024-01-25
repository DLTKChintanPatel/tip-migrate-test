/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 06/02/2020
   versions: 10.0.0.13
   issue: TQ-2316
   desc: ADD ELEMENT_SPEC_INPUT_TYPE AND ELEMENT_SPEC_INPUT_VALUE COLUMN in SN_CUSTOM_DATA
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200602b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.13';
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
		
	set @ex = dbo.columnExists('SN_CUSTOM_DATA', 'ELEMENT_SPEC_INPUT_TYPE');
	if @ex < 1
	begin
		ALTER TABLE SN_CUSTOM_DATA ADD ELEMENT_SPEC_INPUT_TYPE nvarchar(20);
	end;
	
   	set @ex = dbo.columnExists('SN_CUSTOM_DATA', 'ELEMENT_SPEC_INPUT_VALUE');
    if @ex < 1
    begin
        ALTER TABLE SN_CUSTOM_DATA ADD ELEMENT_SPEC_INPUT_VALUE nvarchar(20);
    end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go