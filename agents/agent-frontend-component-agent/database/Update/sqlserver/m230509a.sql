/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Noah Ratzburg
       date: 05/09/2023
   versions: WEB
      issue: Add PK column to SR_VENDOR_RATE_ACTIVITY and SR_VENDOR_RATE_QM tables.
       desc: Add PK column to SR_VENDOR_RATE_ACTIVITY and SR_VENDOR_RATE_QM tables.
 New Fields: SR_VENDOR_RATE_ACTIVITY_PK
		     SR_VENDOR_RATE_QM_PK 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm230509a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	
	IF COL_LENGTH('SR_VENDOR_RATE_ACTIVITY','SR_VENDOR_RATE_ACTIVITY_PK') IS NULL
    ALTER TABLE SR_VENDOR_RATE_ACTIVITY ADD SR_VENDOR_RATE_ACTIVITY_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL;
	IF COL_LENGTH('SR_VENDOR_RATE_QM','SR_VENDOR_RATE_QM_PK') IS NULL
    ALTER TABLE SR_VENDOR_RATE_QM ADD SR_VENDOR_RATE_QM_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL;

    set @ex = dbo.indexExists('SR_VENDOR_RATE_ACTIVITY', 'SR_VENDOR_RATE_ACTIVITY_PK');
            if @ex > 0
    begin
    DROP INDEX SR_VENDOR_RATE_ACTIVITY.SR_VENDOR_RATE_ACTIVITY_PK;
    end;

	IF NOT EXISTS (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'SR_VENDOR_RATE_ACTIVITY')
    ALTER TABLE SR_VENDOR_RATE_ACTIVITY ADD constraint SR_VENDOR_RATE_ACTIVITY_PK Primary Key(SR_VENDOR_RATE_ACTIVITY_PK);

    set @ex = dbo.indexExists('SR_VENDOR_RATE_ACTIVITY', 'SR_VENDOR_RATE_ACTIVITY_PK');
            if @ex < 1
    begin
    CREATE UNIQUE INDEX SR_VENDOR_RATE_ACTIVITY_PK ON SR_VENDOR_RATE_ACTIVITY(SR_VENDOR_RATE_ACTIVITY_PK);
    end;


    set @ex = dbo.indexExists('SR_VENDOR_RATE_QM', 'SR_VENDOR_RATE_QM_PK');
            if @ex > 0
    begin
    DROP INDEX SR_VENDOR_RATE_QM.SR_VENDOR_RATE_QM_PK;
    end;

	IF NOT EXISTS (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'SR_VENDOR_RATE_QM')
    ALTER TABLE SR_VENDOR_RATE_QM ADD constraint SR_VENDOR_RATE_QM_PK Primary Key(SR_VENDOR_RATE_QM_PK);

    set @ex = dbo.indexExists('SR_VENDOR_RATE_QM', 'SR_VENDOR_RATE_QM_PK');
                if @ex < 1
    begin
    CREATE UNIQUE INDEX SR_VENDOR_RATE_QM_PK ON SR_VENDOR_RATE_QM(SR_VENDOR_RATE_QM_PK);
    end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	execute update_end_step @p_update_filename = @filename;
end
go
