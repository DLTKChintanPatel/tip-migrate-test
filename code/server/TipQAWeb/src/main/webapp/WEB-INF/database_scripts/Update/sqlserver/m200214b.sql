/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/12/2020
   versions: 10.0.0.10
      issue: 39428
       desc: Modified STG_COMM_CODE table
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200214b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.10';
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

	-- DELETE THE CONSTRAINT FIRST  -BEGINS
		DECLARE @cname  NVARCHAR(128);
        DECLARE constraint_cur CURSOR
          FOR select D.NAME constraint_name
          FROM SYS.TABLES T
		  JOIN SYS.DEFAULT_CONSTRAINTS D ON D.PARENT_OBJECT_ID = T.OBJECT_ID
		  JOIN SYS.COLUMNS C ON C.OBJECT_ID = T.OBJECT_ID AND C.COLUMN_ID = D.PARENT_COLUMN_ID
		  WHERE T.NAME = 'STG_COMM_CODE'
		  AND C.NAME = 'HOST_LAST_IMPORT_DATE'
              
        OPEN constraint_cur;
        
        FETCH NEXT FROM constraint_cur INTO @cname;
        
        WHILE @@FETCH_STATUS = 0
        BEGIN
          EXEC('ALTER TABLE STG_COMM_CODE DROP CONSTRAINT ' + @cname);
        
          FETCH NEXT FROM constraint_cur INTO @cname;
        END;
        
        CLOSE constraint_cur;
        DEALLOCATE constraint_cur;
    -- DELETE THE CONSTRAINT FIRST  -ENDS
	
	UPDATE STG_COMM_CODE SET HOST_LAST_IMPORT_DATE = GETDATE();
	-- alter the table
	IF COL_LENGTH('STG_COMM_CODE','HOST_LAST_IMPORT_DATE') IS NOT NULL
	 ALTER TABLE STG_COMM_CODE ALTER COLUMN HOST_LAST_IMPORT_DATE DATETIME NOT NULL;

	-- add the default constraints
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_COMM_CODE'
    AND column_name = 'HOST_LAST_IMPORT_DATE' AND column_default is NULL)
	 ALTER TABLE STG_COMM_CODE ADD DEFAULT GETDATE() FOR HOST_LAST_IMPORT_DATE;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_COMM_CODE'
    AND column_name = 'TRANS_TYPE' AND column_default is NULL)
	 ALTER TABLE STG_COMM_CODE ADD DEFAULT 'A' FOR TRANS_TYPE;
  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go