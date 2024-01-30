/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Noah Ratzburg	
       date: 05/05/2022
   versions: 10.0.0.17
      issue: TWJ-7724
       desc: Error in SecurityGroupService.java CM_PWADMIN default values were not being set 
			 properly (ALLOW_SUBSCRIBE_OWN_LOGIN and ALLOW_SUBSCRIBE_ALL_LOGIN both to true). 
			 Scripts x220503b corrected this issue.
			 This script updates all values where ALLOW_SUBSCRIBE_OWN_LOGIN and ALLOW_SUBSCRIBE_ALL_LOGIN 
			 are both true to default values.
*/
DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220505a'

DECLARE @AllowSubscribeOwnLogin NVARCHAR(1);
DECLARE @AllowSubscribeAllLogin NVARCHAR(1);
DECLARE @CmPwadminPk numeric(10,0);
DECLARE @CmPwadminCursor CURSOR;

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
	SET @CmPwadminCursor = CURSOR FOR 
	SELECT ALLOW_SUBSCRIBE_OWN_LOGIN, ALLOW_SUBSCRIBE_ALL_LOGIN, CM_PWADMIN_PK FROM CM_PWADMIN;
	
	OPEN @CmPwadminCursor
	
	FETCH NEXT FROM @CmPwadminCursor INTO @AllowSubscribeOwnLogin, @AllowSubscribeAllLogin, @CmPwadminPk
	WHILE @@FETCH_STATUS = 0
	BEGIN
		IF (@AllowSubscribeOwnLogin = 'T' AND @AllowSubscribeAllLogin = 'T')
		BEGIN
			UPDATE CM_PWADMIN
			SET ALLOW_SUBSCRIBE_OWN_LOGIN='T', ALLOW_SUBSCRIBE_ALL_LOGIN='F'
			WHERE CM_PWADMIN_PK=@CmPwadminPk;
		END;	
		
		FETCH NEXT FROM @CmPwadminCursor INTO @AllowSubscribeOwnLogin, @AllowSubscribeAllLogin, @CmPwadminPk
	END;
	
	CLOSE @CmPwadminCursor;
	DEALLOCATE @CmPwadminCursor;
    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go