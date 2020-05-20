/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj J Patel
       date: 08/08/2019
   versions: 10.0.0-TIPWEB.04
      issue: 37188
       desc: Identify element if data can be carry forward to next screen or not
 New Fields: N/A
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190808d'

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
  IF COL_LENGTH('G_UI_ELEMENTS','CARRY_FORWARD_DATA') IS NULL
    alter table G_UI_ELEMENTS add CARRY_FORWARD_DATA nvarchar(1);
	

end
go
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190808d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

	
	update G_UI_ELEMENTS set CARRY_FORWARD_DATA = 'F';
    
    IF COL_LENGTH('G_UI_ELEMENTS','CARRY_FORWARD_DATA') IS NOT NULL
      alter table G_UI_ELEMENTS alter column CARRY_FORWARD_DATA nvarchar(1) not null;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go