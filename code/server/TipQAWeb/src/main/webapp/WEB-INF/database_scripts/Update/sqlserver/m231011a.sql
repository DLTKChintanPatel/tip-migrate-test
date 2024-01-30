/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/11/2023
   versions: 10.17.1
      issue: 2019372
       desc: Setting default value to column CH_TYPE_KEY of CH_TYPE table.
       		 Setting column CH_TYPE_KEY of CH_TYPE table as NOT NULL, and then setting default value.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @ConstraintName nvarchar(200)
select @filename = 'm231011a'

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
	
	-- Setting default value to column CH_TYPE_KEY of CH_TYPE table
    set @cnt = dbo.columnExists('CH_TYPE', 'CH_TYPE_KEY');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'CH_TYPE' and column_name = 'CH_TYPE_KEY' and column_default is not null))
		begin
			ALTER TABLE CH_TYPE ADD DEFAULT (0) FOR CH_TYPE_KEY;
		end;
	end;

	-- Setting column NOTIFICATION of G_DM_CUSTOMER_REL table as NOT NULL, and then setting default value
	set @cnt = dbo.columnExists('G_DM_CUSTOMER_REL', 'NOTIFICATION');
	if @cnt > 0
	begin
		ALTER TABLE G_DM_CUSTOMER_REL ALTER COLUMN NOTIFICATION nvarchar(1) NOT NULL;
		SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
        WHERE PARENT_OBJECT_ID = OBJECT_ID('G_DM_CUSTOMER_REL')
        AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
                                WHERE NAME = N'NOTIFICATION'
                                AND object_id = OBJECT_ID(N'G_DM_CUSTOMER_REL'));
        IF @ConstraintName IS NOT NULL
            EXEC('ALTER TABLE G_DM_CUSTOMER_REL DROP CONSTRAINT ' + @ConstraintName);
		ALTER TABLE G_DM_CUSTOMER_REL ADD DEFAULT ('T') FOR NOTIFICATION;
	end;

	-- Setting default value to column DM_VIEWER_ONLY of AC_IDS_BUM_EXT table
    set @cnt = dbo.columnExists('AC_IDS_BUM_EXT', 'DM_VIEWER_ONLY');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'AC_IDS_BUM_EXT' and column_name = 'DM_VIEWER_ONLY' and column_default is not null))
		begin
			ALTER TABLE AC_IDS_BUM_EXT ADD DEFAULT ('F') FOR DM_VIEWER_ONLY;
		end;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go