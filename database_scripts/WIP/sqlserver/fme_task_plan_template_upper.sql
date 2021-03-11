/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 03/10/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: New process Table FME_TASK_PLAN_TEMPLATE_UPPER
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'fme_task_plan_template_upper'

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

	set @ex = dbo.tableExists('FME_TASK_PLAN_TEMPLATE_UPPER');
	if @ex < 1
	begin
		CREATE TABLE FME_TASK_PLAN_TEMPLATE_UPPER (
      TEMPLATE_ULSN numeric(10,0) NOT NULL,
      BUSINESS_UNIT nvarchar(3) NOT NULL,
      TEMPLATE_NAME nvarchar(30) NOT NULL,
      R_STATUS nvarchar(1) NOT NULL,
      TEMPLATE_DESC nvarchar(80) NULL,
      APPLIES_TO_FME nvarchar(1) NOT NULL,
      WHO_MODIFIED nvarchar(8) NULL,
      DATE_MODIFIED datetime NULL
      CONSTRAINT FME_TASK_PLAN_TEMPLATE_UPPER_PK PRIMARY KEY (TEMPLATE_ULSN, BUSINESS_UNIT)
    );
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
