/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Chintan
       date: 01/21/2021
   versions: 10.0.0.15
      issue: TWJ-2427
       desc: Assoiciate PERSONNEL_ID linked to LOGINID in AC_IDS table where PERSONNEL_ID is null.
 New Fields: 
*/
DECLARE @filename VARCHAR(10)
DECLARE @res INT
DECLARE @cnt INT
DECLARE @cnt1 INT
select @filename = 'm210124a'

DECLARE @db_cursor CURSOR;
DECLARE @personnel_id NVARCHAR(50);
DECLARE @login_id NVARCHAR(8);
DECLARE @revision NUMERIC(10,0);

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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

	SET @db_cursor = CURSOR FOR SELECT PERSONNEL_ID, LOGINID FROM TM_PERSONNEL WHERE PERSONNEL_ID IS NOT NULL;
	OPEN @db_cursor
	FETCH NEXT FROM @db_cursor INTO @personnel_id, @login_id;
	WHILE @@FETCH_STATUS = 0  
		BEGIN
			select @cnt = count(1) FROM AC_IDS WHERE PERSONNEL_ID = @personnel_id AND LOGINID = @login_id		
			if @cnt < 1
			BEGIN
				SELECT @cnt1 = count(1) FROM AC_IDS WHERE LOGINID = @login_id AND PERSONNEL_ID IS NULL;
				if @cnt1 = 1
					BEGIN
						SELECT @revision = REVISION FROM AC_IDS WHERE LOGINID = @login_id AND PERSONNEL_ID IS NULL;
						UPDATE AC_IDS SET PERSONNEL_ID = @personnel_id WHERE LOGINID = @login_id;
						UPDATE AC_IDS_AUDIT SET PERSONNEL_ID = @personnel_id WHERE LOGINID = @login_id AND REVISION = @revision;
					END;
			END;

			FETCH NEXT FROM @db_cursor INTO @personnel_id, @login_id;
		END;
	CLOSE @db_cursor;
	DEALLOCATE @db_cursor;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

 