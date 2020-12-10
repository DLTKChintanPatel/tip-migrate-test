/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 12/10/2020
   versions: 10.0.0.15
   issue: TWJ-1682
   desc: Updated column length in different tables
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201210d'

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
        set @ex = dbo.columnExists('AC_ID_ASSOCIATION', 'ASSOCIATION');
        if @ex > 0
        begin
            ALTER TABLE AC_ID_ASSOCIATION ALTER COLUMN ASSOCIATION NVARCHAR(12) NOT NULL;
        end;
        
        set @ex = dbo.columnExists('AC_ID_ASSOCIATION_AUDIT', 'ASSOCIATION');
        if @ex > 0
        begin
            ALTER TABLE AC_ID_ASSOCIATION_AUDIT ALTER COLUMN ASSOCIATION NVARCHAR(12) NOT NULL;
        end;

        set @ex = dbo.columnExists('SR_QIC_RANKS_AUDIT', 'REVISED_BY');
        if @ex > 0
        begin
            ALTER TABLE SR_QIC_RANKS_AUDIT ALTER COLUMN REVISED_BY NVARCHAR(20);
        end;


        --
        set @ex = dbo.indexExists('Q_JOIN', 'Q_JOIN_IDX');
        if @ex > 0
        begin
            DROP INDEX Q_JOIN.Q_JOIN_IDX;
        end;

        set @ex = dbo.columnExists('Q_JOIN', 'JOIN_TEXT');
        if @ex > 0
        begin
            ALTER TABLE Q_JOIN ALTER COLUMN JOIN_TEXT NVARCHAR(1024) NOT NULL;
        end;
       
        set @ex = dbo.indexExists('Q_JOIN', 'Q_JOIN_IDX');
        if @ex < 1
        begin
            CREATE UNIQUE INDEX Q_JOIN_IDX ON Q_JOIN(JOIN_TABLE, Q_TYPE, JOIN_TEXT);
        end;
        --

        set @ex = dbo.columnExists('SN_LOWER_LEVEL', 'ISSUED_QUANTITY');
        if @ex > 0
        begin
            ALTER TABLE SN_LOWER_LEVEL alter COLUMN ISSUED_QUANTITY NUMERIC(16, 6);
        end;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go