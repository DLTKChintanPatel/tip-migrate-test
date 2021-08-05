/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/04/2021
   versions: WEB
      issue: TWJ-3411
       desc: Nullability Changes of the follwing.
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210804a'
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
	
	set @ex = dbo.columnExists('IP_CRITERIA', 'CRIT_CODE');
	if @ex > 0
	begin
		UPDATE IP_CRITERIA SET CRIT_CODE = 'N/A' WHERE CRIT_CODE IS NULL;
		ALTER TABLE IP_CRITERIA ALTER COLUMN CRIT_CODE NVARCHAR(20) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('RI_PO_LINE_ITEM', 'PO_LINE_STATUS');
	if @ex > 0
	begin
		set @ex = dbo.indexExists('RI_PO_LINE_ITEM', 'RI_PO_LINE_ITEM002');
		if @ex > 0
		begin
			DROP INDEX RI_PO_LINE_ITEM002 ON RI_PO_LINE_ITEM;
		end;

		set @ex = dbo.indexExists('RI_PO_LINE_ITEM', 'RI_PO_LINE_ITEM004');
		if @ex > 0
		begin
			DROP INDEX RI_PO_LINE_ITEM004 ON RI_PO_LINE_ITEM;
		end;
		UPDATE RI_PO_LINE_ITEM SET PO_LINE_STATUS = 'O' WHERE PO_LINE_STATUS IS NULL;
		ALTER TABLE RI_PO_LINE_ITEM ALTER COLUMN PO_LINE_STATUS NVARCHAR(1)  NOT NULL;
		CREATE INDEX RI_PO_LINE_ITEM002 ON RI_PO_LINE_ITEM (PO_LINE_STATUS, INSP_REQUIRED, BUSINESS_UNIT);
		CREATE INDEX RI_PO_LINE_ITEM004 ON RI_PO_LINE_ITEM (PART_NUMBER, PO_LINE_STATUS, BUSINESS_UNIT);
	end;
	

	set @ex = dbo.columnExists('SR_RECEIVER', 'RECEIVER_NUM');
	if @ex > 0
	begin
		set @ex = dbo.indexExists('SR_RECEIVER', 'SR_RECEIVER002');
		if @ex > 0
		begin
			DROP INDEX SR_RECEIVER002 ON SR_RECEIVER;
		end;
		UPDATE SR_RECEIVER SET RECEIVER_NUM = 'N/A' WHERE RECEIVER_NUM IS NULL;
		ALTER TABLE SR_RECEIVER ALTER COLUMN RECEIVER_NUM NVARCHAR(50) NOT NULL;
		CREATE INDEX SR_RECEIVER002 ON SR_RECEIVER (RECEIVER_NUM);
	end;
	
	set @ex = dbo.columnExists('STG_SN_TRANSACTIONS', 'SUBINVENTORY');
	if @ex > 0
	begin
		UPDATE STG_SN_TRANSACTIONS SET SUBINVENTORY = 'N/A' WHERE SUBINVENTORY IS NULL;
		ALTER TABLE STG_SN_TRANSACTIONS ALTER COLUMN SUBINVENTORY NVARCHAR(20) NOT NULL;
	end;
	
	set @ex = dbo.columnExists('STG_BOM_UPPER', 'UL_PART_REV');
	if @ex > 0
	begin
		ALTER TABLE STG_BOM_UPPER ALTER COLUMN UL_PART_REV NVARCHAR(20);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
