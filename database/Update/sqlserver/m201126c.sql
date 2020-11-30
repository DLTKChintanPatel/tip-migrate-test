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
	
    WHILE 1=1
    BEGIN
        SELECT TOP 1 @sql1 = N'alter table SN_TRANS_HIST drop constraint ['+dc.NAME+N']' 
        from sys.default_constraints dc
        JOIN sys.columns c
            ON c.default_object_id = dc.object_id
        WHERE 
            dc.parent_object_id = OBJECT_ID('SN_TRANS_HIST')
        AND c.name = N'GROUP_NOTE_MTSN'
        IF @@ROWCOUNT = 0 BREAK
        EXEC (@sql1)
    END

    WHILE 1=1
    BEGIN
        SELECT TOP 1 @sql2 = N'alter table SN_TRANS_HIST drop constraint ['+dc.NAME+N']' 
        from sys.default_constraints dc
        JOIN sys.columns c
            ON c.default_object_id = dc.object_id
        WHERE 
            dc.parent_object_id = OBJECT_ID('SN_TRANS_HIST')
        AND c.name = N'GROUP_NOTE_ATTACH_GRP'
        IF @@ROWCOUNT = 0 BREAK
        EXEC (@sql2)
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