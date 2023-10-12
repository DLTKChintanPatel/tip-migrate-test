/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   mods by: Enosis Solutions
   date: 10/12/2023
   versions: 10.17.1
   issue: 2019372
   desc:  Setting default value to column.
*/

DECLARE @filename varchar(10)
select @filename = 'm231012d'
DECLARE @res int
DECLARE @tid int
DECLARE @ex int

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

	-- DM_TYPE_EXT table
	SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
	WHERE PARENT_OBJECT_ID = OBJECT_ID('DM_TYPE_EXT')
	AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
							WHERE NAME = N'REQUIRE_COMPLETE_CM'
							AND object_id = OBJECT_ID(N'DM_TYPE_EXT'));

	IF @ConstraintName IS NOT NULL
		EXEC('ALTER TABLE DM_TYPE_EXT DROP CONSTRAINT ' + @ConstraintName);

	ALTER TABLE DM_TYPE_EXT ADD  DEFAULT ('F') FOR REQUIRE_COMPLETE_CM;	
	
	-- RI_PWADMIN table
	set @ex = dbo.columnExists('RI_PWADMIN', 'ALW_APPROVE_INSP');
    if @ex > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'RI_PWADMIN' and column_name = 'ALW_APPROVE_INSP' and column_default is not null))
                begin
                    ALTER TABLE RI_PWADMIN ADD DEFAULT ('F') FOR ALW_APPROVE_INSP;
                end;
        end;
		
		
	-- AM_CUSTOM_DATA table
	select @tid = object_id from sys.tables where name = 'AM_CUSTOM_DATA';
	if  @tid is not null 
	Begin
		select @ex = count(1) from sys.indexes where object_id = @tid and name = 'AM_CUSTOM_DATA001';
		if @ex > 0
			begin
			    DROP INDEX AM_CUSTOM_DATA.AM_CUSTOM_DATA001;
			end;
	End  

    SET @ex = dbo.indexExists('AM_CUSTOM_DATA', 'AM_CUSTOM_DATA001');
    IF @ex < 1
    BEGIN
        CREATE UNIQUE INDEX AM_CUSTOM_DATA001 ON AM_CUSTOM_DATA (BUSINESS_UNIT, AMSN, ELEMENT_ID, SCREEN_NAME, REVISION);
    END; 
	
	
	-- CM_APPROVALS table
	select @tid = object_id from sys.tables where name = 'CM_APPROVALS';
	if  @tid is not null 
	Begin
		select @ex = count(1) from sys.indexes where object_id = @tid and name = 'CM_APPROVALS001';
		if @ex > 0
			begin
			    DROP INDEX CM_APPROVALS.CM_APPROVALS001;
			end;
	End  

    SET @ex = dbo.indexExists('CM_APPROVALS', 'CM_APPROVALS001');
    IF @ex < 1
    BEGIN
        CREATE UNIQUE INDEX CM_APPROVALS001 ON CM_APPROVALS (CM_TYPE, GROUP_ID, LOCATE_CODE, BUSINESS_UNIT);
    END; 
		
		
		
    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
execute update_end_step @p_update_filename = @filename;
end
go