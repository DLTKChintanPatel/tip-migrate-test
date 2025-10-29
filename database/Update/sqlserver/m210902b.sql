/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/02/2021
   versions: 10.0.0.16
      issue: TWJ-4543
       desc: Added server timezoneId for all existing business Unit
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @BusinessUnitCursor CURSOR;
DECLARE @BusinessUnit NVARCHAR(3);
DECLARE @BusinessUnitRev numeric(10,0);
DECLARE @BusinessUnitPk numeric(10,0);
select @filename = 'm210902b'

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
	
	SET @BusinessUnitCursor = CURSOR FOR SELECT BUSINESS_UNIT, BUSINESS_UNIT_REV, G_BUSINESS_UNIT_PK FROM G_BUSINESS_UNIT;
	OPEN @BusinessUnitCursor 
	FETCH NEXT FROM @BusinessUnitCursor INTO @BusinessUnit, @BusinessUnitRev, @BusinessUnitPk
	WHILE @@FETCH_STATUS = 0
	BEGIN
		IF NOT EXISTS (SELECT 1 FROM G_BUSINESS_UNIT_EXT WHERE G_BUSINESS_UNIT_PK = @BusinessUnitPk)
		BEGIN
			INSERT INTO G_BUSINESS_UNIT_EXT (G_BUSINESS_UNIT_PK, BUSINESS_UNIT, BUSINESS_UNIT_REV, TIME_ZONE_ID)
				VALUES(@BusinessUnitPK, @BusinessUnit, @BusinessUnitRev, '$(timeZoneId)');
		END
		FETCH NEXT FROM @BusinessUnitCursor INTO @BusinessUnit, @BusinessUnitRev, @BusinessUnitPk
	END;
	CLOSE @BusinessUnitCursor ;
	DEALLOCATE @BusinessUnitCursor;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go





