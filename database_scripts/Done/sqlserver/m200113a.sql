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
DECLARE @ex int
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
	set @ex = dbo.columnExists('Q_SAVED_QUERY', 'SAVE_PUBLIC');
	if @ex < 1
	begin
		ALTER TABLE Q_SAVED_QUERY ADD SAVE_PUBLIC NVARCHAR(1) DEFAULT 'F' NOT NULL;	
	end;
	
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
	ALTER TABLE Q_SAVED_QUERY_SEC_GRP_REL ADD CONSTRAINT Q_SAVED_QUERY_SEC_GRP_REL_PK PRIMARY KEY (Q_SAVED_QUERY_SEC_GRP_REL_PK);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
