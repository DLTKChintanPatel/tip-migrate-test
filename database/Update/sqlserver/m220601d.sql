/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 06/01/2022
   versions: 10.0.0.17
      issue: TWJ-8052
       desc: Droping Unnecessary unique index loginid from AC_ID_SUPPLIER_REL_AUDIT and AC_ID_SUPPLIER_REL
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220601d'
DECLARE @cname  NVARCHAR(128);
DECLARE @iname  NVARCHAR(128);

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
	set @ex = dbo.columnExists('AC_ID_SUPPLIER_REL', 'LOGINID');
	if @ex > 0
	begin

		DECLARE constraint_cur CURSOR
		FOR select TC.Constraint_Name from information_schema.table_constraints TC
		inner join information_schema.constraint_column_usage CC on TC.Constraint_Name = CC.Constraint_Name
		where TC.constraint_type = 'Unique'
		AND TC.TABLE_NAME = 'AC_ID_SUPPLIER_REL'
		AND CC.COLUMN_NAME = 'LOGINID'
		order by TC.Constraint_Name
			
		OPEN constraint_cur;

		FETCH NEXT FROM constraint_cur INTO @cname;

		WHILE @@FETCH_STATUS = 0
		BEGIN
			print @cname;
		EXEC('ALTER TABLE AC_ID_SUPPLIER_REL DROP CONSTRAINT ' + @cname);

		FETCH NEXT FROM constraint_cur INTO @cname;
		END;

		CLOSE constraint_cur;
		DEALLOCATE constraint_cur;
		SET @cname = NULL
		
	end;
	
	
	if Not exists (select * from sysindexes where name = 'ACIDSUPPLIERREL001')
		create unique index ACIDSUPPLIERREL001 on AC_ID_SUPPLIER_REL (LOGINID, SUPPLIER_NUMBER, SITE_CODE, BUSINESS_UNIT);
	
	
	set @ex = dbo.columnExists('AC_ID_SUPPLIER_REL_AUDIT', 'LOGINID');
	if @ex > 0
	begin
		DECLARE constraint_cur CURSOR
		FOR select TC.Constraint_Name from information_schema.table_constraints TC
		inner join information_schema.constraint_column_usage CC on TC.Constraint_Name = CC.Constraint_Name
		where TC.constraint_type = 'Unique'
		AND TC.TABLE_NAME = 'AC_ID_SUPPLIER_REL_AUDIT'
		AND CC.COLUMN_NAME = 'LOGINID'
		order by TC.Constraint_Name
			
		OPEN constraint_cur;

		FETCH NEXT FROM constraint_cur INTO @cname;

		WHILE @@FETCH_STATUS = 0
		BEGIN
			print @cname;
		EXEC('ALTER TABLE AC_ID_SUPPLIER_REL_AUDIT DROP CONSTRAINT ' + @cname);

		FETCH NEXT FROM constraint_cur INTO @cname;
		END;

		CLOSE constraint_cur;
		DEALLOCATE constraint_cur;
		SET @cname = NULL
		
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	execute update_end_step @p_update_filename = @filename;
end

go



