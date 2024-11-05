/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 30/03/2021
   versions: 10.0.0.16
   issue: TWJ-3743
   desc:  Create Missing NC_PWADMIN_EXT records 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @NcPwadminCursor CURSOR;
DECLARE @BusinessUnit NVARCHAR(3);
DECLARE @SecurityGroup NVARCHAR(10);
DECLARE @NcPwadminPk NUMERIC(10,0);
select @filename = 'm210330a'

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
	SET @NcPwadminCursor = CURSOR FOR
	SELECT NC_PWADMIN_PK, BUSINESS_UNIT, SECURITY_GROUP FROM NC_PWADMIN
	 
	OPEN @NcPwadminCursor
	FETCH NEXT FROM @NcPwadminCursor 
	INTO @NcPwadminPk, @BusinessUnit, @SecurityGroup
	
	WHILE @@FETCH_STATUS = 0
	BEGIN
		IF NOT EXISTS (SELECT * FROM NC_PWADMIN_EXT WHERE NC_PWADMIN_PK = @NcPwadminPk)
		BEGIN	
			INSERT INTO NC_PWADMIN_EXT (NC_PWADMIN_PK, BUSINESS_UNIT, SECURITY_GROUP, ALLOW_MODIFY_NC_WORKFLOW) VALUES(@NcPwadminPk, @BusinessUnit, @SecurityGroup, 'T');
		END;
		FETCH NEXT FROM @NcPwadminCursor
		INTO @NcPwadminPk, @BusinessUnit, @SecurityGroup;
	END;
	
	CLOSE @NcPwadminCursor;
	DEALLOCATE @NcPwadminCursor;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go