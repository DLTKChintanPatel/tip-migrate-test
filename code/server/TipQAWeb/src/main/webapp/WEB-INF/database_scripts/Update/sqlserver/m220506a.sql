/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 05/06/2022
   versions: 10.0.0.17
      issue: TWJ-7735
       desc: Removed APPLIES_TO_SFE column from G_MOTD_EXT table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @cname  NVARCHAR(128)
SELECT @filename = 'm220506a'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	
	SET @ex = dbo.columnExists('G_MOTD_EXT', 'APPLIES_TO_SFE');
	IF @ex > 0
	  BEGIN
	    DECLARE constraint_cur CURSOR
		FOR SELECT NAME constraint_name
		FROM SYS.DEFAULT_CONSTRAINTS 
		WHERE PARENT_OBJECT_ID = OBJECT_ID(N'G_MOTD_EXT')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
		WHERE NAME = N'APPLIES_TO_SFE'
		AND object_id = OBJECT_ID(N'G_MOTD_EXT'));
			
		OPEN constraint_cur;

		FETCH NEXT FROM constraint_cur INTO @cname;

		WHILE @@FETCH_STATUS = 0
		  BEGIN
		    EXEC('ALTER TABLE G_MOTD_EXT DROP CONSTRAINT ' + @cname);
		    FETCH NEXT FROM constraint_cur INTO @cname;
		  END;

		CLOSE constraint_cur;
		DEALLOCATE constraint_cur;
		SET @cname = NULL
	  
		ALTER TABLE G_MOTD_EXT DROP COLUMN APPLIES_TO_SFE;
	  END
 
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
  END
GO