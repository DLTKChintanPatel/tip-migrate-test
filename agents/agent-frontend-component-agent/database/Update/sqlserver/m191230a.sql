/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/12/2019
    versions: 10.0.0.09
      issue: TQ-1574
       desc: N/A
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191230a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.09';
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
  if Not exists (select * from sysobjects where name = 'AC_ID_ASSOCIATION')
    CREATE TABLE AC_ID_ASSOCIATION (
		LOGINID nvarchar(8) NOT NULL,
		ASSOCIATION nvarchar(12) NOT NULL,
		ASSOCIATION_TYPE nvarchar(12) NOT NULL,
		AC_ID_ASSOCIATION_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
		DATE_MODIFIED datetime,
		WHO_MODIFIED nvarchar(8),
		CONSTRAINT AC_ID_ASSOCIATION_PK PRIMARY KEY (AC_ID_ASSOCIATION_PK)
	);
	
  if Not exists (select * from sysobjects where name = 'AC_ID_ASSOCIATION_AUDIT')
    CREATE TABLE AC_ID_ASSOCIATION_AUDIT (
		LOGINID nvarchar(8) NOT NULL,
		ASSOCIATION nvarchar(12) NOT NULL,
		ASSOCIATION_TYPE nvarchar(12) NOT NULL,
		AC_ID_ASSOCIATION_AUDIT_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
		DATE_MODIFIED datetime,
		WHO_MODIFIED nvarchar(8),
		RECORD_STATUS nvarchar(10),
		CONSTRAINT AC_ID_ASSOCIATION_AUDIT_PK PRIMARY KEY (AC_ID_ASSOCIATION_AUDIT_PK)
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191230a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.09';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from sysindexes where name = 'AC_ID_ASSOCIATION001')
    CREATE UNIQUE INDEX AC_ID_ASSOCIATION001 ON AC_ID_ASSOCIATION (ASSOCIATION, ASSOCIATION_TYPE);
	
	INSERT INTO AC_ID_ASSOCIATION (LOGINID, ASSOCIATION, ASSOCIATION_TYPE, DATE_MODIFIED, WHO_MODIFIED) SELECT LOGINID, PART_BUYER, 'BUYER', DATE_MODIFIED, WHO_MODIFIED FROM AC_IDS WHERE PART_BUYER IS NOT NULL AND PART_BUYER <> '' AND R_STATUS = 'A';

	INSERT INTO AC_ID_ASSOCIATION (LOGINID, ASSOCIATION, ASSOCIATION_TYPE, DATE_MODIFIED, WHO_MODIFIED) SELECT LOGINID, PART_ENGINEER, 'ENGINEER', DATE_MODIFIED, WHO_MODIFIED FROM AC_IDS WHERE PART_ENGINEER IS NOT NULL AND PART_ENGINEER <> '' AND R_STATUS = 'A';

	INSERT INTO AC_ID_ASSOCIATION (LOGINID, ASSOCIATION, ASSOCIATION_TYPE, DATE_MODIFIED, WHO_MODIFIED) SELECT LOGINID, PART_PLANNER, 'PLANNER', DATE_MODIFIED, WHO_MODIFIED FROM AC_IDS WHERE PART_PLANNER IS NOT NULL AND PART_PLANNER <> '' AND R_STATUS = 'A';

	INSERT INTO AC_ID_ASSOCIATION_AUDIT (LOGINID, ASSOCIATION, ASSOCIATION_TYPE, DATE_MODIFIED, WHO_MODIFIED, RECORD_STATUS) SELECT LOGINID, ASSOCIATION, ASSOCIATION_TYPE, DATE_MODIFIED, WHO_MODIFIED, 'ADDED' FROM AC_ID_ASSOCIATION;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go