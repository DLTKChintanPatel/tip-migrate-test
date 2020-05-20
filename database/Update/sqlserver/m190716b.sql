/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2018
    mods by: Monte Irish
       date: 7/16/2019
   versions: TIPQA Web 10.0.0.04
      issue: 35311
       desc: Add additional field for attachment logging 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190716b'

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
  IF COL_LENGTH('G_TRANSACT_LOG','ATTACHMENT_GRP') IS NULL
    alter table G_TRANSACT_LOG add ATTACHMENT_GRP numeric(10,0);
	
  IF COL_LENGTH('G_TRANSACT_LOG','PROPRIETARY') IS NULL
    alter table G_TRANSACT_LOG add PROPRIETARY nvarchar(1);
	
  IF COL_LENGTH('G_TRANSACT_LOG','PO_NUMBER') IS NULL
    alter table G_TRANSACT_LOG add PO_NUMBER nvarchar(20);
	
  IF COL_LENGTH('G_TRANSACT_LOG','PO_LINE') IS NULL
    alter table G_TRANSACT_LOG add PO_LINE numeric(10,0);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go