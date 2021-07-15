/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 07/DD/2021
   versions: 10.0.0.16
      issue: TWJ-2491
       desc: New Table G_CHAR_MANAGEMENT and G_CHAR_MANAGEMENT_HIST 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm2107DDx'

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

	set @ex = dbo.tableExists('G_CHAR_MANAGEMENT');
	if @ex < 1
	begin
      CREATE TABLE G_CHAR_MANAGEMENT (
        DRAWING_NO nvarchar(30) NOT NULL,
        DRAWING_REV nvarchar(10) NOT NULL,
        PART_NUMBER nvarchar(50) NULL,
        PART_REVISION nvarchar(20) NULL,
        SUPPLIER nvarchar(30) NULL,
        SITE_CODE nvarchar(15) NULL,
        CUSTOMER_NUMBER nvarchar(30) NULL,
        MANUFACTURER nvarchar(25) NULL,
        PO_NUMBER nvarchar(20) NULL,
        PO_LINE numeric(10,0) NULL,
        OPERATION_CODE nvarchar(15) NULL,
        STEP_ORDER numeric(10,0) NULL,
        STEP_ORDER_SUB numeric(10,0) NULL,
        PROCESS_CODE nvarchar(20) NULL,
        CRIT_STATUS nvarchar(1) NULL,
        CRIT_DESC nvarchar(30) NULL,
        UNITS2 nvarchar(4) NULL,
        FIRSTARTICLE nvarchar(1) DEFAULT 'F' NOT NULL,
        ENGINEERING nvarchar(1) DEFAULT 'F' NOT NULL,
        LOT_BY_LOT nvarchar(1) DEFAULT 'F' NOT NULL,
        PERIODIC_INSP nvarchar(1) DEFAULT 'F' NOT NULL,
        APPLIES_TO_CERTIFY nvarchar(1) DEFAULT 'F' NOT NULL,
        SOURCE_INSP nvarchar(1) DEFAULT 'F' NOT NULL,
        IS_COMPLETE nvarchar(1) DEFAULT 'F' NOT NULL,
	      PLAN_CODE nvarchar(20) NULL,
	      PERCENT_QTY numeric(10,0) DEFAULT '100' NULL,
	      AQL numeric(8,4) NULL,
	      CLASSIFICATION nvarchar(8) NULL,
	      INSPECTION_LEVEL nvarchar(20) NULL,
	      PERIOD_TYPE nvarchar(1) NOT NULL,
        FREQUENCY_TYPE nvarchar(1) NULL,
        FREQUENCY numeric(10,0) NULL,
        QUANTITY_TYPE nvarchar(1) NULL,
        QUANTITY numeric(14,4) NULL,
        DATE_EXPIRES datetime NULL,
        FILE_NAME nvarchar(255) NULL,
        BUSINESS_UNIT nvarchar(3) NOT NULL,
        DATE_MODIFIED datetime NOT NULL,
        WHO_MODIFIED nvarchar(8) NOT NULL,
        REVISION numeric(10,0) NOT NULL,
	      R_STATUS nvarchar(1) NOT NULL,
        G_CHAR_MANAGEMENT_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
        CONSTRAINT G_CHAR_MANAGEMENT_PK PRIMARY KEY (G_CHAR_MANAGEMENT_PK)
      );

    CREATE UNIQUE INDEX G_CHAR_MANAGEMENT001 ON G_CHAR_MANAGEMENT (DRAWING_NO, DRAWING_REV, PART_NUMBER, PART_REVISION, BUSINESS_UNIT);

	end;

	set @ex = dbo.tableExists('G_CHAR_MANAGEMENT_HIST');
	if @ex < 1
	begin
      CREATE TABLE G_CHAR_MANAGEMENT_HIST (
        DRAWING_NO nvarchar(30) NOT NULL,
        DRAWING_REV nvarchar(10) NOT NULL,
        PART_NUMBER nvarchar(50) NULL,
        PART_REVISION nvarchar(20) NULL,
        SUPPLIER nvarchar(30) NULL,
        SITE_CODE nvarchar(15) NULL,
        CUSTOMER_NUMBER nvarchar(30) NULL,
        MANUFACTURER nvarchar(25) NULL,
        PO_NUMBER nvarchar(20) NULL,
        PO_LINE numeric(10,0) NULL,
        OPERATION_CODE nvarchar(15) NULL,
        STEP_ORDER numeric(10,0) NULL,
        STEP_ORDER_SUB numeric(10,0) NULL,
        PROCESS_CODE nvarchar(20) NULL,
        CRIT_STATUS nvarchar(1) NULL,
        CRIT_DESC nvarchar(30) NULL,
        UNITS2 nvarchar(4) NULL,
        FIRSTARTICLE nvarchar(1) DEFAULT 'F' NOT NULL,
        ENGINEERING nvarchar(1) DEFAULT 'F' NOT NULL,
        LOT_BY_LOT nvarchar(1) DEFAULT 'F' NOT NULL,
        PERIODIC_INSP nvarchar(1) DEFAULT 'F' NOT NULL,
        APPLIES_TO_CERTIFY nvarchar(1) DEFAULT 'F' NOT NULL,
        SOURCE_INSP nvarchar(1) DEFAULT 'F' NOT NULL,
        IS_COMPLETE nvarchar(1) DEFAULT 'F' NOT NULL,
	      PLAN_CODE nvarchar(20) NULL,
	      PERCENT_QTY numeric(10,0) DEFAULT '100' NULL,
	      AQL numeric(8,4) NULL,
	      CLASSIFICATION nvarchar(8) NULL,
	      INSPECTION_LEVEL nvarchar(20) NULL,
	      PERIOD_TYPE nvarchar(1) NOT NULL,
        FREQUENCY_TYPE nvarchar(1) NULL,
        FREQUENCY numeric(10,0) NULL,
        QUANTITY_TYPE nvarchar(1) NULL,
        QUANTITY numeric(14,4) NULL,
        DATE_EXPIRES datetime NULL,
        FILE_NAME nvarchar(255) NULL,
        BUSINESS_UNIT nvarchar(3) NOT NULL,
        DATE_MODIFIED datetime NOT NULL,
        WHO_MODIFIED nvarchar(8) NOT NULL,
        REVISION numeric(10,0) NOT NULL,
	      R_STATUS nvarchar(1) NOT NULL,
        G_CHAR_MANAGEMENT_PK numeric(10,0) NOT NULL,
        G_CHAR_MANAGEMENT_HIST_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
        CONSTRAINT G_CHAR_MANAGEMENT_HIST_PK PRIMARY KEY (G_CHAR_MANAGEMENT_HIST_PK)
      );

    CREATE UNIQUE INDEX G_CHAR_MANAGEMENT_HIST001 ON G_CHAR_MANAGEMENT_HIST (DRAWING_NO, DRAWING_REV, PART_NUMBER, PART_REVISION, BUSINESS_UNIT, REVISION);

  end;

	set @ex = dbo.tableExists('G_CHAR_MANAGEMENT_DRAWING');
	if @ex < 1
	begin
      CREATE TABLE G_CHAR_MANAGEMENT_DRAWING (
        FILE_NAME nvarchar(255) NULL,
        DRAWING_FILE varbinary(MAX) NULL,
        BUSINESS_UNIT nvarchar(3) NOT NULL,
        DATE_MODIFIED datetime NOT NULL,
        WHO_MODIFIED nvarchar(8) NOT NULL,
        G_CHAR_MANAGEMENT_PK numeric(10,0) NOT NULL,
        G_CHAR_MANAGEMENT_DRAWING_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
        CONSTRAINT G_CHAR_MANAGEMENT_DRAWING_PK PRIMARY KEY (G_CHAR_MANAGEMENT_DRAWING_PK)
      );

    CREATE UNIQUE INDEX G_CHAR_MANAGEMENT_DRAWING001 ON G_CHAR_MANAGEMENT_DRAWING (G_CHAR_MANAGEMENT_PK);

	end;

	set @ex = dbo.tableExists('G_CHAR_MNGMNT_BUBBLES');
	if @ex < 1
	begin
      CREATE TABLE G_CHAR_MNGMNT_BUBBLES (
        BUBBLE_NO numeric(10,0) NOT NULL,
        BUBBLE_LOCATION nvarchar(MAX),
        BUBBLE_STATE nvarchar(1) NULL,
        BUBBLE_TEXT nvarchar(MAX) NULL,
        BUBBLE_TYPE nvarchar(1) NULL,
        MAPPED_FIELD nvarchar(30) NULL,
        BUSINESS_UNIT nvarchar(3) NOT NULL,
        DATE_MODIFIED datetime NOT NULL,
        WHO_MODIFIED nvarchar(8) NOT NULL,
        REVISION numeric(10,0) NOT NULL,
	      R_STATUS nvarchar(1) NOT NULL,
        G_CHAR_MANAGEMENT_PK numeric(10,0) NOT NULL,
        G_CHAR_MNGMNT_BUBBLES_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
        CONSTRAINT G_CHAR_MNGMNT_BUBBLES_PK PRIMARY KEY (G_CHAR_MNGMNT_BUBBLES_PK)
      );

	end;

	set @ex = dbo.tableExists('G_CHAR_MNGMNT_BUBBLES_HIST');
	if @ex < 1
	begin
      CREATE TABLE G_CHAR_MNGMNT_BUBBLES_HIST (
        BUBBLE_NO numeric(10,0) NOT NULL,
        BUBBLE_LOCATION nvarchar(MAX),
        BUBBLE_STATE nvarchar(1) NULL,
        BUBBLE_TEXT nvarchar(255) NULL,
        BUBBLE_TYPE nvarchar(1) NULL,
        MAPPED_FIELD nvarchar(30) NULL,
        BUSINESS_UNIT nvarchar(3) NOT NULL,
        DATE_MODIFIED datetime NOT NULL,
        WHO_MODIFIED nvarchar(8) NOT NULL,
        REVISION numeric(10,0) NOT NULL,
	      R_STATUS nvarchar(1) NOT NULL,
        G_CHAR_MANAGEMENT_PK numeric(10,0) NOT NULL,
        G_CHAR_MNGMNT_BUBBLES_PK numeric(10,0) NOT NULL,
        G_CHAR_MNGMNT_BUBBLES_HIST_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
        CONSTRAINT G_CHAR_MNGMNT_BUBBLES_HIST_PK PRIMARY KEY (G_CHAR_MNGMNT_BUBBLES_HIST_PK)
      );

      CREATE UNIQUE INDEX G_CHAR_MNGMNT_BUBBLES_HIST001 ON G_CHAR_MNGMNT_BUBBLES_HIST (G_CHAR_MNGMNT_BUBBLES_PK, REVISION);

	end;

	set @ex = dbo.tableExists('G_CHAR_MNGMNT_CHAR_DIM');
	if @ex < 1
	begin
      CREATE TABLE G_CHAR_MNGMNT_CHAR_DIM (
        ACCEPTED nvarchar(1) NULL,
        CRIT_SN numeric(10,0) NULL,
        PROPERTIES nvarchar(MAX) NULL,
        BUSINESS_UNIT nvarchar(3) NOT NULL,
        DATE_MODIFIED datetime NOT NULL,
        WHO_MODIFIED nvarchar(8) NOT NULL,
        G_CHAR_MANAGEMENT_PK numeric(10,0) NOT NULL,
        G_CHAR_MNGMNT_BUBBLES_PK numeric(10,0) NOT NULL,
        G_CHAR_MNGMNT_CHAR_DIM_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
        CONSTRAINT G_CHAR_MNGMNT_CHAR_DIM_PK PRIMARY KEY (G_CHAR_MNGMNT_CHAR_DIM_PK)
      );

	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go