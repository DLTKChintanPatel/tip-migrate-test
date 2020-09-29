/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 29/09/2020
   versions: 10.0.0.15
      issue: TWJ-1838
       desc: New Table New Table G_CATEGORY and migrate all CA_CATEGORY into G_CATGROY
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200929e'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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

	set @ex = dbo.tableExists('G_CATEGORY');
	if @ex < 1
	begin
		CREATE TABLE G_CATEGORY (
      G_CATEGORY_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
      CATEGORY nvarchar(5) NOT NULL,
      CATEGORY_DESC nvarchar(40) NULL,
      R_STATUS nvarchar(1) NOT NULL,
      BUSINESS_UNIT nvarchar(3) NOT NULL,
      REVISED_BY nvarchar(8) NULL,
      DATE_REVISED datetime NULL,
      APPLIES_TO_CA nvarchar(1) NOT NULL,
      APPLIES_TO_APQ nvarchar(1) NOT NULL,
      CONSTRAINT G_CATEGORY_PK PRIMARY KEY (G_CATEGORY_PK)
    );
    CREATE UNIQUE INDEX G_CATEGORY01 ON G_CATEGORY ( CATEGORY, BUSINESS_UNIT);
    INSERT INTO G_CATEGORY (CATEGORY, CATEGORY_DESC, R_STATUS, BUSINESS_UNIT, REVISED_BY, DATE_REVISED, APPLIES_TO_CA, APPLIES_TO_APQ)
      SELECT CA_CATEGORY, CA_CATEGORY_DESC, R_STATUS, BUSINESS_UNIT, REVISED_BY, DATE_REVISED, 'T' as APPLIES_TO_CA, 'F' as APPLIES_TO_APQ FROM CA_CATEGORY;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go