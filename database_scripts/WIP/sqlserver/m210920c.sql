/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/20/2021
   versions: 10.0.0.16
      issue: TWJ-4547
       desc: Populate data for CONDITIONAL_FORMAT_ID column
*/

DECLARE @filename varchar(10)
select @filename = 'm210920c'
DECLARE @res int

DECLARE @ex int
DECLARE @zid int

DECLARE @oId nvarchar(8)
DECLARE @fName nvarchar(255)
DECLARE @mType nvarchar(20)
DECLARE @cnt int
DECLARE @cur CURSOR;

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
	SET @ex = dbo.columnExists('CONDITIONAL_FORMAT', 'CONDITIONAL_FORMAT_ID');
		IF @ex > 0
		BEGIN
			SELECT @zid = COUNT(1) FROM Z_GLOBAL_ID WHERE NAME = 'CONDITIONAL_FORMAT_KEY';
			IF @zid < 1 
				SET @cnt = 0;
			ELSE 
				SELECT @cnt = NEXT_ID FROM Z_GLOBAL_ID WHERE NAME = 'CONDITIONAL_FORMAT_KEY';
			
			SET @cur = CURSOR FOR 
				SELECT OWNER_ID, FORMAT_NAME, MODULE_TYPE FROM CONDITIONAL_FORMAT
				
			OPEN @cur
				FETCH NEXT FROM @cur INTO @oId, @fName, @mType
				WHILE @@FETCH_STATUS = 0
				BEGIN
					SET @cnt += 1;
					UPDATE CONDITIONAL_FORMAT SET CONDITIONAL_FORMAT_ID = @cnt 
					WHERE OWNER_ID = @oId AND FORMAT_NAME = @fName AND MODULE_TYPE = @mType
					
					FETCH NEXT FROM @cur INTO @oId, @fName, @mType
				END
			CLOSE @cur;
			DEALLOCATE @cur;

			SET @cnt += 1;
			IF @zid < 1 
				INSERT INTO Z_GLOBAL_ID VALUES ('CONDITIONAL_FORMAT_KEY', @cnt);
			ELSE 
				UPDATE Z_GLOBAL_ID SET NEXT_ID = @cnt WHERE NAME = 'CONDITIONAL_FORMAT_KEY';
		END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go