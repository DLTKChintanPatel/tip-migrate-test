/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 12/10/2020
   versions: 10.0.0.15
      issue: TWJ-2100
       desc: Assoiciate LOGINID linked to PERSONNEL_ID in TM_PERSONNEL table where LOGINID is null.
*/

DECLARE @filename VARCHAR(10)
DECLARE @res INT
DECLARE @cnt INT
DECLARE @cnt1 INT
select @filename = 'm201210b'

DECLARE @db_cursor CURSOR;
DECLARE @personnel_id NVARCHAR(20);
DECLARE @login_id NVARCHAR(8);
DECLARE @pisn NUMERIC(10,0);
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
	
	SET @db_cursor = CURSOR FOR SELECT PERSONNEL_ID, LOGINID FROM AC_IDS WHERE PERSONNEL_ID IS NOT NULL; 
	OPEN @db_cursor
	FETCH NEXT FROM @db_cursor INTO @personnel_id, @login_id;
	WHILE @@FETCH_STATUS = 0  
		BEGIN
			select @cnt = count(1) from TM_PERSONNEL WHERE PERSONNEL_ID = @personnel_id AND LOGINID = @login_id
			if @cnt < 1
			BEGIN
				SELECT @cnt1 = count(1) FROM TM_PERSONNEL WHERE PERSONNEL_ID = @personnel_id AND LOGINID IS NULL;
				if @cnt1 = 1
					BEGIN
						SELECT @pisn = PISN, @revision = REVISION FROM TM_PERSONNEL WHERE PERSONNEL_ID = @personnel_id AND LOGINID IS NULL;
						UPDATE TM_PERSONNEL SET LOGINID = @login_id WHERE PISN = @pisn;
						UPDATE TM_PERSONNEL_AUDIT SET LOGINID = @login_id WHERE PISN = @pisn AND REVISION = @revision;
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
