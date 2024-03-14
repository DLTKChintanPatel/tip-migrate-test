/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/26/2020
   versions: 10.0.0.15
      issue: TWJ-2038
       desc: Drop GROUP_NOTE_MTSN and GROUP_NOTE_ATTACH_GRP from SN_TRANS_HIST table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @sql1 NVARCHAR(MAX)
DECLARE @sql2 NVARCHAR(MAX)
select @filename = 'm201126c'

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
	
      BEGIN
		-- DELETE THE CONSTRAINT FIRST  -BEGINS
        DECLARE @cname  NVARCHAR(128);
        DECLARE constraint_cur CURSOR
          FOR select dc.NAME constraint_name
          from sys.default_constraints dc
        JOIN sys.columns c ON c.default_object_id = dc.object_id
        WHERE dc.parent_object_id = OBJECT_ID('SN_TRANS_HIST')
        AND c.name = N'GROUP_NOTE_MTSN'
              
        OPEN constraint_cur;
        
        FETCH NEXT FROM constraint_cur INTO @cname;
        
        WHILE @@FETCH_STATUS = 0
        BEGIN
          EXEC('alter table SN_TRANS_HIST drop constraint ' + @cname);
        
          FETCH NEXT FROM constraint_cur INTO @cname;
        END;
        
        CLOSE constraint_cur;
		DEALLOCATE constraint_cur;
        -- DELETE THE CONSTRAINT FIRST  -ENDS
    END

    BEGIN
		-- DELETE THE CONSTRAINT FIRST  -BEGINS
        DECLARE @cname1  NVARCHAR(128);
        DECLARE constraint_cur1 CURSOR
        FOR select dc.NAME constraint_name
        from sys.default_constraints dc
        JOIN sys.columns c ON c.default_object_id = dc.object_id
        WHERE dc.parent_object_id = OBJECT_ID('SN_TRANS_HIST')
        AND c.name = N'GROUP_NOTE_ATTACH_GRP'
              
        OPEN constraint_cur1;
        
        FETCH NEXT FROM constraint_cur1 INTO @cname1;
        
        WHILE @@FETCH_STATUS = 0
        BEGIN
          EXEC('alter table SN_TRANS_HIST drop constraint ' + @cname1);
        
          FETCH NEXT FROM constraint_cur1 INTO @cname1;
        END;
        
        CLOSE constraint_cur1;
		DEALLOCATE constraint_cur1;
        -- DELETE THE CONSTRAINT FIRST  -ENDS
    END

end
go


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201126c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	
	set @ex = dbo.columnExists('SN_TRANS_HIST', 'GROUP_NOTE_MTSN');
	if @ex > 0
	begin
		ALTER TABLE SN_TRANS_HIST DROP COLUMN GROUP_NOTE_MTSN;
	end;
	
	set @ex = dbo.columnExists('SN_TRANS_HIST', 'GROUP_NOTE_ATTACH_GRP');
	if @ex > 0
	begin
		ALTER TABLE SN_TRANS_HIST DROP COLUMN GROUP_NOTE_ATTACH_GRP;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go