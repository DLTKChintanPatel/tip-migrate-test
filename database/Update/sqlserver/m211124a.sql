/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-6084
       desc: Add new Conditional Formatting fields for shop floor listing
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm211124a'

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

  select @cnt = count(1) from CONDITIONAL_FIELD where ID = 'matHandlingExpLifeDate' and MODULE_TYPE = 'SN';
  if @cnt < 1
  begin
    insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
	values ('matHandlingExpLifeDate', 'SN', 'MATERIAL_HANDLING_LIFE_EXPIRATION_DATE', 16, 'tcmDate');
  end;
  
   select @cnt = count(1) from CONDITIONAL_FIELD where ID = 'shelfLifeWipExpirationDate' and MODULE_TYPE = 'SN';
  if @cnt < 1
  begin
    insert into CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
	values ('shelfLifeWipExpirationDate', 'SN', 'SHELF_LIFE_WIP_EXPIRATION_DATE', 17, 'tcmDate');
  end;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
