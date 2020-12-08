/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/27/2019
   versions: 10.0.0.08
      issue: TQ-1532
       desc: Add Revised by and Date Revised columns for CH_COST_WORK_TYPE, NC_TASK_CODE, G_CLAUSE_CODE,
       G_DEPARTMENTS, TM_JOB_CODE, AC_EXPORT_CLASSIFICATION, G_BIN_LOCATION_CODES, G_DEFECT_CODES,
       G_PART_GROUP, G_ACTION_CODES, G_CAUSE_CODES, G_COMPLAINT_CODE, G_CA_CODE, TM_WORK_SHIFT,
       AM_PF_CODES, CA_CATEGORY, CA_HUMAN_FACTOR_CATEGORY, G_RISK_ASSESSMENT_LEVEL, G_DISP_CODES,
       G_COMM_CODE, G_LOCATION_CODES, CH_CUSTOMER_TYPE, CH_ENVIRONMENT, CH_EVENT_LOCATION,
       CH_MANUFACTURER_SITE, CH_PRODUCT_SUBGROUP, CH_PRODUCT_GROUP, G_PROGRAM_CODE, G_PROCESS_CODES,
       TM_PERSONNEL_CLASS, TM_PERSONNEL_TYPE, G_SUBSCRIPTION_IDENT, AC_PERSONNEL_TITLE, CH_SOURCE table
 New Fields: REVISED_BY, DATE_REVISED
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm191127a'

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
	set @ex = dbo.columnExists('CH_COST_WORK_TYPE', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE CH_COST_WORK_TYPE ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	set @ex = dbo.columnExists('CH_COST_WORK_TYPE', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE CH_COST_WORK_TYPE ADD DATE_REVISED DATETIME NULL;	
	end;
	
	set @ex = dbo.columnExists('NC_TASK_CODE', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE NC_TASK_CODE ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	set @ex = dbo.columnExists('NC_TASK_CODE', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE NC_TASK_CODE ADD DATE_REVISED DATETIME NULL;	
	end;
	
	set @ex = dbo.columnExists('G_CLAUSE_CODE', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE G_CLAUSE_CODE ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	set @ex = dbo.columnExists('G_CLAUSE_CODE', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE G_CLAUSE_CODE ADD DATE_REVISED DATETIME NULL;	
	end;
	
	set @ex = dbo.columnExists('G_DEPARTMENTS', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE G_DEPARTMENTS ADD DATE_REVISED DATETIME NULL;	
	end;
	set @ex = dbo.columnExists('G_DEPARTMENTS', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE G_DEPARTMENTS ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	
	set @ex = dbo.columnExists('TM_JOB_CODE', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE TM_JOB_CODE ADD DATE_REVISED DATETIME NULL;	
	end;
	set @ex = dbo.columnExists('TM_JOB_CODE', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE TM_JOB_CODE ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	
	set @ex = dbo.columnExists('AC_EXPORT_CLASSIFICATION', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE AC_EXPORT_CLASSIFICATION ADD DATE_REVISED DATETIME NULL;	
	end;
	set @ex = dbo.columnExists('AC_EXPORT_CLASSIFICATION', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE AC_EXPORT_CLASSIFICATION ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	
	set @ex = dbo.columnExists('G_BIN_LOCATION_CODES', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE G_BIN_LOCATION_CODES ADD DATE_REVISED DATETIME NULL;	
	end;
	set @ex = dbo.columnExists('G_BIN_LOCATION_CODES', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE G_BIN_LOCATION_CODES ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	
	set @ex = dbo.columnExists('G_DEFECT_CODES', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE G_DEFECT_CODES ADD DATE_REVISED DATETIME NULL;	
	end;
	set @ex = dbo.columnExists('G_DEFECT_CODES', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE G_DEFECT_CODES ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	
	set @ex = dbo.columnExists('G_PART_GROUP', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE G_PART_GROUP ADD DATE_REVISED DATETIME NULL;	
	end;
	set @ex = dbo.columnExists('G_PART_GROUP', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE G_PART_GROUP ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	
	set @ex = dbo.columnExists('G_ACTION_CODES', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE G_ACTION_CODES ADD DATE_REVISED DATETIME NULL;	
	end;
	set @ex = dbo.columnExists('G_ACTION_CODES', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE G_ACTION_CODES ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	
	set @ex = dbo.columnExists('G_CAUSE_CODES', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE G_CAUSE_CODES ADD DATE_REVISED DATETIME NULL;	
	end;
	set @ex = dbo.columnExists('G_CAUSE_CODES', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE G_CAUSE_CODES ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	
	set @ex = dbo.columnExists('G_COMPLAINT_CODE', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE G_COMPLAINT_CODE ADD DATE_REVISED DATETIME NULL;	
	end;
	
	set @ex = dbo.columnExists('G_COMPLAINT_CODE', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE G_COMPLAINT_CODE ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	
	set @ex = dbo.columnExists('G_CA_CODE', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE G_CA_CODE ADD DATE_REVISED DATETIME NULL;	
	end;
	set @ex = dbo.columnExists('G_CA_CODE', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE G_CA_CODE ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	
	set @ex = dbo.columnExists('TM_WORK_SHIFT', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE TM_WORK_SHIFT ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	set @ex = dbo.columnExists('TM_WORK_SHIFT', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE TM_WORK_SHIFT ADD DATE_REVISED DATETIME NULL;	
	end;
	
	set @ex = dbo.columnExists('AM_PF_CODES', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE AM_PF_CODES ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	set @ex = dbo.columnExists('AM_PF_CODES', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE AM_PF_CODES ADD DATE_REVISED DATETIME NULL;	
	end;
	
	set @ex = dbo.columnExists('CA_CATEGORY', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE CA_CATEGORY ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	set @ex = dbo.columnExists('CA_CATEGORY', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE CA_CATEGORY ADD DATE_REVISED DATETIME NULL;	
	end;
	
	set @ex = dbo.columnExists('CA_HUMAN_FACTOR_CATEGORY', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE CA_HUMAN_FACTOR_CATEGORY ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	set @ex = dbo.columnExists('CA_HUMAN_FACTOR_CATEGORY', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE CA_HUMAN_FACTOR_CATEGORY ADD DATE_REVISED DATETIME NULL;	
	end;
	
	set @ex = dbo.columnExists('G_RISK_ASSESSMENT_LEVEL', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE G_RISK_ASSESSMENT_LEVEL ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	set @ex = dbo.columnExists('G_RISK_ASSESSMENT_LEVEL', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE G_RISK_ASSESSMENT_LEVEL ADD DATE_REVISED DATETIME NULL;	
	end;
	
	set @ex = dbo.columnExists('G_DISP_CODES', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE G_DISP_CODES ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	set @ex = dbo.columnExists('G_DISP_CODES', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE G_DISP_CODES ADD DATE_REVISED DATETIME NULL;	
	end;
	
	set @ex = dbo.columnExists('G_COMM_CODE', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE G_COMM_CODE ADD DATE_REVISED DATETIME NULL;	
	end;
	set @ex = dbo.columnExists('G_COMM_CODE', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE G_COMM_CODE ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	
	set @ex = dbo.columnExists('G_LOCATION_CODES', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE G_LOCATION_CODES ADD DATE_REVISED DATETIME NULL;	
	end;
	set @ex = dbo.columnExists('G_LOCATION_CODES', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE G_LOCATION_CODES ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	
	set @ex = dbo.columnExists('CH_CUSTOMER_TYPE', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE CH_CUSTOMER_TYPE ADD DATE_REVISED DATETIME NULL;	
	end;
	set @ex = dbo.columnExists('CH_CUSTOMER_TYPE', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE CH_CUSTOMER_TYPE ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	
	set @ex = dbo.columnExists('CH_ENVIRONMENT', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE CH_ENVIRONMENT ADD DATE_REVISED DATETIME NULL;	
	end;
	
	set @ex = dbo.columnExists('CH_ENVIRONMENT', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE CH_ENVIRONMENT ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	
	set @ex = dbo.columnExists('CH_EVENT_LOCATION', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE CH_EVENT_LOCATION ADD DATE_REVISED DATETIME NULL;	
	end;
	set @ex = dbo.columnExists('CH_EVENT_LOCATION', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE CH_EVENT_LOCATION ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	
	set @ex = dbo.columnExists('CH_MANUFACTURER_SITE', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE CH_MANUFACTURER_SITE ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	set @ex = dbo.columnExists('CH_MANUFACTURER_SITE', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE CH_MANUFACTURER_SITE ADD DATE_REVISED DATETIME NULL;	
	end;
	
	set @ex = dbo.columnExists('CH_PRODUCT_SUBGROUP', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE CH_PRODUCT_SUBGROUP ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	set @ex = dbo.columnExists('CH_PRODUCT_SUBGROUP', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE CH_PRODUCT_SUBGROUP ADD DATE_REVISED DATETIME NULL;	
	end;
	
	set @ex = dbo.columnExists('CH_PRODUCT_GROUP', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE CH_PRODUCT_GROUP ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	set @ex = dbo.columnExists('CH_PRODUCT_GROUP', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE CH_PRODUCT_GROUP ADD DATE_REVISED DATETIME NULL;	
	end;
	
	set @ex = dbo.columnExists('G_PROGRAM_CODE', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE G_PROGRAM_CODE ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	set @ex = dbo.columnExists('G_PROGRAM_CODE', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE G_PROGRAM_CODE ADD DATE_REVISED DATETIME NULL;	
	end;
	
	set @ex = dbo.columnExists('G_PROCESS_CODES', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE G_PROCESS_CODES ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	set @ex = dbo.columnExists('G_PROCESS_CODES', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE G_PROCESS_CODES ADD DATE_REVISED DATETIME NULL;	
	end;
	
	set @ex = dbo.columnExists('TM_PERSONNEL_CLASS', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE TM_PERSONNEL_CLASS ADD DATE_REVISED DATETIME NULL;	
	end;
	set @ex = dbo.columnExists('TM_PERSONNEL_CLASS', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE TM_PERSONNEL_CLASS ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	
	set @ex = dbo.columnExists('TM_PERSONNEL_TYPE', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE TM_PERSONNEL_TYPE ADD DATE_REVISED DATETIME NULL;	
	end;
	set @ex = dbo.columnExists('TM_PERSONNEL_TYPE', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE TM_PERSONNEL_TYPE ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	
	set @ex = dbo.columnExists('G_SUBSCRIPTION_IDENT', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE G_SUBSCRIPTION_IDENT ADD DATE_REVISED DATETIME NULL;	
	end;
	set @ex = dbo.columnExists('G_SUBSCRIPTION_IDENT', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE G_SUBSCRIPTION_IDENT ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	
	set @ex = dbo.columnExists('AC_PERSONNEL_TITLE', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE AC_PERSONNEL_TITLE ADD DATE_REVISED DATETIME NULL;	
	end;
	set @ex = dbo.columnExists('AC_PERSONNEL_TITLE', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE AC_PERSONNEL_TITLE ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	
	set @ex = dbo.columnExists('CH_SOURCE', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE CH_SOURCE ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	set @ex = dbo.columnExists('CH_SOURCE', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE CH_SOURCE ADD DATE_REVISED DATETIME NULL;	
	end;
	

	execute update_end_step @p_update_filename = @filename;
end
go


