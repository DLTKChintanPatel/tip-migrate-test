/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Munish Oberoi
       date: 07/11/2019
   versions: 7.10.9
      issue: Add an identity column in INT_SN_TRANS_TMP
       desc: 
 New Fields:

*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190712a'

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
  set @ex = dbo.tableExists('INT_SN_TRANS_TMP');
	if @ex > 0
	begin
	  IF COL_LENGTH('INT_SN_TRANS_TMP','SN_TRANS_TMP_ID') IS NULL
    alter table INT_SN_TRANS_TMP add SN_TRANS_TMP_ID numeric(10,0) identity(1,1) not null;
	
    if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'INT_SN_TRANS_TMP')
    alter table INT_SN_TRANS_TMP add constraint INT_SN_TRANS_TMP_PK Primary Key(SN_TRANS_TMP_ID);
	end;
  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go