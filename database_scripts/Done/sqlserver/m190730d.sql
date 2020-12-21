/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/30/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: Add NC Type settings for custom email notifications
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190730d'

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
		  WHERE PARENT_OBJECT_ID = OBJECT_ID('NC_TYPE_EXT')
		  AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
		  WHERE NAME = N'NOTI_TEMPLT_WARN_USER'
		  AND object_id = OBJECT_ID(N'NC_TYPE_EXT'));
              
        OPEN constraint_cur;
        
        FETCH NEXT FROM constraint_cur INTO @cname;
        
        WHILE @@FETCH_STATUS = 0
        BEGIN
          EXEC('ALTER TABLE NC_TYPE_EXT DROP CONSTRAINT ' + @cname);
        
          FETCH NEXT FROM constraint_cur INTO @cname;
        END;
        
        CLOSE constraint_cur;
        DEALLOCATE constraint_cur;
   -- DELETE THE CONSTRAINT FIRST  -ENDS
	
	set @ex = dbo.columnExists('NC_TYPE_EXT', 'NOTI_TEMPLT_WARN_USER');
	if @ex > 0
	begin
		ALTER TABLE NC_TYPE_EXT DROP COLUMN NOTI_TEMPLT_WARN_USER;
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_EXT', 'NOTI_TEMPLT_WARN_USER');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT ADD NOTI_TEMPLT_WARN_USER NVARCHAR(100) DEFAULT('Default NC Escalation Template');
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_EXT', 'NOTI_TEMPLT_REASSIGNED');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT ADD NOTI_TEMPLT_REASSIGNED NVARCHAR(100) DEFAULT('Default NC Notification Template');	
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_EXT_HIST', 'NOTI_TEMPLT_REASSIGNED');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_EXT_HIST ADD NOTI_TEMPLT_REASSIGNED NVARCHAR(100);	
	end;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go