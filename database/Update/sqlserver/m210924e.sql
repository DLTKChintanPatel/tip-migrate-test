/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/24/2021
   versions: 10.0.0.16
      issue: TWJ-4547
       desc: Add new table CONDTNL_FRMT_EMAIL_HIST
*/

DECLARE @filename varchar(10)
select @filename = 'm210924e'
DECLARE @res int

DECLARE @ex int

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
	SET @ex = dbo.tableExists('CONDTNL_FRMT_EMAIL_HIST');
	IF @ex < 1
	BEGIN
		CREATE TABLE CONDTNL_FRMT_EMAIL_HIST (
		  CONDTNL_FRMT_EMAIL_HIST_PK NUMERIC(10,0) IDENTITY (1,1) NOT NULL,
		  CONDITIONAL_FORMAT_ID NUMERIC(10,0) NOT NULL, 
		  REF_TABLE_NAME NVARCHAR(30) NOT NULL,
		  REF_TABLE_NAME_PK NUMERIC(10,0) NOT NULL,
		  PROCESSED_DATE DATETIME NOT NULL,
		  CONSTRAINT CONDTNL_FRMT_EMAIL_HIST_PK PRIMARY KEY (CONDTNL_FRMT_EMAIL_HIST_PK)
		);
	END;
	
	SET @ex = dbo.indexExists('CONDTNL_FRMT_EMAIL_HIST', 'CONDTNL_FRMT_EMAIL_HIST001');
	IF @ex < 1
	BEGIN
		CREATE UNIQUE INDEX CONDTNL_FRMT_EMAIL_HIST001 ON CONDTNL_FRMT_EMAIL_HIST (CONDITIONAL_FORMAT_ID, REF_TABLE_NAME, REF_TABLE_NAME_PK);
	END;	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go