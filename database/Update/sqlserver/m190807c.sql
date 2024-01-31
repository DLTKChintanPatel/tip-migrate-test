/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/07/2019
   versions: WEB
      issue: TQ-175
       desc: New Table SN_CUST_DATA_CALC_HIST
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190807c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
  if Not exists (select * from sysobjects where name = 'SN_CUST_DATA_CALC_HIST')
    CREATE TABLE SN_CUST_DATA_CALC_HIST (
	  SN_CUST_DATA_CALC_HIST_PK numeric(10,0) NOT NULL IDENTITY(1,1),
	  WHO_MODIFIED nvarchar(8) NOT NULL,
	  DATE_MODIFIED datetime NOT NULL,
	  REVISION numeric(10,0) NOT NULL,
	  OP_CODE_PK numeric(10,0) NOT NULL,
	  G_UI_ELEMENTS_FK numeric(10,0) NOT NULL,
	  ELEMENT_ID numeric(10,0) NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL,
	  CUSTOM_DATA_CALC nvarchar(max),
	  SNSN numeric(10,0) NOT NULL,
	  MODULE_NAME nvarchar(10)
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190807c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'SN_CUST_DATA_CALC_HIST')
    Alter Table SN_CUST_DATA_CALC_HIST Add Constraint SN_CUST_DATA_CALC_HIST_PK Primary Key (SN_CUST_DATA_CALC_HIST_PK);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
