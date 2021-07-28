/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 07/28/2020
   versions: 10.0.0.16
      issue: TWJ-2491
       desc: Add CHAR_DIMENSION_PROPERTIES field in IP_CRITERIA, RI_CRITERIA, IP_RESULT, IP_RESULT_AUDIT, RI_RESULT, RI_RESULT_AUDIT table, 
			 Add menu item in AC_MENU_WEB for Characteristic Management screen
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210728b'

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
	
	set @ex = dbo.columnExists('IP_CRITERIA', 'CHAR_DIMENSION_PROPERTIES');
	if @ex < 1
	begin
		ALTER TABLE IP_CRITERIA ADD CHAR_DIMENSION_PROPERTIES NVARCHAR(MAX) NULL;
	end;

	set @ex = dbo.columnExists('RI_CRITERIA', 'CHAR_DIMENSION_PROPERTIES');
	if @ex < 1
	begin
		ALTER TABLE RI_CRITERIA ADD CHAR_DIMENSION_PROPERTIES NVARCHAR(MAX) NULL;
	end;

	set @ex = dbo.columnExists('IP_CRITERIA_HIST', 'CHAR_DIMENSION_PROPERTIES');
	if @ex < 1
	begin
		ALTER TABLE IP_CRITERIA_HIST ADD CHAR_DIMENSION_PROPERTIES NVARCHAR(MAX) NULL;
	end;

	set @ex = dbo.columnExists('IP_RESULT', 'CHAR_DIMENSION_PROPERTIES');
	if @ex < 1
	begin
		ALTER TABLE IP_RESULT ADD CHAR_DIMENSION_PROPERTIES NVARCHAR(MAX) NULL;
	end;

	set @ex = dbo.columnExists('IP_RESULT_AUDIT', 'CHAR_DIMENSION_PROPERTIES');
	if @ex < 1
	begin
		ALTER TABLE IP_RESULT_AUDIT ADD CHAR_DIMENSION_PROPERTIES NVARCHAR(MAX) NULL;
	end;

	set @ex = dbo.columnExists('RI_RESULT', 'CHAR_DIMENSION_PROPERTIES');
	if @ex < 1
	begin
		ALTER TABLE RI_RESULT ADD CHAR_DIMENSION_PROPERTIES NVARCHAR(MAX) NULL;
	end;

	set @ex = dbo.columnExists('RI_RESULT_AUDIT', 'CHAR_DIMENSION_PROPERTIES');
	if @ex < 1
	begin
		ALTER TABLE RI_RESULT_AUDIT ADD CHAR_DIMENSION_PROPERTIES NVARCHAR(MAX) NULL;
	end;

    SELECT @ex = COUNT(1) FROM AC_MENU_WEB WHERE MENU_ID = 1127;
    IF @ex < 1
    BEGIN
        INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
       	VALUES (1127, 'RI', 103, 2, 'F', 'frmRiCharacteristicManagement', 'CHARACTERISTIC_MANAGEMENT');
    End;

    SELECT @ex = COUNT(1) FROM AC_MENU_WEB WHERE MENU_ID = 1128;
    IF @ex < 1
    BEGIN
        INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
       	VALUES (1128, 'IP', 11, 4, 'F', 'frmIpCharacteristicManagement', 'CHARACTERISTIC_MANAGEMENT');
    End;

    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go