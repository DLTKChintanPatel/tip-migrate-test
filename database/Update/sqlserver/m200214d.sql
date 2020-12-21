/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/12/2020
   versions: 10.0.0.10
      issue: 39428
       desc: Modified STG_LOCATION_CODES table
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200214d'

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
          FOR select d.name constraint_name
          from sys.tables t
		  join sys.default_constraints d on d.parent_object_id = t.object_id
		  join sys.columns c on c.object_id = t.object_id and c.column_id = d.parent_column_id
		  where t.name = 'STG_LOCATION_CODES'
		  and c.name = 'HOST_LAST_IMPORT_DATE'
              
        OPEN constraint_cur;
        
        FETCH NEXT FROM constraint_cur INTO @cname;
        
        WHILE @@FETCH_STATUS = 0
        BEGIN
          EXEC('ALTER TABLE STG_LOCATION_CODES DROP CONSTRAINT ' + @cname);
        
          FETCH NEXT FROM constraint_cur INTO @cname;
        END;
        
        CLOSE constraint_cur;
        DEALLOCATE constraint_cur;
    -- DELETE THE CONSTRAINT FIRST  -ENDS

	UPDATE STG_LOCATION_CODES SET HOST_LAST_IMPORT_DATE = GETDATE();
	-- alter the table
	IF COL_LENGTH('STG_LOCATION_CODES','HOST_LAST_IMPORT_DATE') IS NOT NULL
	 ALTER table STG_LOCATION_CODES alter column HOST_LAST_IMPORT_DATE datetime not null;

	-- add the default constraints
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_LOCATION_CODES'
    AND column_name = 'HOST_LAST_IMPORT_DATE' AND column_default is NULL)
	 Alter table STG_LOCATION_CODES add default getDate() for HOST_LAST_IMPORT_DATE;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_LOCATION_CODES'
     AND column_name = 'TRANS_TYPE' AND column_default is NULL)
	 ALTER TABLE STG_LOCATION_CODES ADD DEFAULT 'A' FOR TRANS_TYPE;
	
	IF COL_LENGTH('STG_LOCATION_CODES','HOST_MRP_TYPE') IS NOT NULL
	 ALTER TABLE STG_LOCATION_CODES ALTER COLUMN HOST_MRP_TYPE NVARCHAR(20) NOT NULL;
  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go