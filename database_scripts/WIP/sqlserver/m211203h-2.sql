/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/02/2021
   versions: WEB
      issue: TWJ-5850
       desc: Drop DM_TYPE_CODE from CM_ENG_CHNG_REQ_REL table
 New Fields: DM_STATUS
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211203h-2'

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
    set @ex = dbo.columnExists('CM_ENG_CHNG_REQ_REL', 'DM_TYPE_CODE');
	if @ex > 0
	begin
		ALTER TABLE CM_ENG_CHNG_REQ_REL DROP COLUMN DM_TYPE_CODE;
	end;
    set @ex = dbo.columnExists('CM_ENG_CHNG_REQ_REL_HIST', 'DM_TYPE_CODE');
	if @ex > 0
	begin
		ALTER TABLE CM_ENG_CHNG_REQ_REL_HIST DROP COLUMN DM_TYPE_CODE;
	end;
	

	set @ex = dbo.columnExists('CM_ENG_CHNG_REQ_REL', 'DM_STATUS');
	if @ex < 1
	begin
		ALTER TABLE CM_ENG_CHNG_REQ_REL ADD DM_STATUS NVARCHAR(3) NULL;
	end;
    set @ex = dbo.columnExists('CM_ENG_CHNG_REQ_REL_HIST', 'DM_STATUS');
	if @ex < 1
	begin
		ALTER TABLE CM_ENG_CHNG_REQ_REL_HIST ADD DM_STATUS NVARCHAR(3) NULL;
	end;
    
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
