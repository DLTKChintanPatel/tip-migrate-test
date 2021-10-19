/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/13/2021
   versions: 10.0.0.16
      issue: TWJ-2322
       desc: Added DECIMAL_TOL, DECIMAL_TOL_X, DECIMAL_TOL_XX, DECIMAL_TOL_XXX, ANGLE_TOL, ANGLE_TOL_X, X_AXIS_SEGMENT_START, 
	   			X_AXIS_SEGMENT_END, Y_AXIS_SEGMENT_START, Y_AXIS_SEGMENT_END fields to G_CHAR_MANAGEMENT and G_CHAR_MANAGEMENT_HIST
			 Added CRIT_RECORD_LIST to G_CHAR_MNGMNT_BUBBLES and G_CHAR_MNGMNT_BUBBLES_HIST
 New Fields: DECIMAL_TOL
             DECIMAL_TOL_X
			 DECIMAL_TOL_XX
			 DECIMAL_TOL_XXX
			 ANGLE_TOL_X
             ANGLE_TOL
             X_AXIS_SEGMENT_START
             X_AXIS_SEGMENT_END
             Y_AXIS_SEGMENT_START
             Y_AXIS_SEGMENT_END
			 CRIT_RECORD_LIST
			 
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211013g'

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
