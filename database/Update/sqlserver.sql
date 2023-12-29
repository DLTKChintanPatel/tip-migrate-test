/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 05/16/2019
   versions: 10.18
      issue: 2060855
       desc: Updating CONDITIONAL_FIELD table to add a new row, and update 2 existing rows
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
SELECT @filename = 'ongoing'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
IF @res = 1
	BEGIN
		PRINT 'skipped ' + @filename 
	RETURN
	END
ELSE
BEGIN
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	
	SELECT @cnt = count(1) from CONDITIONAL_FIELD where ID = 'matHandlingExpLifeDate' and MODULE_TYPE = 'SN';
	IF @cnt > 0
		BEGIN
			UPDATE CONDITIONAL_FIELD
			SET DISPLAY_KEY='STAGING_LIFE_EXPIRATION_DATE'
			WHERE ID = 'matHandlingExpLifeDate' AND MODULE_TYPE = 'SN';
		END;
	
	SELECT @cnt = count(1) from CONDITIONAL_FIELD where ID = 'roomTemperatureExpirationDate' and MODULE_TYPE = 'SN';
	IF @cnt > 0
		BEGIN
			UPDATE CONDITIONAL_FIELD
			SET DISPLAY_KEY='MECHANICAL_LIFE_EXPIRATION_DATE'
			WHERE ID = 'roomTemperatureExpirationDate' AND MODULE_TYPE = 'SN';
		END;
	
	SELECT @cnt = count(1) from CONDITIONAL_FIELD where ID = 'handlingLifeExpirationDate' and MODULE_TYPE = 'SN';
	IF @cnt < 1
		BEGIN
			INSERT INTO CONDITIONAL_FIELD (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME)
			VALUES ('handlingLifeExpirationDate', 'SN', 'HANDLING_LIFE_EXPIRATION_DATE', 18, 'tcmDate');
		END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	--execute update_end_step @p_update_filename = @filename;
END
--GO