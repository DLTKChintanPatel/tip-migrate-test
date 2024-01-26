/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/10/2023
   versions: 10.17.1
      issue: 2019372
       desc: Setting default value to column INCLUDE_DPMO_CALC of SR_SETUP_HIST table.
             Setting default value to column POINTS_TO_PLOT of G_DASHBOARD_CONFIG table.
             Setting default value to column POINTS_TO_SAVE of G_DASHBOARD_CONFIG table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @ConstraintName nvarchar(200)
select @filename = 'm231010h'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.17.1';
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
	
	-- Setting default value to column INCLUDE_DPMO_CALC of SR_SETUP_HIST table
    set @cnt = dbo.columnExists('SR_SETUP_HIST', 'INCLUDE_DPMO_CALC');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'SR_SETUP_HIST' and column_name = 'INCLUDE_DPMO_CALC' and column_default is not null))
		begin
			ALTER TABLE SR_SETUP_HIST ADD DEFAULT ('F') FOR INCLUDE_DPMO_CALC;
		end;
	end;

	-- Setting default value to column POINTS_TO_PLOT of G_DASHBOARD_CONFIG table
	set @cnt = dbo.columnExists('G_DASHBOARD_CONFIG', 'POINTS_TO_PLOT');
    if @cnt > 0
    begin
        SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
        WHERE PARENT_OBJECT_ID = OBJECT_ID('G_DASHBOARD_CONFIG')
        AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
                                WHERE NAME = N'POINTS_TO_PLOT'
                                AND object_id = OBJECT_ID(N'G_DASHBOARD_CONFIG'));
        IF @ConstraintName IS NOT NULL
            EXEC('ALTER TABLE G_DASHBOARD_CONFIG DROP CONSTRAINT ' + @ConstraintName);
        ALTER TABLE G_DASHBOARD_CONFIG ADD DEFAULT 100 FOR POINTS_TO_PLOT;
    end;

	-- Setting default value to column POINTS_TO_SAVE of G_DASHBOARD_CONFIG table
	set @cnt = dbo.columnExists('G_DASHBOARD_CONFIG', 'POINTS_TO_SAVE');
    if @cnt > 0
    begin
        SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
        WHERE PARENT_OBJECT_ID = OBJECT_ID('G_DASHBOARD_CONFIG')
        AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
                                WHERE NAME = N'POINTS_TO_SAVE'
                                AND object_id = OBJECT_ID(N'G_DASHBOARD_CONFIG'));
        IF @ConstraintName IS NOT NULL
            EXEC('ALTER TABLE G_DASHBOARD_CONFIG DROP CONSTRAINT ' + @ConstraintName);
        ALTER TABLE G_DASHBOARD_CONFIG ADD DEFAULT 9999 FOR POINTS_TO_SAVE;
    end;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go