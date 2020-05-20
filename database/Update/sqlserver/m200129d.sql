/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Chintan
       date: 01/27/2020
   versions: 10.0.0.09
      issue: 38882
       desc: Add new columns REVISED_BY, DATE_REVISED,REVISION to SR_QIC_RANKS table and add new table SR_QIC_RANKS_AUDIT.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200129d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.10';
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
	IF COL_LENGTH('SR_QIC_RANKS','REVISED_BY') IS NULL
	 ALTER TABLE SR_QIC_RANKS ADD REVISED_BY NVARCHAR(20); 
	IF COL_LENGTH('SR_QIC_RANKS','DATE_REVISED') IS NULL
	 ALTER TABLE SR_QIC_RANKS ADD DATE_REVISED DATETIME; 
	IF COL_LENGTH('SR_QIC_RANKS','REVISION') IS NULL
	 ALTER TABLE SR_QIC_RANKS ADD REVISION NUMERIC(10,0);
	
	if Not exists (select * from sysobjects where name = 'SR_QIC_RANKS_AUDIT')
	 CREATE TABLE SR_QIC_RANKS_AUDIT (
		SUPPLIER_NUMBER NVARCHAR(30) NOT NULL,
		QIC_CODE NVARCHAR(10) NOT NULL,
		QIC_WEIGHT NUMERIC(10,0) NOT NULL,
		QIC_RANK NUMERIC(10,0) NOT NULL,
		BUSINESS_UNIT NVARCHAR(3) NOT NULL,
		SR_CATEGORY NVARCHAR(30) NOT NULL,
		SITE_CODE NVARCHAR(15) NOT NULL,
		COMMENTS_MTSN NUMERIC(10,0) NULL,
		ATTACHMENT_GRP NUMERIC(10,0) NOT NULL,
		REVISED_BY NVARCHAR(10),
		DATE_REVISED DATETIME,
		REVISION NUMERIC(10,0) NOT NULL,
	 );
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200129d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.10';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	UPDATE SR_QIC_RANKS SET REVISION = 1 WHERE REVISION IS NULL;
	
	IF COL_LENGTH('SR_QIC_RANKS','REVISION') IS NOT NULL
	ALTER TABLE SR_QIC_RANKS alter column REVISION numeric(10,0) NOT NULL;
	
	if Not exists (select * from sys.indexes where name='SR_QIC_RANKS_AUDIT_PK' AND object_id = OBJECT_ID('SR_QIC_RANKS_AUDIT'))
	 CREATE UNIQUE INDEX SR_QIC_RANKS_AUDIT_PK ON SR_QIC_RANKS_AUDIT (BUSINESS_UNIT, SR_CATEGORY, SUPPLIER_NUMBER, QIC_CODE, SITE_CODE, REVISION);
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
