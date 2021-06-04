/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 03/06/2021
   versions: 10.0.0.16
   issue: TWJ-1695
   desc:  Create Missing RI_PWADMIN_EXT records 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @RiPwadminCursor CURSOR;
DECLARE @BusinessUnit NVARCHAR(3);
DECLARE @SecurityGroup NVARCHAR(10);
DECLARE @RiPwadminPk NUMERIC(10,0);
select @filename = 'm210630b'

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
	SET @RiPwadminCursor = CURSOR FOR
	SELECT RI_PWADMIN_PK, BUSINESS_UNIT, SECURITY_GROUP FROM RI_PWADMIN
	 
	OPEN @RiPwadminCursor
	FETCH NEXT FROM @RiPwadminCursor 
	INTO @RiPwadminPk, @BusinessUnit, @SecurityGroup
	
	WHILE @@FETCH_STATUS = 0
	BEGIN
		IF NOT EXISTS (SELECT * FROM RI_PWADMIN_EXT WHERE RI_PWADMIN_PK = @RiPwadminPk)
		BEGIN	
			INSERT INTO RI_PWADMIN_EXT VALUES(@RiPwadminPk, @BusinessUnit, @SecurityGroup, 'T');
		END;
		FETCH NEXT FROM @RiPwadminCursor
		INTO @RiPwadminPk, @BusinessUnit, @SecurityGroup;
	END;
	
	CLOSE @RiPwadminCursor;
	DEALLOCATE @RiPwadminCursor;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go