/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/13/2020
   versions: WEB
      issue: TWJ-233
       desc: New Table SFE_WORK_ORDER_GROUPS_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200713c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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

	set @ex = dbo.tableExists('SFE_WORK_ORDER_GROUPS_HIST');
	if @ex < 1
	begin
		CREATE TABLE SFE_WORK_ORDER_GROUPS_HIST (
			  SFE_WORK_ORDER_GROUPS_HIST_PK numeric(10,0) NOT NULL IDENTITY(1,1),
			  SFE_WORK_ORDER_GROUPS_PK numeric(10,0) NOT NULL,
			  GROUP_NUMBER nvarchar(20) NOT NULL,
			  WHO_MODIFIED nvarchar(8) NOT NULL,
			  DATE_MODIFIED datetime NOT NULL,
			  REVISION numeric(10,0) NOT NULL,
			  GROUP_QUANTITY numeric(10,0),
			  GROUP_STATUS nvarchar(1) NOT NULL,
			  BUSINESS_UNIT nvarchar(3) NOT NULL,
			  SNSN numeric(10,0) NOT NULL,
			  START_LOGIN_ID nvarchar(8),
			  START_DATE_TIME datetime,
			  STOP_LOGIN_ID nvarchar(8),
			  STOP_DATE_TIME datetime,
			  BATCH_NUMBER nvarchar(3),
			  CONSTRAINT SFE_WORK_ORDER_GROUPS_HIST_PK PRIMARY KEY(SFE_WORK_ORDER_GROUPS_HIST_PK)
		);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go