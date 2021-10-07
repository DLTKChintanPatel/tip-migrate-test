/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/06/2021
   versions: 10.0.0.16
      issue: TWJ-2322
       desc: Added DECIMAL_TOL_XX, DECIMAL_TOL_XXX, ANGLE_TOL fields to G_CHAR_MANAGEMENT and G_CHARMANAGEMENT_HIST
 New Fields: DECIMAL_TOL_XX
             DECIMAL_TOL_XXX
             ANGLE_TOL
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211006a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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
        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT', 'DECIMAL_TOL');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT ADD DECIMAL_TOL NUMERIC(13, 6) NULL;
        end;

        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_HIST', 'DECIMAL_TOL');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD DECIMAL_TOL NUMERIC(13, 6) NULL;
        end;

        
        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT', 'DECIMAL_TOL_X');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT ADD DECIMAL_TOL_X NUMERIC(13, 6) NULL;
        end;

        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_HIST', 'DECIMAL_TOL_X');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD DECIMAL_TOL_X NUMERIC(13, 6) NULL;
        end;    


        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT', 'DECIMAL_TOL_XX');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT ADD DECIMAL_TOL_XX NUMERIC(13, 6) NULL;
        end;

        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_HIST', 'DECIMAL_TOL_XX');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD DECIMAL_TOL_XX NUMERIC(13, 6) NULL;
        end;    


        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT', 'DECIMAL_TOL_XXX');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT ADD DECIMAL_TOL_XXX NUMERIC(13, 6) NULL;
        end;

        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_HIST', 'DECIMAL_TOL_XXX');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD DECIMAL_TOL_XXX NUMERIC(13, 6) NULL;
        end;  


        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT', 'ANGLE_TOL');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT ADD ANGLE_TOL NUMERIC(13, 6) NULL;
        end;

        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_HIST', 'ANGLE_TOL');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD ANGLE_TOL NUMERIC(13, 6) NULL;
        end;  


        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT', 'ANGLE_TOL_X');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT ADD ANGLE_TOL_X NUMERIC(13, 6) NULL;
        end;

        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_HIST', 'ANGLE_TOL_X');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD ANGLE_TOL_X NUMERIC(13, 6) NULL;
        end; 


        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT', 'X_AXIS_SEGMENT_START');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT ADD X_AXIS_SEGMENT_START NVARCHAR(2) NULL;
        end;

        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_HIST', 'X_AXIS_SEGMENT_START');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD X_AXIS_SEGMENT_START NVARCHAR(2) NULL;
        end;  


        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT', 'X_AXIS_SEGMENT_END');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT ADD X_AXIS_SEGMENT_END NVARCHAR(2) NULL;
        end;

        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_HIST', 'X_AXIS_SEGMENT_END');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD X_AXIS_SEGMENT_END NVARCHAR(2) NULL;
        end; 


        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT', 'Y_AXIS_SEGMENT_START');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT ADD Y_AXIS_SEGMENT_START NVARCHAR(2) NULL;
        end;

        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_HIST', 'Y_AXIS_SEGMENT_START');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD Y_AXIS_SEGMENT_START NVARCHAR(2) NULL;
        end;  


        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT', 'Y_AXIS_SEGMENT_END');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT ADD Y_AXIS_SEGMENT_END NVARCHAR(2) NULL;
        end;

        set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_HIST', 'Y_AXIS_SEGMENT_END');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MANAGEMENT_HIST ADD Y_AXIS_SEGMENT_END NVARCHAR(2) NULL;
        end; 


        set @ex = dbo.columnExists('G_CHAR_MNGMNT_BUBBLES', 'CRIT_RECORD_LIST');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MNGMNT_BUBBLES ADD CRIT_RECORD_LIST NVARCHAR(MAX) NULL;
        end;

        set @ex = dbo.columnExists('G_CHAR_MNGMNT_BUBBLES_HIST', 'CRIT_RECORD_LIST');
            if @ex < 1
        begin
                ALTER TABLE G_CHAR_MNGMNT_BUBBLES_HIST ADD CRIT_RECORD_LIST NVARCHAR(MAX) NULL;
        end; 

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
