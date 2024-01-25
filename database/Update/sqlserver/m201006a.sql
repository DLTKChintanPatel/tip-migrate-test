/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 06/10/2020
   versions: 10.0.0.15
      issue: TWJ-1011
       desc: New Table SR_LETTER_DISTRIBUTION
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201006a'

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

	set @ex = dbo.tableExists('SR_LETTER_DISTRIBUTION');
	if @ex < 1
	begin
		CREATE TABLE SR_LETTER_DISTRIBUTION (
		  SR_LETTER_DISTRIBUTION_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
		  DISTRIBUTION_NAME NVARCHAR(20) NOT NULL,
		  DISTRIBUTION_DESC NVARCHAR(60) NULL,
		  BUSINESS_UNIT NVARCHAR(3) NOT NULL,
		  R_STATUS NVARCHAR(1) NOT NULL,
		  RATE_MONTH NVARCHAR(6) NULL,
		  RATE_YEAR NVARCHAR(4) NULL,
		  LIMIT_RATING NVARCHAR(1) DEFAULT 'F' NOT NULL,
		  INCLUDE_MONTH NVARCHAR(1) DEFAULT 'F' NOT NULL,
		  USE_SUPPLIER NVARCHAR(1) DEFAULT 'F' NOT NULL,
		  SETUP_TYPE  NVARCHAR(10) NULL,
		  REPORT_OPTION NVARCHAR(10) NULL,
		  AUTOMATE_DISTRIBUTION NVARCHAR(1) DEFAULT 'F' NOT NULL,
		  REVISED_BY NVARCHAR(8) NOT NULL,
		  DATE_REVISED DATETIME NOT NULL,
		  SUPPLIER NVARCHAR(30) NULL,
		  SITE_CODE NVARCHAR(15) NULL,
		  SUPPLIER_TYPE NVARCHAR(25) NULL,
		  PRINT_GROUP NVARCHAR(3) NULL,
		  MRP_STATUS NVARCHAR(3) NULL,
		  SR_CATEGORY NVARCHAR(30) NULL,
		  Q_1_MONTH NVARCHAR(20) NULL,
		  Q_3_MONTH NVARCHAR(20) NULL,
		  Q_6_MONTH NVARCHAR(20) NULL,
		  Q_12_MONTH NVARCHAR(20) NULL,
		  D_1_MONTH NVARCHAR(20) NULL,
		  D_3_MONTH NVARCHAR(20) NULL,
		  D_6_MONTH NVARCHAR(20) NULL,
		  D_12_MONTH NVARCHAR(20) NULL,
		  O_1_MONTH NVARCHAR(20) NULL,
		  O_3_MONTH NVARCHAR(20) NULL,
		  O_6_MONTH NVARCHAR(20) NULL,
		  O_12_MONTH NVARCHAR(20) NULL,
		  CONSTRAINT SR_LETTER_DISTRIBUTION_PK PRIMARY KEY (SR_LETTER_DISTRIBUTION_PK)
		);
		CREATE UNIQUE INDEX SR_LETTER_DISTRIBUTION001 ON SR_LETTER_DISTRIBUTION ( DISTRIBUTION_NAME, BUSINESS_UNIT);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go