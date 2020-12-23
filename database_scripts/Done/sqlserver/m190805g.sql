/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/05/2019
   versions: WEB
      issue: 
       desc: Remove R_STATUS and add SESSION_ID to G_LOGGED_IN_USERS
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190805g'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
          FOR SELECT NAME constraint_name
          FROM SYS.DEFAULT_CONSTRAINTS 
	      WHERE PARENT_OBJECT_ID = OBJECT_ID('G_LOGGED_IN_USERS')
	      AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
		  WHERE NAME = N'R_STATUS'
		  AND object_id = OBJECT_ID(N'G_LOGGED_IN_USERS'));
              
        OPEN constraint_cur;
        
        FETCH NEXT FROM constraint_cur INTO @cname;
        
        WHILE @@FETCH_STATUS = 0
        BEGIN
          EXEC('ALTER TABLE G_LOGGED_IN_USERS DROP CONSTRAINT ' + @cname);
        
          FETCH NEXT FROM constraint_cur INTO @cname;
        END;
        
        CLOSE constraint_cur;
        DEALLOCATE constraint_cur;
   -- DELETE THE CONSTRAINT FIRST  -ENDS
	
	set @ex = dbo.columnExists('G_LOGGED_IN_USERS', 'R_STATUS');
	if @ex > 0
	begin
		ALTER TABLE G_LOGGED_IN_USERS DROP COLUMN R_STATUS;
	end;
	
	set @ex = dbo.columnExists('G_LOGGED_IN_USERS', 'SESSION_ID');
	if @ex < 1
	begin
		ALTER TABLE G_LOGGED_IN_USERS ADD SESSION_ID nvarchar(100) NOT NULL;	
	end;
	
	set @ex = dbo.indexExists('G_LOGGED_IN_USERS', 'G_LOGGED_IN_USERS_001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX G_LOGGED_IN_USERS_001 ON G_LOGGED_IN_USERS (BUSINESS_UNIT,LOGINID,SESSION_ID);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go