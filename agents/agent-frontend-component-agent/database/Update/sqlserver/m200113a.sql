/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 13/01/2020
   versions: WEB
      issue: TQ-1673
       desc: 
 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200113a'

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
	
  IF COL_LENGTH('Q_SAVED_QUERY','SAVE_PUBLIC') IS NULL
    ALTER TABLE Q_SAVED_QUERY ADD SAVE_PUBLIC NVARCHAR(1) DEFAULT 'F' NOT NULL;

  if Not exists (select * from sysobjects where name = 'Q_SAVED_QUERY_SEC_GRP_REL')
    CREATE TABLE Q_SAVED_QUERY_SEC_GRP_REL(
		Q_SAVED_QUERY_SEC_GRP_REL_PK NUMERIC(10, 0) IDENTITY(1,1) NOT NULL,
		Q_SAVED_QUERY_ID NUMERIC(10, 0) NOT NULL,
		AC_SECURITY_GROUP_PK NUMERIC(10, 0) NOT NULL,
		R_STATUS NVARCHAR(1) NOT NULL,
		WHO_MODIFIED NVARCHAR(8),
		DATE_MODIFIED DATETIME
	);

end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200113a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.09';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'Q_SAVED_QUERY_SEC_GRP_REL')
    ALTER TABLE Q_SAVED_QUERY_SEC_GRP_REL ADD CONSTRAINT Q_SAVED_QUERY_SEC_GRP_REL_PK PRIMARY KEY (Q_SAVED_QUERY_SEC_GRP_REL_PK);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
