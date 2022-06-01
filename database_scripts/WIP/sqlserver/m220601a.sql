/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 06/01/2022
   versions: 10.0.0.17
      issue: TWJ-8034
       desc: Updating TIME_ZONE_ID of G_INTERFACE_PROFILE to Business Unit time zone in place of UTC
*/

DECLARE @filename NVARCHAR(10);
DECLARE @profileName NVARCHAR(21);
DECLARE @res int;
DECLARE @PROFILE_NAMES CURSOR;

select @filename = 'm220601a'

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
		  
	BEGIN
		SET @profileName = '';
	
		SET @PROFILE_NAMES = CURSOR FOR
			 SELECT PROFILE_NAME FROM G_INTERFACE_PROFILE WHERE MRP_TYPE = 'TIPQA' AND TIME_ZONE_ID = 'UTC';

		OPEN @PROFILE_NAMES 
			FETCH NEXT FROM @PROFILE_NAMES 
			INTO @profileName
			
			WHILE @@FETCH_STATUS = 0
			BEGIN
                UPDATE G_INTERFACE_PROFILE SET TIME_ZONE_ID = (
					SELECT buext.TIME_ZONE_ID FROM G_BUSINESS_UNIT_EXT buext
					WHERE buext.BUSINESS_UNIT_REV = (SELECT MAX(buext2.BUSINESS_UNIT_REV) FROM G_BUSINESS_UNIT_EXT buext2 WHERE buext2.BUSINESS_UNIT = buext.BUSINESS_UNIT)
					and buext.BUSINESS_UNIT = (SELECT BUSINESS_UNIT FROM G_INTERFACE_PROFILE_BU WHERE PROFILE_NAME = @profileName)
				)
				WHERE PROFILE_NAME = @profileName;
                
				FETCH NEXT FROM @PROFILE_NAMES 
				INTO @profileName
			END
		CLOSE @PROFILE_NAMES ;
		DEALLOCATE @PROFILE_NAMES;
	END

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go