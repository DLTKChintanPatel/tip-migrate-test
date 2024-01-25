/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
   mods by: Enosis
   date: 05/20/2020
   versions: 10.0.0.12
   issue: 41192
   desc: Change length from 10 to 16 for PRODUCT_GROUP column for multiple tables 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200520a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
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
	Alter table G_WORK_ORDERS alter column PRODUCT_GROUP nvarchar(16);
	Alter table G_WORK_ORDERS_AUDIT alter column PRODUCT_GROUP nvarchar(16);
	-- Alter table INT_WORK_ORDER alter column PRODUCT_GROUP nvarchar(16);
	Alter table STG_WORK_ORDER alter column PRODUCT_GROUP nvarchar(16);
	
	Alter table DM_DOCUMENT alter column PRODUCT_GROUP nvarchar(16);
	Alter table DM_DOCUMENT_HIST alter column PRODUCT_GROUP nvarchar(16);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
