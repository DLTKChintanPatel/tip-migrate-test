/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 01/04/2024
   versions: 10.18
      issue: 2060890
       desc: Create new fields for conditional formatting and update existing display names
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm240104i'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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

	

	-- Conditional Formatting --

	select @cnt = count(1) from conditional_field where id = 'remainingHandlingLifeMinutes' and module_type = 'TCM_VIEW_TRANSACTION';
	if @cnt < 1
        BEGIN
            insert into conditional_field (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) values ('remainingHandlingLifeMinutes', 'TCM_VIEW_TRANSACTION', 'REMAINING_HANDLING_LIFE_MINUTES', 9, 'numeric' );
        End;

    select @cnt = count(1) from conditional_field where id = 'handlingLifeExpirationDate' and module_type = 'TCM_VIEW_TRANSACTION';
	if @cnt < 1
        BEGIN
            insert into conditional_field (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) values ('handlingLifeExpirationDate', 'TCM_VIEW_TRANSACTION', 'HANDLING_LIFE_EXPIRATION_DATE', 10, 'tcmDate' );
        End;

    select @cnt = count(1) from conditional_field where id = 'roomTemperatureExpirationDate' and module_type = 'TCM_VIEW_TRANSACTION';
    if @cnt = 1
        BEGIN
            update conditional_field set display_key = 'MECHANICAL_LIFE_EXPIRATION_DATE' where id = 'roomTemperatureExpirationDate' and module_type = 'TCM_VIEW_TRANSACTION';
        END;

    select @cnt = count(1) from conditional_field where id = 'remainingRoomMinutes' and module_type = 'TCM_VIEW_TRANSACTION';
    if @cnt = 1
        BEGIN
            update conditional_field set display_key = 'REMAINING_MECHANICAL_LIFE_MINUTES' where id ='remainingRoomMinutes' and module_type = 'TCM_VIEW_TRANSACTION';
        END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go