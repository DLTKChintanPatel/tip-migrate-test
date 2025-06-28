/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Selva
       date: 11/17/2020
   versions: 10.0.0.15
      issue: TWJ-1686
       desc: New column VIEW_ONLY_SECURITY_GROUP in Table AC_SECURITY_GROUP_EXT
*/

DECLARE @filename varchar(10)
    DECLARE @res int
    DECLARE @ex int
    select @filename = 'm201117b'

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

        set @ex = dbo.columnExists('AC_SECURITY_GROUP_EXT', 'VIEW_ONLY_SECURITY_GROUP');
    if @ex < 1
    begin        
        ALTER TABLE AC_SECURITY_GROUP_EXT ADD VIEW_ONLY_SECURITY_GROUP NVARCHAR(1) NOT NULL
        CONSTRAINT DEFAULT_VIEW_ONLY_SEC_GROUP  DEFAULT 'F';

    end;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go