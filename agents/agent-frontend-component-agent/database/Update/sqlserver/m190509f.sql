/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: Add G_PLAN_APPR table. 
 New Fields: 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190509f'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
  if Not exists (select * from sysobjects where name = 'G_PLAN_APPR')
    CREATE TABLE G_PLAN_APPR(
	  G_PLAN_APPR_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
	  APPROVEDBY nvarchar(8),
	  ASMNT_ORDER numeric(10,0),
	  PLAN_APPROVAL_STATUS nvarchar(8),
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  TRANSACTED_BY nvarchar(8),
	  TRANSACTION_COMPLETED datetime,
	  PLAN_ITEM nvarchar(20) NOT NULL,
	  ITEM_VALUE nvarchar(32) NOT NULL,
	  PLAN_NUMBER numeric(10,0) NOT NULL,
	  PLAN_REVISION numeric(10,0) NOT NULL,
	  SPEC_INST_SN numeric(10,0),
	  REVISION nvarchar(10)
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190509f'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'G_PLAN_APPR')
    Alter Table G_PLAN_APPR Add Constraint G_PLAN_APPR_PK Primary Key (G_PLAN_APPR_PK);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
