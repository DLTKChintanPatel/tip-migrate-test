/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 03/10/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: New process Table FME_TASK_PLAN_TEMPLATE_LOWER
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'fme_task_plan_template_lower'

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

	set @ex = dbo.tableExists('FME_TASK_PLAN_TEMPLATE_LOWER');
	if @ex < 1
	begin
		CREATE TABLE FME_TASK_PLAN_TEMPLATE_LOWER (
      TEMPLATE_LLSN numeric(10,0) NOT NULL,
      BUSINESS_UNIT nvarchar(3) NOT NULL,
      ITEM nvarchar(255) NULL,
      FUNCTIONS nvarchar(255) NULL,
      REQUIREMENTS nvarchar(255) NULL,
      TEMPLATE_ULSN numeric(10,0) NOT NULL,
      WHO_MODIFIED nvarchar(8) NULL,
      DATE_MODIFIED datetime NULL,
      TASK_SEQUENCE numeric(10,0) NULL,
      ASSIGN_TO nvarchar(8) NULL,
      CONSTRAINT FME_TASK_PLAN_TEMPLATE_LOWER_PK PRIMARY KEY (TEMPLATE_LLSN, BUSINESS_UNIT)
    );
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
