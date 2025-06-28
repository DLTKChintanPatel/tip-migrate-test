/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 01/04/2023
   versions: 10.18
      issue: 2059645
    desc: Create a Non-clustered Primary Key for Q_JOIN table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm240104a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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
        FOR select o.name constraint_name
        from sys.sysconstraints c 
        join sys.objects o ON o.object_id = c.constid
        where c.id = object_id('Q_JOIN')
            
      OPEN constraint_cur;
      
      FETCH NEXT FROM constraint_cur INTO @cname;
      
      WHILE @@FETCH_STATUS = 0
      BEGIN
        EXEC('ALTER TABLE Q_JOIN DROP CONSTRAINT ' + @cname);
      
        FETCH NEXT FROM constraint_cur INTO @cname;
      END;
      
      CLOSE constraint_cur;
      DEALLOCATE constraint_cur;
      -- DELETE THE CONSTRAINT FIRST  -ENDS

  
      set @ex = dbo.indexExists('Q_JOIN', 'Q_JOIN_IDX');
      if @ex > 0
      begin
        DROP INDEX Q_JOIN.Q_JOIN_IDX;
      end;

      set @ex = dbo.indexExists('Q_JOIN', 'Q_JOIN_PK');
      if @ex > 0
      begin
        DROP INDEX Q_JOIN.Q_JOIN_PK;
      end;
      
      Alter table Q_JOIN ADD CONSTRAINT Q_JOIN_PK PRIMARY KEY NONCLUSTERED (JOIN_TABLE, Q_TYPE, JOIN_TEXT);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go