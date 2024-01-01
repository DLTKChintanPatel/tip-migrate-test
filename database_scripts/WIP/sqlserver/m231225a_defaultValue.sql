/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/12/2023
   versions: 10.17.1
   issue: 2019372
   desc:  Change default value of the columns REQUIRE_COMPLETE_CM, NON_PROD_MEGA_COLOR in the DM_TYPE_EXT_HIST, G_SETUP tables.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @cnt int
DECLARE @ConstraintName nvarchar(200)
select @filename = 'm231012f'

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
	
	--RI_PWADMIN
	set @cnt = dbo.columnExists('RI_PWADMIN', 'ALW_APPROVE_INSP');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('RI_PWADMIN')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'ALW_APPROVE_INSP'
								AND object_id = OBJECT_ID(N'RI_PWADMIN'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE RI_PWADMIN DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE RI_PWADMIN ADD  DEFAULT ('F') FOR ALW_APPROVE_INSP;

    end;
	
	--RSK_PWADMIN
	set @cnt = dbo.columnExists('RSK_PWADMIN', 'ALW_OVERRIDE_CA_REQ');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('RSK_PWADMIN')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'ALW_OVERRIDE_CA_REQ'
								AND object_id = OBJECT_ID(N'RSK_PWADMIN'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE RSK_PWADMIN DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE RSK_PWADMIN ADD  DEFAULT ('T') FOR ALW_OVERRIDE_CA_REQ;

    end;
	
	--SPC_WECO_SETUP
	set @cnt = dbo.columnExists('SPC_WECO_SETUP', 'WECO_9_SUCC_IN_ZONE_C');
    if @cnt > 0
	begin
	   SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('SPC_WECO_SETUP')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'WECO_9_SUCC_IN_ZONE_C'
								AND object_id = OBJECT_ID(N'SPC_WECO_SETUP'));

		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE SPC_WECO_SETUP DROP CONSTRAINT ' + @ConstraintName);

		ALTER TABLE SPC_WECO_SETUP ADD  DEFAULT ('F') FOR WECO_9_SUCC_IN_ZONE_C;

    end;
	
	
	
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go