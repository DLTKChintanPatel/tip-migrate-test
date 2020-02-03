/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2018
    mods by: Monte Irish
       date: 7/2/2019
   versions: TIPQA Web 10.0.0.04
      issue: 35311
       desc: Add additional fields to G_TRANSACT_LOG 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190708f'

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
	alter table G_TRANSACT_LOG add V_NUMBER nvarchar(30);
	
	alter table G_TRANSACT_LOG add SITE_CODE nvarchar(15);
	
	alter table G_TRANSACT_LOG add MODULE_TYPE nvarchar(5);
	
	alter table G_TRANSACT_LOG add SEQUENCE_NUMBER numeric(10,0);
	
	alter table G_TRANSACT_LOG add REVISION nvarchar(10);
	
	alter table G_TRANSACT_LOG add EVENT_TYPE nvarchar(20);
	
	alter table G_TRANSACT_LOG add FORM nvarchar(40);
	
	alter table G_TRANSACT_LOG add FILENAME nvarchar(255);
	
	alter table G_TRANSACT_LOG add YEAR_MONTH nvarchar(41);
	
	alter table G_TRANSACT_LOG add AT_SN numeric(10,0);
	
	alter table G_TRANSACT_LOG add EXPORT_LICENSE nvarchar(20);
	
	alter table G_TRANSACT_LOG add EXPORT_DATE_VALID datetime;
	
	alter table G_TRANSACT_LOG add EXPORT_CLASSIFICATION_US nvarchar(50);
	
	alter table G_TRANSACT_LOG add EXPORT_CLASSIFICATION_UK nvarchar(60);
	
	alter table G_TRANSACT_LOG add CONNECTION_IP nvarchar(45);
	
	exec sp_rename 'G_SETUP.ENABLE_TRANSACTION_LOGGING', 'ENABLE_EXTERNAL_TRANS_LOGGING', 'COLUMN';
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
	

