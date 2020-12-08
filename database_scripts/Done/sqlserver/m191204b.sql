/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 12/04/2019
   versions: WEB
      issue: 1513
       desc: Added REVISED_BY, DATE_REVISED, RI_RECORD_REVISION and R_STATUS column in RI_SUB_TIER_ASSOCIATION. Create RI_SUB_TIER_ASSO_AUDIT table
 New Fields: REVISED_BY, DATE_REVISED, RI_RECORD_REVISION and R_STATUS
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm191204b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.08';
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
	set @ex = dbo.columnExists('RI_SUB_TIER_ASSOCIATION', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE RI_SUB_TIER_ASSOCIATION ADD REVISED_BY nvarchar(8); 	
	end;
	set @ex = dbo.columnExists('RI_SUB_TIER_ASSOCIATION', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE RI_SUB_TIER_ASSOCIATION ADD DATE_REVISED datetime;	
	end;
	set @ex = dbo.columnExists('RI_SUB_TIER_ASSOCIATION', 'RI_RECORD_REVISION');
	if @ex < 1
	begin
		ALTER TABLE RI_SUB_TIER_ASSOCIATION ADD RI_RECORD_REVISION numeric(10, 0);	
	end;
	set @ex = dbo.columnExists('RI_SUB_TIER_ASSOCIATION', 'R_STATUS');
	if @ex < 1
	begin
		ALTER TABLE RI_SUB_TIER_ASSOCIATION ADD R_STATUS nvarchar(1);	
	end;
	

	CREATE TABLE RI_SUB_TIER_ASSO_AUDIT (
		RI_SUB_TIER_ASSO_AUDIT_PK numeric(10,0) NOT NULL IDENTITY(1,1),
		RI_RECORD_PK numeric(10,0) NOT NULL,
		BUSINESS_UNIT nvarchar(3) NOT NULL,
		SUB_TIER_SUPPLIER_NAME nvarchar(80),
		SUB_TIER_SUPPLIER_NUMBER nvarchar(30),
		RI_SUB_TIER_ASSOCIATION_PK numeric(10,0) NOT NULL,
		REVISED_BY nvarchar(8),
		DATE_REVISED datetime,
		RI_RECORD_REVISION numeric(10,0),
		R_STATUS nvarchar(1)
	);
		
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191204b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.08';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	ALTER TABLE RI_SUB_TIER_ASSO_AUDIT ADD CONSTRAINT RI_SUB_TIER_ASSO_AUDIT_PK PRIMARY KEY (RI_SUB_TIER_ASSO_AUDIT_PK);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go




 


